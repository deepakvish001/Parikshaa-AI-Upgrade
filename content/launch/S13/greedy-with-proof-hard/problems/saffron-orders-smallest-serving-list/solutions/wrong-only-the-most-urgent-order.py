import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    p, d = data[1::2], data[2::2]
    queue = sorted(range(n), key=lambda i: d[i])
    total = 0
    for i in queue:
        total += p[i]
        if total > d[i]:
            print(-1)
            return
    waiting = list(range(n))
    now, out = 0, []
    while waiting:
        urgent = min(waiting, key=lambda i: d[i])
        for i in waiting:
            if i == urgent or now + p[i] + p[urgent] <= d[urgent]:
                break
        now += p[i]
        out.append(i + 1)
        waiting.remove(i)
    print(*out)


main()
