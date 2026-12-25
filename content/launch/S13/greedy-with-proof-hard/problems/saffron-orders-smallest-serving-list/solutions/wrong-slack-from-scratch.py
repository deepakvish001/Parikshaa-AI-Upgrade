import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    p, d = data[1::2], data[2::2]
    queue = sorted(range(n), key=lambda i: d[i])
    total = 0
    for i in queue:
        total += p[i]
        if total > d[i]:
            print(-1)
            return
    now, out = 0, []
    while queue:
        best, room, need = n, 10**18, now
        for i in queue:
            if p[i] <= room and i < best:
                best = i
            need += p[i]
            room = min(room, d[i] - need)
        queue.remove(best)
        now += p[best]
        out.append(best + 1)
    print(*out)


main()
