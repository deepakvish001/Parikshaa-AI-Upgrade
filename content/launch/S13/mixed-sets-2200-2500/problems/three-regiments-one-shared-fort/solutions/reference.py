import sys


def meeting_trios(n, road, g):
    # road[i] < i is joined to i for i = 2..n, g[1..n] are the regiments. Return the count.
    below = [1] * (n + 1)
    for i in range(n, 1, -1):
        below[road[i]] += below[i]
    place = [0] * (n + 1)   # the turn of a fort in a walk from fort 1
    free = [1] * (n + 1)
    up = [0] * n            # by turn: the turn of the fort above
    forts = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        p = road[i]
        place[i] = t = free[p]
        free[p] += below[i]
        free[i] = t + 1
        up[t] = place[p]
    turn = [0] * n
    for i in range(1, n + 1):
        turn[place[i]] = g[i]
    for t in range(n):
        forts[turn[t]].append(t)
    low = [up]
    span = 1
    while 2 * span <= n:
        low.append(list(map(min, low[-1], low[-1][span:])))
        span *= 2
    roads = [0] * n
    tops = [0] * n
    for own in forts:
        if not own:
            continue
        top = last = own[0]
        roads[last] += 1
        for t in own[1:]:
            j = (t - last).bit_length() - 1
            row = low[j]
            meet = min(row[last + 1], row[t + 1 - (1 << j)])
            roads[t] += 1
            roads[meet] -= 1
            if meet < top:
                top = meet
            last = t
        roads[top] -= 1; tops[top] += 1  # viz: regiment
    answer = 0
    for t in range(n - 1, -1, -1):
        r = roads[t]
        if t:
            roads[up[t]] += r
        if tops[t]:
            a = r + tops[t]
            answer += (a * (a - 1) * (a - 2) - r * (r - 1) * (r - 2)) // 6
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    print(meeting_trios(n, [0, 0] + data[1:n], [0] + data[n:]))


main()
