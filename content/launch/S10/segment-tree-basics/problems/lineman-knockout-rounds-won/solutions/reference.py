import sys


def rounds_won(score, events):
    # events: list of (type, p, x). Return the answers of type 2.
    n = len(score)
    top = [0] * n + score
    for v in range(n - 1, 0, -1):
        top[v] = max(top[2 * v], top[2 * v + 1])
    answers = []
    for kind, p, x in events:
        v = n + p - 1
        if kind == 1:
            top[v] = x
            while v > 1:
                v //= 2
                top[v] = max(top[2 * v], top[2 * v + 1])
            continue
        mine, wins = top[v], 0
        while v > 1:
            other = top[v ^ 1]
            if other > mine or (other == mine and v % 2 == 1):
                break
            wins += 1  # viz: win
            v //= 2
        answers.append(wins)  # viz: tell
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    score = d[2:2 + n]
    events = [tuple(d[i:i + 3]) for i in range(2 + n, 2 + n + 3 * q, 3)]
    for a in rounds_won(score, events):
        print(a)


main()
