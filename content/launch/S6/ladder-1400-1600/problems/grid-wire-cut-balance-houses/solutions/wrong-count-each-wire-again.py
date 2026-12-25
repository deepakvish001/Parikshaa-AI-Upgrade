import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = [0] + data[1:n + 1]
    p = [0, 0] + data[n + 1:]
    total = sum(h)
    best = None
    for cut in range(2, n + 1):
        below = 0
        for pole in range(1, n + 1):
            at = pole
            while at > cut:
                at = p[at]
            if at == cut:
                below += h[pole]
        diff = abs(total - 2 * below)
        if best is None or diff < best[0]:
            best = (diff, cut)
    print(best[1], best[0])


main()
