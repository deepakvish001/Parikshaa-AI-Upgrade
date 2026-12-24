import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    fee = [0] + data[1:]

    def go(at, last):
        if at == n:
            return 0
        best = 10**18
        for step in (1, 2, 3):
            if step != last and at + step <= n:
                best = min(best, fee[at + step] + go(at + step, step))
        return best

    print(go(0, 0))


main()
