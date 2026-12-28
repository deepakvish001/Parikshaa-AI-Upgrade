import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        s, m, q = data[at:at + 3]
        at += 3
        values = data[at:at + m]
        at += m
        everyone = []
        for _ in range(s):
            for v, c in zip(values, data[at:at + m]):
                everyone += [v] * c
            at += m
        everyone.sort()
        answers = []
        for p in data[at:at + q]:
            rank = 1
            while rank * 100 < p * len(everyone):
                rank += 1
            answers.append(everyone[rank - 1])
        at += q
        print(*answers)


main()
