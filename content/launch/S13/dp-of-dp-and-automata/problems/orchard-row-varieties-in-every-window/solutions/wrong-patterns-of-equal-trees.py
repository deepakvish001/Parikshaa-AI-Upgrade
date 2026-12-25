import sys


def main():
    n, w, t, k = map(int, sys.stdin.read().split())
    mod = 1000000007
    cnt = {(): 1}
    for tree in range(1, n + 1):
        after = {}
        for pattern, ways in cnt.items():
            kinds = max(pattern) + 1 if pattern else 0
            for pick in range(kinds + 1):
                seen = kinds + (pick == kinds)
                if tree >= w and seen < t:
                    continue
                times = k - kinds if pick == kinds else 1
                if times == 0:
                    continue
                longer = (pattern + (pick,))[-(w - 1):] if w > 1 else ()
                names = {}
                key = tuple(names.setdefault(x, len(names)) for x in longer)
                after[key] = (after.get(key, 0) + ways * times) % mod
        cnt = after
    print(sum(cnt.values()) % mod)


main()
