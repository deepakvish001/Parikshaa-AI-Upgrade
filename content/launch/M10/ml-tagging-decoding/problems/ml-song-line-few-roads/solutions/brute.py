import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, start, end, width, limit = (int(x) for x in data[at:at + 5])
        alpha = float(data[at + 5])
        at += 6
        table = [[int(x) for x in data[at + i * V:at + i * V + V]] for i in range(V)]
        at += V * V
        still_open, finished, rounds = [(0, [])], [], 0
        while still_open and len(finished) < width and rounds < limit:
            rounds += 1
            fresh = []
            for place, (total, said) in enumerate(still_open):
                last = said[-1] if said else start
                for word in range(V):
                    fresh.append((-(total + table[last][word]), place, word, said + [word]))
            fresh.sort(key=lambda x: (x[0], x[1], x[2]))
            still_open = []
            for cost, _, word, said in fresh[:width]:
                (finished if word == end else still_open).append((-cost, said))
        best = None
        for total, said in finished or still_open:
            final = total / len(said) ** alpha
            if best is None or final > best[0] + 1e-9:
                best = (final, said)
        print("%.6f %d %s" % (best[0], len(best[1]), " ".join(map(str, best[1]))))


main()
