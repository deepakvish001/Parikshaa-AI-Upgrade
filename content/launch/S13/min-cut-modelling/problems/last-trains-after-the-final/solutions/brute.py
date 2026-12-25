import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    seats = data[2:2 + m]
    left = [{} for _ in range(n + m + 2)]
    s, t = n + m, n + m + 1
    for j in range(m):
        left[n + j][t] = seats[j]
        left[t][n + j] = 0
    for i in range(n):
        a, d, w = data[2 + m + 3 * i:5 + m + 3 * i]
        left[s][i] = d
        left[i][s] = 0
        for j in range(a - 1, m):
            left[i][n + j] = w
            left[n + j][i] = 0
    total = 0
    while True:
        came = {s: None}
        line = [s]
        for u in line:
            for v, room in left[u].items():
                if room > 0 and v not in came:
                    came[v] = u
                    line.append(v)
        if t not in came:
            break
        push, v = None, t
        while came[v] is not None:
            room = left[came[v]][v]
            push = room if push is None else min(push, room)
            v = came[v]
        v = t
        while came[v] is not None:
            left[came[v]][v] -= push
            left[v][came[v]] += push
            v = came[v]
        total += push
    print(total)


main()
