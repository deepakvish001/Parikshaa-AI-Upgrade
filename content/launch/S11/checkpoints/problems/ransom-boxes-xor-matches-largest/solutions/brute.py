import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, a = data[0], data[1:]
    answer = 0
    for l in range(n):
        mix = 0
        top = 0
        for r in range(l, n):
            mix ^= a[r]
            top = max(top, a[r])
            if mix == top:
                answer += 1
    print(answer)


main()
