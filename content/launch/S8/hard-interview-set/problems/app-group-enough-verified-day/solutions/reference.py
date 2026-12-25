import sys
from bisect import bisect_left


def first_days(verified, friendships, questions):
    # users are numbered from 1; verified[i] belongs to user i + 1
    n = len(verified)
    parent = list(range(n + 1))
    joined = [0] * (n + 1)
    size = [1] * (n + 1)
    days = [[0] for _ in range(n + 1)]
    counts = [[0]] + [[v] for v in verified]

    def root(x):
        while parent[x] != x:
            x = parent[x]
        return x

    for day, (a, b) in enumerate(friendships, 1):
        a, b = root(a), root(b)
        if a == b:
            continue
        if size[a] < size[b]:
            a, b = b, a
        parent[b] = a
        joined[b] = day
        size[a] += size[b]
        total = counts[a][-1] + counts[b][-1]
        days[a].append(day)
        counts[a].append(total)  # viz: join
    answers = []
    for u, s in questions:
        x, since = u, 0
        while True:
            at = max(bisect_left(counts[x], s), bisect_left(days[x], since))
            if at < len(days[x]):
                answers.append(days[x][at])
                break
            if parent[x] == x:
                answers.append(-1)
                break
            since = joined[x]
            x = parent[x]
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    verified = data[3:3 + n]
    rest = data[3 + n:]
    friendships = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    questions = [(rest[2 * m + 2 * i], rest[2 * m + 2 * i + 1]) for i in range(q)]
    print("\n".join(map(str, first_days(verified, friendships, questions))))


main()
