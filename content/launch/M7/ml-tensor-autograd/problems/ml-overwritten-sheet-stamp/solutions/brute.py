import sys
import math


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, m = [int(v) for v in rows[at].split()]
        sheets, nudges = [], []
        for r in range(at + 1, at + 1 + m):
            word, *rest = rows[r].split()
            if word == "nudge":
                i, c = int(rest[0]), float(rest[1])
                nudges.append((r, i))
                sheets[i]["now"] = [v + c for v in sheets[i]["now"]]
                continue
            if word == "leaf":
                ins, now = [], [float(v) for v in rest]
            else:
                ins = [int(v) for v in rest]
                x = [sheets[i]["now"] for i in ins]
                if word == "add":
                    now = [p + q for p, q in zip(x[0], x[1])]
                elif word == "mul":
                    now = [p * q for p, q in zip(x[0], x[1])]
                elif word == "tanh":
                    now = [math.tanh(p) for p in x[0]]
                else:
                    now = [math.exp(p) for p in x[0]]
            sheets.append({"word": word, "ins": ins, "now": now, "line": r, "slope": [0.0] * n})
        at += m + 1
        part = {len(sheets) - 1}
        sheets[-1]["slope"] = [1.0] * n
        said = None
        for k in range(len(sheets) - 1, -1, -1):
            s = sheets[k]
            if k not in part or s["word"] == "leaf":
                continue
            reads = s["ins"] if s["word"] == "mul" else [k] if s["word"] in ("tanh", "exp") else []
            late = [i for i in reads if any(who == i and r > s["line"] for r, who in nudges)]
            if late:
                said = "stale %d %d" % (k, late[0])
                break
            for place, i in enumerate(s["ins"]):
                part.add(i)
                for c in range(n):
                    if s["word"] == "add":
                        d = 1.0
                    elif s["word"] == "mul":
                        d = sheets[s["ins"][1 - place]]["now"][c]
                    elif s["word"] == "tanh":
                        d = 1.0 - s["now"][c] ** 2
                    else:
                        d = s["now"][c]
                    sheets[i]["slope"][c] += s["slope"][c] * d
        if said:
            print(said)
        else:
            for s in sheets:
                if s["word"] == "leaf":
                    print(" ".join("%.6f" % (v + 0.0) for v in s["slope"]))


main()
