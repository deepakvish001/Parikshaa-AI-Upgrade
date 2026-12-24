import sys


def clues_per_day(n, rules):
    # rules is a list of (u, v): clue v needs clue u. Return the list of day sizes.
    after = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in rules:
        after[u].append(v)
        waiting[v] += 1
    batch = [c for c in range(1, n + 1) if waiting[c] == 0]
    days = []
    seen = set(batch)
    while batch:
        days.append(len(batch))  # viz: day
        later = []
        for c in batch:
            for v in after[c]:
                waiting[v] -= 1
                if waiting[v] >= 0 and v not in seen:
                    seen.add(v)
                    later.append(v)
        batch = later
    return days


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    days = clues_per_day(n, rules)
    print(len(days))
    print(*days)


main()
