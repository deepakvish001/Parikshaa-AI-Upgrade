import sys


def run_rounds(stalls, depots, rounds):
    k, d = len(depots), len(stalls[0])
    here = [list(map(float, p)) for p in depots]
    moves = 0
    for _ in range(rounds):
        groups = [[] for _ in range(k)]
        gap = []
        for s in stalls:
            dist = [sum((a - b) ** 2 for a, b in zip(s, c)) for c in here]
            low = min(dist)
            j = 0
            while dist[j] > low + 1e-9:
                j += 1
            groups[j].append(s)
            gap.append(low)
        used = set()
        after = []
        for j in range(k):
            if groups[j]:
                after.append([sum(s[a] for s in groups[j]) / len(groups[j]) for a in range(d)])
                continue
            far = -1
            for i in range(len(stalls)):
                if i not in used and (far < 0 or gap[i] > gap[far] + 1e-9):
                    far = i
            used.add(far)
            after.append([float(v) for v in stalls[far]])
            moves += 1
        here = after
    return here, moves


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, k, rounds = data[at:at + 4]
        at += 4
        rows = [data[at + i * d:at + i * d + d] for i in range(n + k)]
        at += (n + k) * d
        here, moves = run_rounds(rows[:n], rows[n:], rounds)
        for c in here:
            print(" ".join("%.6f" % v for v in c))
        print(moves)


main()
