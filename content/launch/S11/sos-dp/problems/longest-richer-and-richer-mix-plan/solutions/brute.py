import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    a = sorted(data[2:])
    best = []
    for i, v in enumerate(a):
        length, ways = 1, 1
        for j in range(i):
            u = a[j]
            if u != v and u & v == u:
                if best[j][0] + 1 > length:
                    length, ways = best[j][0] + 1, best[j][1]
                elif best[j][0] + 1 == length:
                    ways += best[j][1]
        best.append((length, ways))
    top = max(length for length, _ in best)
    print(top, sum(w for length, w in best if length == top) % 1000000007)


main()
