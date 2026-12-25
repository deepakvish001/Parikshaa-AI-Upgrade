import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    rest = data[2 + n:]
    for k in range(q):
        l, x = rest[2 * k], rest[2 * k + 1]
        seen = {0}
        answer = 0 if x == 0 else -1
        for i in range(l - 1, n):
            if answer != -1:
                break
            seen |= {s ^ a[i] for s in seen}
            if x in seen:
                answer = i - l + 2
        print(answer)


main()
