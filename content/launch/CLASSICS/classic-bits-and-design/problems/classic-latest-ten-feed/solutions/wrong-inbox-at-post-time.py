import sys
import heapq


def feed(n, events):
    # events are [1, a], [2, a, b], [3, a, b] or [4, a]. Return one list per look.
    posts = {}
    inbox = {}
    follows = {}
    number = 0
    out = []
    for event in events:
        kind, a = event[0], event[1]
        if kind == 1:
            number += 1
            for who, seen in [(a, None)] + [(w, s) for w, s in follows.items() if a in s]:
                inbox.setdefault(who, []).append(number)
        elif kind == 2:
            if event[2] != a:
                follows.setdefault(a, set()).add(event[2])  # viz: follow
        elif kind == 3:
            follows.get(a, set()).discard(event[2])
        else:
            heads = []
            for who in [a, *follows.get(a, ())]:
                if who in posts:
                    heads.append((-posts[who][-1], who, len(posts[who]) - 1))
            heapq.heapify(heads)
            top = []
            while heads and len(top) < 10:
                value, who, i = heapq.heappop(heads)
                top.append(-value)
                if i:
                    heapq.heappush(heads, (-posts[who][i - 1], who, i - 1))
            out.append(inbox.get(a, [])[::-1][:10])
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    events = []
    for _ in range(q):
        kind, a = next(data), next(data)
        events.append([kind, a, next(data)] if kind in (2, 3) else [kind, a])
    for top in feed(n, events):
        print(*(top or [-1]))


main()
