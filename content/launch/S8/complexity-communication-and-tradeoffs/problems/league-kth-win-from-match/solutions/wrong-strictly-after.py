import sys
from bisect import bisect_right as bisect_left


def win_matches(winner, queries):
    # winner[i] won match i + 1. Each query is (t, l, k).
    wins = [[] for _ in range(len(winner) + 1)]
    for match, team in enumerate(winner, 1):
        wins[team].append(match)  # viz: keep
    answers = []
    for t, l, k in queries:
        days = wins[t]
        at = bisect_left(days, l) + k - 1
        answers.append(days[at] if at < len(days) else -1)  # viz: answer
    return answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    winner = data[2:2 + n]
    queries = [tuple(data[i:i + 3]) for i in range(2 + n, 2 + n + 3 * q, 3)]
    print(*win_matches(winner, queries))


main()
