import sys


def first_days(verified, friendships, questions):
    n = len(verified)
    parent = list(range(n + 1))
    count = [0] + list(verified)
    joined = [0] * (n + 1)
    size = [1] * (n + 1)
    days = [[0] for _ in range(n + 1)]
    counts = [[c] for c in count]

    def root(x):
        while parent[x] != x:
            x = parent[x]
        return x

    for day, (a, b) in enumerate(friendships, 1):
        a, b = root(a), root(b)
        if size[a] < size[b]:
            a, b = b, a
        if a != b:
            parent[b] = a
            joined[b] = day
            size[a] += size[b]
        # adds the other circle even when both are already one
        count[a] += count[b]
        days[a].append(day)
        counts[a].append(count[a])
    out = []
    for u, s in questions:
        x, since = u, 0
        while True:
            found = -1
            lo, hi = 0, len(days[x])
            while lo < hi:
                mid = (lo + hi) // 2
                if counts[x][mid] >= s and days[x][mid] >= since:
                    hi = mid
                else:
                    lo = mid + 1
            if lo < len(days[x]):
                found = days[x][lo]
            if found >= 0 or parent[x] == x:
                out.append(found)
                break
            since = joined[x]
            x = parent[x]
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    rest = data[3 + n:]
    friendships = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    questions = [(rest[2 * m + 2 * i], rest[2 * m + 2 * i + 1]) for i in range(q)]
    print("\n".join(map(str, first_days(data[3:3 + n], friendships, questions))))


main()
