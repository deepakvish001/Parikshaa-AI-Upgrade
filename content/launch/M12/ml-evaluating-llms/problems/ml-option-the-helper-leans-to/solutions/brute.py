import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        q, k, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        right = [int(x) for x in data[at + 3:at + 3 + q]]
        at += 3 + q
        whole, fair = [], []
        for _ in range(q):
            best_whole = best_fair = None
            for o in range(k):
                n = int(data[at])
                total = 0.0
                for j in range(n):
                    total += float(data[at + 1 + j])
                at += 1 + m
                if n == 0:
                    continue
                if best_whole is None or total > best_whole[0]:
                    best_whole = (total, o)
                if best_fair is None or total / n > best_fair[0]:
                    best_fair = (total / n, o)
            whole.append(best_whole[1])
            fair.append(best_fair[1])
        print(*whole)
        print(*fair)
        hits = [sum(1 for a, b in zip(p, right) if a == b) / q for p in (whole, fair)]
        print("%.6f %.6f" % (hits[0], hits[1]))


main()
