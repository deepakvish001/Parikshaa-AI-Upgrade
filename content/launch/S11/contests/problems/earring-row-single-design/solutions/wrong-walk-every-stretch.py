import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    design = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        l, r = data[at], data[at + 1]
        at += 2
        odd = set()
        for x in design[l - 1:r]:
            if x in odd:
                odd.remove(x)
            else:
                odd.add(x)
        if not odd:
            print(0)
        elif len(odd) == 1:
            print(odd.pop())
        else:
            print(-1)


main()
