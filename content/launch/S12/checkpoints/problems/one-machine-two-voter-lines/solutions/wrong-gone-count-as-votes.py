import sys
from collections import deque


def booth_times(d, k, m, r, a, s, w):
    n = len(a)
    out = [-1] * n
    lines = (deque(), deque())
    now = run = cast = nxt = 0
    while True:
        while nxt < n and a[nxt] <= now:
            lines[s[nxt]].append(nxt)
            nxt += 1
        for q in lines:
            while q and a[q[0]] + w[q[0]] < now:
                q.popleft()
                cast += 1
        rest, old = lines
        if not old and not rest:
            if nxt == n:
                return out
            now = a[nxt]
            continue
        if old and (not rest or run < k):
            who = old.popleft()
            run += 1
        else:
            who = rest.popleft()
            run = 0
        cast += 1
        now += d
        out[who] = now  # viz: vote
        if cast % m == 0:
            now += r


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, d, k, m, r = data[:5]
    body = data[5:]
    print(*booth_times(d, k, m, r, body[0::3], body[1::3], body[2::3]))


main()
