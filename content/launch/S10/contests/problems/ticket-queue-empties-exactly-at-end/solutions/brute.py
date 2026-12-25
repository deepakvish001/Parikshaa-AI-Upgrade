import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    q, mod = data[:2]
    for c in range(q):
        n, s, k = data[2 + 3 * c:5 + 3 * c]
        now = {s: 1}
        for step in range(1, n + 1):
            after = {}
            for length, ways in now.items():
                for nxt in (length + k, length - 1):
                    if nxt > n - step or (nxt == 0 and step < n):
                        continue
                    after[nxt] = (after.get(nxt, 0) + ways) % mod
            now = after
        print(now.get(0, 0) % mod)


main()
