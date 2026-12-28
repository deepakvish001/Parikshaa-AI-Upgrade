import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, C, K = data[at:at + 4]
        at += 4
        plants = []
        for _ in range(n):
            plants.append((data[at:at + d], data[at + d]))
            at += d + 1
        errors = []
        for k in range(1, K + 1):
            wrong = 0
            for i in range(n):
                others = []
                for j in range(n):
                    if j != i:
                        far = sum((a - b) ** 2 for a, b in zip(plants[i][0], plants[j][0]))
                        others.append((far, j))
                others.sort()
                votes = [0] * C
                for far, j in others[:k]:
                    votes[plants[j][1]] += 1
                if votes.index(max(votes)) != plants[i][1]:
                    wrong += 1
            errors.append(wrong)
        best = errors.index(min(errors))
        print("%d %.6f" % (best + 1, errors[best] / n))
        print(*errors)


main()
