import sys


def main():
    data = sys.stdin.read().split()
    n, m, L, s, t, w = map(int, data[:6])
    mod = 1000000007
    edges = [(int(data[6 + 2 * i]), int(data[7 + 2 * i])) for i in range(m)]
    ways = {(s, s == w): 1}
    for _ in range(L):
        new = {}
        for (plot, seen), count in ways.items():
            for u, v in edges:
                if u == plot:
                    key = (v, seen or v == w)
                    new[key] = (new.get(key, 0) + count) % mod
        ways = new
    print(ways.get((t, True), 0))


main()
