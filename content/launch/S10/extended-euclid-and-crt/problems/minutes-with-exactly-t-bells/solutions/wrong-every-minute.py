import sys


def main():
    data = sys.stdin.read().split()
    at = 0

    def take():
        nonlocal at
        at += 1
        return int(data[at - 1])

    for _ in range(take()):
        k, t, L, R = take(), take(), take(), take()
        bells = [(take(), take()) for _ in range(k)]
        total = 0
        for x in range(L, R + 1):
            ringing = 0
            for p, r in bells:
                if x % p == r:
                    ringing += 1
            if ringing == t:
                total += 1
        print(total)


main()
