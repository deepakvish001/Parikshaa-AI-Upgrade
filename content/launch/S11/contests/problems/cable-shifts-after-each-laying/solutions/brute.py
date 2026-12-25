import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cables = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    answers = []
    for count in range(1, m + 1):
        best = None
        for mask in range(1 << count):
            balance = {}
            for i in range(count):
                step = 1 if mask >> i & 1 else -1
                for box in cables[i]:
                    balance[box] = balance.get(box, 0) + step
            value = sum(abs(x) for x in balance.values())
            if best is None or value < best:
                best = value
        answers.append(best)
    print(*answers)


main()
