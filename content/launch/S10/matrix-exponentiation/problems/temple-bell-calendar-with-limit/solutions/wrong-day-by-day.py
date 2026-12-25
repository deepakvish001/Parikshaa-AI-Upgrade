import sys


def main():
    n, k, m = map(int, sys.stdin.read().split())
    mod = 1000000007
    ways = {(): 1}
    for _ in range(n):
        new = {}
        for tail, count in ways.items():
            for day in (0, 1):
                window = tail + (day,)
                if sum(window) > m:
                    continue
                kept = window[1:] if len(window) == k else window
                new[kept] = (new.get(kept, 0) + count) % mod
        ways = new
    print(sum(ways.values()) % mod)


main()
