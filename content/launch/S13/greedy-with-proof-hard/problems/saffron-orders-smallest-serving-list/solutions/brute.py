import sys
from itertools import permutations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    p, d = data[1::2], data[2::2]
    for order in permutations(range(n)):
        now = 0
        for i in order:
            now += p[i]
            if now > d[i]:
                break
        else:
            print(*(i + 1 for i in order))
            return
    print(-1)


main()
