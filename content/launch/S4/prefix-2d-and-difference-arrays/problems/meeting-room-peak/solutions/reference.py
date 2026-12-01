import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    T = max(int(x) for x in data[2:2 + 2 * n:2])  # the last minute any booking ends
    # d[t] = rooms taken at minute t minus rooms taken at minute t - 1. Index e <= T, so T + 1 boxes.
    d = [0] * (T + 1)
    for j in range(n):
        s, e = int(data[1 + 2 * j]), int(data[2 + 2 * j])
        d[s] += 1  # the room is in use from minute s ...
        d[e] -= 1  # viz: book
    # Walk the minutes 0..T - 1: after adding d[t], cur is the rooms in use during minute t.
    cur = 0
    best = 0
    at = 0
    for t in range(T):
        cur += d[t]
        if cur > best:  # strictly larger: on a tie the earlier minute stays
            best = cur
            at = t  # viz: better
    sys.stdout.write(f"{best} {at}\n")


main()
