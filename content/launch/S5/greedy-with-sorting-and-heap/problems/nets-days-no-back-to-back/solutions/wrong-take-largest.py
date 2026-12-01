import sys


def best_points(a, k):
    # Wrong: take the best free day, block its two neighbours, repeat. It never undoes a
    # choice, so one big day can block two good days that together are worth more.
    n = len(a)
    order = sorted(range(n), key=lambda i: -a[i])
    blocked = [False] * n
    total = 0
    picked = 0
    for i in order:
        if picked == k:
            break
        if blocked[i]:
            continue
        total += a[i]
        picked += 1
        blocked[i] = True
        if i > 0:
            blocked[i - 1] = True
        if i + 1 < n:
            blocked[i + 1] = True
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(best_points(a, k)))
    sys.stdout.write("\n".join(out) + "\n")


main()
