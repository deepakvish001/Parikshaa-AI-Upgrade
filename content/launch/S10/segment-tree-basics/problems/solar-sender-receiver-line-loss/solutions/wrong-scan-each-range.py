import sys


def best_deals(c, send, receive, events):
    # events: list of (type, a, b, d). Return the answers of type 2.
    low = -10**18
    n = len(send)
    size = 1
    while size < n:
        size *= 2
    up = [low] * (2 * size)
    down = [low] * (2 * size)
    best = [low] * (2 * size)

    def pull(v):
        a, b = 2 * v, 2 * v + 1
        up[v] = max(up[a], up[b])
        down[v] = max(down[a], down[b])
        best[v] = max(best[a], best[b], up[a] + down[b])

    for i in range(n):
        up[size + i] = send[i] + c * i
        down[size + i] = receive[i] - c * i
    for v in range(size - 1, 0, -1):
        pull(v)

    answers = []
    for kind, a, b, d in events:
        if kind == 1:
            send[a - 1], receive[a - 1] = b, d
            v = size + a - 1
            up[v] = b + c * (a - 1)
            down[v] = d - c * (a - 1)
            while v > 1:
                v //= 2
                pull(v)  # viz: pull
            continue
        sender, deal = low, low
        for i in range(a - 1, b):
            here = receive[i] - c * i
            if sender + here > deal:
                deal = sender + here
            here = send[i] + c * i
            if here > sender:
                sender = here
        answers.append(deal)
        continue
        left, right = [], []
        lo, hi = size + a - 1, size + b
        while lo < hi:
            if lo & 1:
                left.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                right.append(hi)
            lo //= 2
            hi //= 2
        sender, deal = low, low
        for v in left + right[::-1]:
            deal = max(deal, best[v], sender + down[v])  # viz: join
            sender = max(sender, up[v])
        answers.append(deal)
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q, c = d[0], d[1], d[2]
    send = d[3:3 + n]
    receive = d[3 + n:3 + 2 * n]
    p = 3 + 2 * n
    events = [tuple(d[j:j + 4]) for j in range(p, p + 4 * q, 4)]
    for a in best_deals(c, send, receive, events):
        print(a)


main()
