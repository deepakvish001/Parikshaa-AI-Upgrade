import sys


def closing_pairs(n, roads):
    # roads is a list of pairs (u, v). Return the number of pairs.
    # crossing v is split: enter 2v, leave 2v + 1; arc e and its back arc e ^ 1
    many = 9
    to, room = [], []
    near = [[] for _ in range(2 * n + 2)]

    def arc(a, b, c):
        near[a].append(len(to))
        to.append(b)
        room.append(c)
        near[b].append(len(to))
        to.append(a)
        room.append(0)

    for v in range(1, n + 1):
        arc(2 * v, 2 * v + 1, many if v in (1, n) else 1)  # arc number 2v - 2
    for u, v in roads:
        arc(2 * u + 1, 2 * v, many)
    start, goal = 2, 2 * n + 1

    def add_route():
        came = [-1] * (2 * n + 2)
        came[start] = 0
        todo = [start]
        for a in todo:
            for e in near[a]:
                if room[e] and came[to[e]] < 0:
                    came[to[e]] = e
                    todo.append(to[e])
        if came[goal] < 0:
            return False
        a = goal
        while a != start:
            e = came[a]
            room[e] -= 1
            room[e ^ 1] += 1
            a = to[e ^ 1]
        return True

    used = []

    def follow_route():
        # one route of the flow, without the depot, the airport and unbreakable crossings
        a, line = start, []
        while a != goal:
            for e in near[a]:
                if e % 2 == 0 and used[e + 1]:
                    break
            used[e + 1] -= 1
            if a % 2 == 0 and room[e] == 0:
                line.append(a // 2)
            a = to[e]
        return line

    def spread(a, seen):
        # everything new that can be reached from a in the network that is left
        if seen[a]:
            return []
        seen[a] = True
        fresh = [a]
        for b in fresh:
            for e in near[b]:
                if room[e] and not seen[to[e]]:
                    seen[to[e]] = True
                    fresh.append(to[e])
        return fresh

    add_route()
    used = room[:]
    seen, alone = [False] * (2 * n + 2), 0
    spread(start, seen)
    for v in follow_route():
        if not seen[2 * v + 1]:  # nothing goes around v
            alone += 1
            room[2 * v - 2] = many
            spread(2 * v + 1, seen)
    total = alone * (n - 2 - alone) + alone * (alone - 1) // 2
    add_route()
    if add_route():
        return total
    used = room[:]
    lines = [follow_route(), follow_route()]
    side, place = [-1] * (n + 1), [0] * (n + 1)
    for s in (0, 1):
        for i, v in enumerate(lines[s], 1):
            side[v], place[v] = s, i
    limits = []
    for line in lines:
        seen, deep, found = [False] * (2 * n + 2), [0, 0], []
        fresh = spread(start, seen)
        for v in line:
            for a in fresh + spread(2 * v, seen):
                if a == goal:
                    deep = [n, n]
                elif a % 2 == 0 and side[a // 2] >= 0:
                    s = side[a // 2]
                    deep[s] = max(deep[s], place[a // 2])
            fresh = []
            found.append((deep[0], deep[1]))  # viz: reach
        limits.append(found)
    good = [0]  # good[j]: how many of the first j places of Q can be cut
    for j, (_, own) in enumerate(limits[1], 1):
        good.append(good[-1] + (own <= j))
    high = 0
    for i, (own, low) in enumerate(limits[0], 1):
        while high < len(limits[1]) and limits[1][high][0] <= i:
            high += 1
        low = max(low, 1)  # viz: pick
        if own <= i and low <= high:
            total += good[high] - good[low - 1]
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(closing_pairs(data[0], list(zip(data[2::2], data[3::2]))))


main()
