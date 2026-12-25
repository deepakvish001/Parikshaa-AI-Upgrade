import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    h = data[1:]
    best = [len(h)]

    def go(i, tops):
        if len(tops) >= best[0]:
            return
        if i == len(h):
            best[0] = len(tops)
            return
        for j in range(len(tops)):
            if h[i] <= tops[j]:
                old = tops[j]
                tops[j] = h[i]
                go(i + 1, tops)
                tops[j] = old
        tops.append(h[i])
        go(i + 1, tops)
        tops.pop()

    go(0, [])
    print(best[0])


main()
