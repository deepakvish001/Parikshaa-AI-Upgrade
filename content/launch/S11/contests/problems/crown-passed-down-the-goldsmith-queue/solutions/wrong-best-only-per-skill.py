import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    total = []
    ways = []
    kept = {}
    for j in range(n):
        s, r, d, v = data[1 + 4 * j:5 + 4 * j]
        best, count = 0, 1
        for si, i in kept.items():
            ri = data[2 + 4 * i]
            if 0 <= s - si <= ri and s - si <= d:
                if total[i] > best:
                    best, count = total[i], ways[i]
                elif total[i] == best:
                    count = (count + ways[i]) % 1000000007
        total.append(best + v)
        ways.append(count)
        if s not in kept or total[kept[s]] <= total[j]:
            kept[s] = j
    top = max(total)
    must = 0
    for x in range(n):
        without = []
        for j in range(n):
            s, r, d, v = data[1 + 4 * j:5 + 4 * j]
            best = 0
            for i in range(j):
                si, ri = data[1 + 4 * i], data[2 + 4 * i]
                if i != x and 0 <= s - si <= ri and s - si <= d:
                    best = max(best, without[i])
            without.append(best + v if j != x else 0)
        if max(without) < top:
            must += 1
    print(top, sum(w for t, w in zip(total, ways) if t == top) % 1000000007, must)


main()
