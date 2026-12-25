import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, k = next(data), next(data), next(data)
    events = [(next(data), next(data), next(data)) for _ in range(m)]
    answers = []
    for _ in range(k):
        need, c = next(data), next(data)
        team = [next(data) for _ in range(c)]
        group = list(range(n + 1))
        charge = [0] * (n + 1)
        answer = -1
        for t, (kind, a, b) in enumerate(events, 1):
            if kind == 1:
                old, new = group[a], group[b]
                if old != new:
                    group = [new if g == old else g for g in group]
            else:
                mine = group[a]
                for s in range(1, n + 1):
                    if group[s] == mine:
                        charge[s] += b
                if sum(charge[s] for s in team) >= need:
                    answer = t
                    break
        answers.append(answer)
    print(*answers)


main()
