import sys
import json

import numpy as np

# job: X, y (training rows), Xv, yv (validation rows), w (starting weights), and the numbers
# plate, group, warm, half, patience, epochs, rate, clip, gain


def work(job, state, plates):
    seen = plates + (0 if state is None else state["seen"])
    out = play(job, None, seen)
    out["seen"] = seen
    return out


def play(job, state, plates):
    if state is None:
        start = job["w"].tolist()
        state = {"w": start, "best_w": start, "held": [0.0] * len(start), "rows": 0, "place": 0, "count": 0,
                 "steps": 0, "epochs": 0, "best": -1.0, "bad": 0, "done": False}
    s = dict(state)
    w, held = np.array(s["w"]), np.array(s["held"])
    n = len(job["X"])
    while plates > 0 and not s["done"]:
        plates -= 1
        X = job["X"][s["place"]:s["place"] + job["plate"]]
        y = job["y"][s["place"]:s["place"] + job["plate"]]
        held += 2.0 * X.T @ (X @ w - y)
        s["rows"] += len(y)
        s["place"] += len(y)
        s["count"] += 1
        ended = s["place"] == n
        if not ended and s["count"] < job["group"]:
            continue
        g = held / s["rows"]
        length = float(np.sqrt(g @ g))
        if length > job["clip"]:
            g *= job["clip"] / length
        s["steps"] += 1
        late = s["steps"] - job["warm"]
        rate = job["rate"] * (s["steps"] / job["warm"] if late <= 0 else 0.5 ** (late // job["half"]))
        w -= rate * g
        held[:] = 0.0
        s["rows"] = s["count"] = 0
        if not ended:
            continue
        s["place"] = 0
        s["epochs"] += 1
        miss = job["Xv"] @ w - job["yv"]
        loss = float(miss @ miss) / len(miss)
        if s["epochs"] == 1 or loss < s["best"] - job["gain"]:
            s["best"], s["best_w"], s["bad"] = loss, w.tolist(), 0
        else:
            s["bad"] += 1
        s["done"] = s["bad"] == job["patience"] or s["epochs"] == job["epochs"]
    s["w"], s["held"] = w.tolist(), held.tolist()
    return s


def report(state):
    print("%d %d %.6f" % (state["steps"], state["epochs"], state["best"]))
    print(" ".join("%.6f" % v for v in state["best_w"]))
    print(" ".join("%.6f" % v for v in state["w"]))


def main():
    data = sys.stdin.read().split()
    at = 1
    names = ("plate", "group", "warm", "half", "patience", "epochs")
    for _ in range(int(data[0])):
        head = [int(v) for v in data[at:at + 10]]
        n, v, d, k = head[0], head[1], head[2], head[9]
        at += 10
        job = dict(zip(names, head[3:9]))
        job["rate"], job["clip"], job["gain"] = [float(x) for x in data[at:at + 3]]
        at += 3
        job["w"] = np.array(data[at:at + d], dtype=np.float64)
        at += d
        turns = [int(x) for x in data[at:at + k]]
        at += k
        table = np.array(data[at:at + (n + v) * (d + 1)], dtype=np.float64).reshape(n + v, d + 1)
        at += (n + v) * (d + 1)
        job["X"], job["y"], job["Xv"], job["yv"] = table[:n, :d], table[:n, d], table[n:, :d], table[n:, d]
        state = None
        for plates in turns:
            state = json.loads(json.dumps(work(job, state, plates)))
        report(state)
        report(json.loads(json.dumps(work(job, state, 10 ** 9))))


main()
