import sys
import itertools


def main():
    k, c, n, d = [int(x) for x in sys.stdin.read().split()]
    if k ** n > 300000:
        print(0)
        return
    lists = 0
    for wishes in itertools.product(range(1, k + 1), repeat=n):
        a = list(range(1, c + 1))
        b = a[:]
        more = 0
        for t, wish in enumerate(wishes):
            if wish in a:
                a.remove(wish)
            else:
                a.pop()
                more += 1
            a.insert(0, wish)
            if wish in b:
                b.remove(wish)
            else:
                more -= 1
                out = c - 1
                while out > 0 and b[out] in wishes[t + 1:t + 3]:
                    out -= 1
                b.pop(out)
            b.insert(0, wish)
        lists += more == d
    print(lists % 998244353)


main()
