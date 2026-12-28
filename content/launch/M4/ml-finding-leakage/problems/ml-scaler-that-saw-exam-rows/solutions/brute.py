import sys


def learn(values):
    mean = sum(values) / len(values)
    if all(v == values[0] for v in values):
        return mean, 1.0
    total = 0.0
    for v in values:
        total += (v - mean) ** 2
    return mean, (total / len(values)) ** 0.5


def scaler_shift(train, test):
    answer = []
    for j in range(len(train[0])):
        old = [row[j] for row in train]
        new = [row[j] for row in test]
        mean_a, spread_a = learn(old)
        mean_b, spread_b = learn(old + new)
        worst = 0.0
        for v in new:
            worst = max(worst, abs((v - mean_a) / spread_a - (v - mean_b) / spread_b))
        answer.append(worst)
    return answer


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = []
        for _ in range(n + m):
            rows.append([float(x) for x in data[at:at + d]])
            at += d
        print(" ".join("%.6f" % x for x in scaler_shift(rows[:n], rows[n:])))


main()
