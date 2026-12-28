import sys


def train(rows, labels, passes):
    d = len(rows[0])
    weights = [0] * (d + 1)
    log = []
    while len(log) < passes:
        wrong = 0
        for row, label in zip(rows, labels):
            score = weights[0]
            for j in range(d):
                score += weights[j + 1] * row[j]
            guess = 1 if score > 0 else (-1 if score < 0 else 0)
            if guess != label:
                wrong += 1
                weights[0] += label
                for j in range(d):
                    weights[j + 1] += label * row[j]
        log.append(wrong)
        if wrong == 0:
            break
    return weights, log


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        n, d, passes = map(int, read().split())
        rows, labels = [], []
        for _ in range(n):
            values = list(map(int, read().split()))
            rows.append(values[:d])
            labels.append(values[d])
        weights, log = train(rows, labels, passes)
        print(*log)
        print(*weights)


main()
