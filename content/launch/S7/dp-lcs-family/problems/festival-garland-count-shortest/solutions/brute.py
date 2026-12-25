import sys


def main():
    a, b = sys.stdin.read().split()

    @functools.lru_cache(None)
    def build(i, j):
        if i == len(a):
            return {b[j:]}
        if j == len(b):
            return {a[i:]}
        found = set()
        if a[i] == b[j]:
            found |= {a[i] + t for t in build(i + 1, j + 1)}
        found |= {a[i] + t for t in build(i + 1, j)}
        found |= {b[j] + t for t in build(i, j + 1)}
        short = min(map(len, found))
        return {t for t in found if len(t) == short}

    all_of_them = build(0, 0)
    print(len(next(iter(all_of_them))), len(all_of_them) % 1000000007)


import functools

main()
