import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    at = [[] for _ in range(n + 1)]
    for e in range(m):
        at[data[2 + 2 * e]].append(e)
        at[data[3 + 2 * e]].append(e)
    used = [False] * m
    way = [">"] * m
    spot = [0] * (n + 1)
    for start in range(1, n + 1):
        x = start
        while True:
            while spot[x] < len(at[x]) and used[at[x][spot[x]]]:
                spot[x] += 1
            if spot[x] == len(at[x]):
                if x == start:
                    break
                x = start
                continue
            e = at[x][spot[x]]
            used[e] = True
            u, v = data[2 + 2 * e], data[3 + 2 * e]
            way[e] = ">" if x == u else "<"
            x = u ^ v ^ x
    print("".join(way))


main()
