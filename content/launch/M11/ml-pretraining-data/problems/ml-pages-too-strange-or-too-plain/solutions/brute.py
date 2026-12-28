import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, alpha, low, high = int(data[at]), float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        K, M = int(data[at + 4]), int(data[at + 5])
        at += 6
        rows = []
        for _ in range(K + M):
            size = int(data[at])
            rows.append([int(x) for x in data[at + 1:at + 1 + size]])
            at += 1 + size
        one, two, follow, total = {}, {}, {}, 0
        for page in rows[:K]:
            for i, b in enumerate(page):
                total += 1
                one[b] = one.get(b, 0) + 1
                if i > 0:
                    a = page[i - 1]
                    two[(a, b)] = two.get((a, b), 0) + 1
                    follow[a] = follow.get(a, 0) + 1
        ppl = []
        for page in rows[K:]:
            logs = []
            for i, b in enumerate(page):
                p = (one.get(b, 0) + 1) / (total + V)
                if i > 0:
                    a = page[i - 1]
                    p = (two.get((a, b), 0) + alpha * p) / (follow.get(a, 0) + alpha)
                logs.append(math.log(p))
            ppl.append(math.exp(-math.fsum(logs) / len(page)))
        order = sorted(ppl)
        down = order[math.floor(low * (M - 1) // 100)]
        up = order[(high * (M - 1) + 99) // 100]
        kept = [i for i in range(M) if (ppl[i] >= down or down - ppl[i] < 1e-9 * down) and (ppl[i] <= up or ppl[i] - up < 1e-9 * up)]
        print(" ".join("%.6f" % x for x in ppl))
        print(" ".join(map(str, [len(kept)] + kept)))


main()
