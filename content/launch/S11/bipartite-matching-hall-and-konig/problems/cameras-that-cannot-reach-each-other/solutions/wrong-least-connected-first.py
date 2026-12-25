import sys


def camera_rooms(n, doors):
    # doors holds (u, v), rooms numbered from 1. Return the chosen rooms.
    sys.setrecursionlimit(10000)
    out = [[] for _ in range(n)]
    for u, v in doors:
        out[u - 1].append(v - 1)
    reach = []
    for s in range(n):
        seen = 1 << s
        stack = [s]
        while stack:
            for w in out[stack.pop()]:
                if not seen >> w & 1:
                    seen |= 1 << w
                    stack.append(w)
        reach.append(seen)
    links = [[bool((reach[a] >> b & 1) or (reach[b] >> a & 1)) for b in range(n)] for a in range(n)]
    greedy = []
    for v in sorted(range(n), key=lambda a: (sum(links[a]), a)):
        if not any(links[v][u] for u in greedy):
            greedy.append(v)
    return [v + 1 for v in greedy]
    reps = []
    keep = sum(1 << v for v in reps)
    adj = [reach[v] & keep & ~(1 << v) for v in range(n)]
    taker = [-1] * n
    seen_right = 0

    def augment(u):
        nonlocal seen_right
        while adj[u] & ~seen_right:
            low = adj[u] & ~seen_right
            low &= -low
            seen_right |= low
            v = low.bit_length() - 1
            if taker[v] < 0 or augment(taker[v]):
                taker[v] = u
                return True
        return False

    for u in reps:
        seen_right = 0
        augment(u)
    matched = set(taker)
    left = {u for u in reps if u not in matched}
    todo = list(left)
    right = 0
    while todo:
        u = todo.pop()
        fresh = adj[u] & ~right
        right |= fresh
        while fresh:
            v = (fresh & -fresh).bit_length() - 1
            fresh &= fresh - 1
            w = taker[v]
            if w >= 0 and w not in left:
                left.add(w)
                todo.append(w)
    chosen = []
    for v in reps:
        if v in left and not right >> v & 1:
            chosen.append(v + 1)  # viz: pick
    return chosen


def main():
    d = list(map(int, sys.stdin.read().split()))
    rooms = camera_rooms(d[0], list(zip(d[2::2], d[3::2])))
    print(len(rooms))
    print(*rooms)


main()
