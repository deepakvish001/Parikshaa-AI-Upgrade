import sys


def play(m, rows, u, v):
    counter = [0] * m
    start = [None] * len(rows)
    came = 0
    now = 0
    for _ in range(len(rows)):
        while True:
            while came < len(rows) and rows[came][1] <= now:
                who = rows[came][0]
                waiting = set(rows[j][0] for j in range(came) if start[j] is None)
                if who not in waiting and waiting:
                    counter[who] = max(counter[who], min(counter[c] for c in waiting))
                came += 1
            waiting = sorted(set(rows[j][0] for j in range(came) if start[j] is None))
            if waiting:
                break
            now = rows[came][1]
        best = waiting[0]
        for c in waiting:
            if counter[c] < counter[best]:
                best = c
        for j in range(came):
            if start[j] is None and rows[j][0] == best:
                break
        cost = u * rows[j][2] + v * rows[j][3]
        start[j] = now
        counter[best] += cost
        now += cost
    return start, counter


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, u, v = data[at:at + 4]
        at += 4
        rows = [tuple(data[at + 4 * i:at + 4 * i + 4]) for i in range(n)]
        at += 4 * n
        start, counter = play(m, rows, u, v)
        print(" ".join(map(str, start)))
        print(" ".join(map(str, counter)))


main()
