import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s, t, u, d, m = data[:6]
    closed = set(data[6:6 + m])
    states = {(s, 0, 0)}
    for presses in range(5 * n + 2):
        if any(f == t for f, _, _ in states):
            print(presses)
            return
        nxt = set()
        for f, way, run in states:
            for go, step in ((1, u), (2, -d)):
                g = f + step
                again = run + 1 if go == way else 1
                if 1 <= g <= n and g not in closed and again <= 2:
                    nxt.add((g, go, again))
        if not nxt:
            break
        states = nxt
    print(-1)


main()
