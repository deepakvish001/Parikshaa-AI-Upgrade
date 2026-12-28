import sys


def best_sentence(table, width, longest, alpha):
    V = len(table)
    alive = [(0.0, [])]
    finished = []
    for step in range(1, longest + 1):
        candidates = []
        for rank, (total, words) in enumerate(alive):
            last = words[-1] if words else 0
            for b in range(V):
                candidates.append((-(total + table[last][b]), rank, b))
        candidates.sort()
        old, alive = alive, []
        for place, (minus, rank, b) in enumerate(candidates[:width]):
            words = old[rank][1] + [b]
            if b == 0 or step == longest:
                finished.append((len(words), place, -minus / len(words) ** alpha, words))
            else:
                alive.append((-minus, words))
        if not alive:
            break
    finished.sort(key=lambda f: f[:2])
    best = finished[0]
    for f in finished[1:]:
        if f[2] > best[2] + 1e-9:
            best = f
    return best[3], best[2]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, width, longest, alpha = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        table = []
        for _ in range(V):
            table.append([float(x) for x in data[at:at + V]])
            at += V
        words, score = best_sentence(table, width, longest, alpha)
        print(" ".join(str(x) for x in words))
        print("%.6f" % score)


main()
