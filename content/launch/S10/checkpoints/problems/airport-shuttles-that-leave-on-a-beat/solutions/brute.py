import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, r = data[0], data[1]
    routes, at = [], 2
    for _ in range(r):
        p, k = data[at], data[at + 1]
        at += 2
        stops = data[at:at + k]
        at += k
        times = data[at:at + k - 1]
        at += k - 1
        routes.append((p, stops, times))
    far = float("inf")
    best = [far] * (n + 1)
    best[1] = 0
    changed = True
    while changed:
        changed = False
        for p, stops, times in routes:
            board, offset = far, 0
            for i in range(len(times)):
                here = best[stops[i]]
                if here < far:
                    leaves = offset
                    if here > offset:
                        leaves += (here - offset + p - 1) // p * p
                    board = min(board, leaves)
                offset += times[i]
                if board < far:
                    board += times[i]
                    if board < best[stops[i + 1]]:
                        best[stops[i + 1]] = board
                        changed = True
    print(best[n] if best[n] < far else -1)


main()
