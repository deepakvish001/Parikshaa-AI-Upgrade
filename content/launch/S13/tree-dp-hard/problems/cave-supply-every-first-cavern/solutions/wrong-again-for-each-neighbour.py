import sys


def finish_times(n, up, load, ride):
    # up[i], load[i], ride[i] for i = 2..n. Return the list of the n answers.
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[up[i]].append(i)
    down = [0] * (n + 1)
    for v in range(n, 0, -1):
        clock = 0
        for q, s in sorted([(ride[c] + down[c], load[c]) for c in kids[v]], reverse=True):
            clock += s
            down[v] = max(down[v], clock + q)
    above = [0] * (n + 1)
    answer = [0] * (n + 1)
    for v in range(1, n + 1):
        items = [(ride[c] + down[c], load[c], c) for c in kids[v]]
        if v > 1:
            items.append((above[v], load[v], 0))
        items.sort(reverse=True)
        before, clock = [0], 0
        for q, s, c in items:
            clock += s
            before.append(max(before[-1], clock + q))
        answer[v] = before[-1]  # viz: start
        after = 0
        for i in range(len(items) - 1, -1, -1):
            q, s, c = items[i]
            if c:
                now = last = 0
                for q2, s2, c2 in items:
                    if c2 != c:
                        now += s2
                        last = max(last, now + q2)
                above[c] = ride[c] + last
            after = max(after, clock + q)
            clock -= s
    return answer[1:]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    up = [0, 0] + data[1::3]
    load = [0, 0] + data[2::3]
    ride = [0, 0] + data[3::3]
    print("\n".join(map(str, finish_times(n, up, load, ride))))


main()
