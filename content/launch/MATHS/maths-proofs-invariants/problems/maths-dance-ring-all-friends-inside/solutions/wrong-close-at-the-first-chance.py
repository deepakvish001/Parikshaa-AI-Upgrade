import sys


def dance_ring(n, pairs):
    # pairs is a list of (u, v). Return the ring as a list.
    friends = [[] for _ in range(n + 1)]
    for u, v in pairs:
        friends[u].append(v)
        friends[v].append(u)
    place = [-1] * (n + 1)
    place[1] = 0
    path = [1]
    looked = [0] * (n + 1)
    while True:
        last = path[-1]
        back = [place[v] for v in friends[last] if 0 <= place[v] < len(path) - 2]
        if back:
            return path[max(back):]
        row = friends[last]
        i = looked[last]
        while i < len(row) and place[row[i]] >= 0:
            i += 1
        looked[last] = i
        if i == len(row):
            break
        place[row[i]] = len(path)
        path.append(row[i])  # viz: grow
    first = min(place[v] for v in friends[path[-1]])
    return path[first:]  # viz: close


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    pairs = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    ring = dance_ring(n, pairs)
    print(len(ring))
    print(*ring)


main()
