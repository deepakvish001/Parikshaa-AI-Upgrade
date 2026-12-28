import sys
import math


def doubt_of(logs, table, line):
    groups = []
    for b in range(len(logs)):
        for members in groups:
            a = members[0]
            if table[a][b] >= line and table[b][a] >= line:
                members.append(b)
                break
        else:
            groups.append([b])
    total = 0.0
    for members in groups:
        share = 0.0
        for a in members:
            # one over the sum of all chances, each divided by this one
            if all(other - logs[a] < 600 for other in logs):
                share += 1 / sum(math.exp(other - logs[a]) for other in logs)
        if share > 0:
            total -= share * math.log(share)
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        q, r, line, goal = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        doubts, right = [], []
        for _ in range(q):
            right.append(int(data[at]))
            logs = [float(x) for x in data[at + 1:at + 1 + r]]
            at += 1 + r
            table = []
            for _ in range(r):
                table.append([float(x) for x in data[at:at + r]])
                at += r
            doubts.append(doubt_of(logs, table, line))
        near = [round(d, 8) for d in doubts]
        points = pairs = 0
        for i in range(q):
            for j in range(q):
                if right[i] == 0 and right[j] == 1:
                    pairs += 1
                    points += 1 if near[i] > near[j] else 0.5 if near[i] == near[j] else 0
        shown = 0
        for limit in near:
            kept = [right[i] for i in range(q) if near[i] <= limit]
            if 100 * sum(kept) >= goal * len(kept):
                shown = max(shown, len(kept))
        print(" ".join("%.9f" % abs(d) for d in doubts))
        print("%.9f %d" % (points / pairs if pairs else -1, shown))


main()
