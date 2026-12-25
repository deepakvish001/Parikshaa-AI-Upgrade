import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, a, b = data[:3]
    fee = [0] + data[3:]
    big = 10**18

    def go(at):
        if at == n:
            return 0
        best = big
        for step in (a, b):
            if at + step <= n:
                best = min(best, fee[at + step] + go(at + step))
        return best

    answer = go(0)
    print(answer if answer < big else -1)


main()
