import sys


def alone(values, answer):
    pairs = sorted(zip(values, answer))
    n, ones = len(pairs), sum(answer)
    best, seen = 0, 0
    for i, (v, a) in enumerate(pairs):
        seen += a
        if i + 1 == n or pairs[i + 1][0] != v:
            right = (i + 1 - seen) + (ones - seen)
            best = max(best, right, n - right)
    return best / n


def predict_new(old, answer, new):
    votes = [0.0] * len(new)
    for j in range(len(old[0])):
        column = [r[j] for r in old]
        if alone(column, answer) > 0.9:
            continue
        one = [v for v, a in zip(column, answer) if a]
        zero = [v for v, a in zip(column, answer) if not a]
        a, b = sum(one) / len(one), sum(zero) / len(zero)
        spread = (sum((v - a) ** 2 for v in one) + sum((v - b) ** 2 for v in zero)) / len(column)
        if max(column) == min(column):
            continue
        for i, r in enumerate(new):
            votes[i] += (a - b) * (r[j] - (a + b) / 2) / spread
    return [1 if v > 0 else 0 for v in votes]


def main():
    data = sys.stdin.read().split()
    at = 2
    for _ in range(int(data[0])):
        n, u, d = (int(w) for w in data[at:at + 3])
        at += 3
        old = [[float(w) for w in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        answer = [int(w) for w in data[at:at + n]]
        at += n
        new = [[float(w) for w in data[at + i * d:at + i * d + d]] for i in range(u)]
        at += u * d
        print(*predict_new(old, answer, new))


main()
