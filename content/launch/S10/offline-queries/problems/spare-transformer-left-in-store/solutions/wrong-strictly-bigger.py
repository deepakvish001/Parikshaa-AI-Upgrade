import sys


def spare_sizes(cap, out, days, needs):
    # transformer i has capacity cap[i] and leaves on day out[i].
    n = len(cap)
    items = sorted(zip(cap, out))
    caps = [c for c, _ in items]
    leaving = sorted(range(n), key=lambda i: items[i][1])
    nxt = list(range(n + 1))

    def find(x):
        while nxt[x] != x:
            nxt[x] = nxt[nxt[x]]
            x = nxt[x]
        return x

    answer = [-1] * len(days)
    gone = 0
    for i in sorted(range(len(days)), key=days.__getitem__):
        while gone < n and items[leaving[gone]][1] <= days[i]:
            p = leaving[gone]
            nxt[p] = p + 1  # viz: leave
            gone += 1
        p = find(bisect.bisect_right(caps, needs[i]))
        answer[i] = caps[p] if p < n else -1  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + 2 * n:]
    for x in spare_sizes(data[2:2 + n], data[2 + n:2 + 2 * n], rest[0:2 * q:2], rest[1:2 * q:2]):
        print(x)


import bisect

main()
