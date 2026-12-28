import sys


def play(rows, budget, a, c):
    n = len(rows)
    unread = [p for _, p, _ in rows]
    times = [[] for _ in range(n)]
    now = 0
    while any(len(times[i]) < rows[i][2] for i in range(n)):
        gets = [i for i in range(n) if unread[i] == 0 and len(times[i]) < rows[i][2]]
        work = len(gets)
        room = budget - work
        for i in range(n):
            if room > 0 and unread[i] > 0 and rows[i][0] <= now:
                piece = min(room, unread[i])
                unread[i] -= piece
                room -= piece
                work += piece
                if unread[i] == 0:
                    gets.append(i)
        if work == 0:
            now = min(rows[i][0] for i in range(n) if unread[i] > 0)
            continue
        now += a + c * work
        for i in gets:
            times[i].append(now)
    gap = 0
    for row in times:
        for x, y in zip(row, row[1:]):
            gap = max(gap, y - x)
    return [row[0] for row in times], gap


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, budget, a, c = data[at:at + 4]
        at += 4
        rows = [tuple(data[at + 3 * i:at + 3 * i + 3]) for i in range(n)]
        at += 3 * n
        first, gap = play(rows, budget, a, c)
        print(" ".join(map(str, first)))
        print(gap)


main()
