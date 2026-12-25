import sys


def main():
    data = sys.stdin.read().split()
    at = 0

    def take():
        nonlocal at
        at += 1
        return int(data[at - 1])

    for _ in range(take()):
        k, D = take(), take()
        beds = [(take(), take(), take()) for _ in range(k)]
        period = 1
        for m, _, _ in beds:
            a, b = period, m
            while b:
                a, b = b, a % b
            period = period // a * m
        answer = -1
        for d in range(D, D + period):
            if all(d % m in (u, v) for m, u, v in beds):
                answer = d
                break
        print(answer)


main()
