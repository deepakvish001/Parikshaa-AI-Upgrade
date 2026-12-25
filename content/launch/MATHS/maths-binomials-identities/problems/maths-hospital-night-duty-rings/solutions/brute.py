import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    k = data[1]
    from itertools import permutations
    seen_n = {}
    for n in data[2:]:
        if n not in seen_n:
            good = 0
            for p in permutations(range(n)):
                used = [False] * n
                ok = True
                for start in range(n):
                    if not used[start]:
                        size, at = 0, start
                        while not used[at]:
                            used[at] = True
                            at = p[at]
                            size += 1
                        if size < k:
                            ok = False
                            break
                if ok:
                    good += 1
            seen_n[n] = good % 1000000007
        print(seen_n[n])


main()
