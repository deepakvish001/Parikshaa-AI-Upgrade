import sys
import json

import numpy as np

# job: X, y (training rows), Xv, yv (validation rows), w (starting weights), and the numbers
# plate, group, warm, half, patience, epochs, rate, clip, gain


def work(job, state, plates):
    start = [float(v) for v in job["w"]]
    return {"steps": 0, "epochs": 0, "best": -1.0, "best_w": start, "w": start}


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
