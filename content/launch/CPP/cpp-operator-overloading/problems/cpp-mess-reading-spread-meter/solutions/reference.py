import sys


def main():
    data = sys.stdin.read().split()
    pos = 0

    def take():
        nonlocal pos
        pos += 1
        return int(data[pos - 1])

    m, q = take(), take()
    ks = [take() for _ in range(m)]
    meters = [[k, 0, [], []] for k in ks]
    out = []

    def push(dq, head, item):
        pass

    from collections import deque
    for t in meters:
        t[2], t[3] = deque(), deque()
    for _ in range(q):
        kind = take()
        i = take() - 1
        if kind == 1:
            x = take()
            k, count, high, low = meters[i]
            count += 1
            meters[i][1] = count
            for dq, sign in ((high, 1), (low, -1)):
                while dq and dq[-1][1] <= sign * x:
                    dq.pop()
                dq.append((count, sign * x))
                if dq[0][0] <= count - k:
                    dq.popleft()
            out.append(high[0][1] + low[0][1])
        elif kind == 2:
            out.append(meters[i][1])
        else:
            j = take() - 1
            k, count, high, low = meters[i]
            meters[j] = [k, count, deque(high), deque(low)]
    out.append(sum(t[1] for t in meters))
    print("\n".join(map(str, out)))


main()
