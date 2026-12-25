import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h = data[0], data[1]
    scenes = sorted(tuple(data[2 + 3 * i: 5 + 3 * i]) for i in range(n))
    last = []
    best = [10**18]

    def place(i, paid):
        if paid >= best[0]:
            return
        if i == n:
            best[0] = paid
            return
        s, e, x = scenes[i]
        for k in range(len(last)):
            end, at = last[k]
            if end + abs(at - x) <= s:
                last[k] = (e, x)
                place(i + 1, paid + abs(at - x))
                last[k] = (end, at)
        last.append((e, x))
        place(i + 1, paid + h)
        last.pop()

    place(0, 0)
    print(best[0])


main()
