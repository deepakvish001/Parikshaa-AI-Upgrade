import sys


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        n, d, passes = map(int, read().split())
        box = []
        for _ in range(n):
            values = list(map(int, read().split()))
            box.append(([1] + values[:d], values[d]))
        rule = [0] * (d + 1)
        total = [0] * (d + 1)
        shown = 0
        for _ in range(passes):
            for mango, label in box:
                score = sum(p * q for p, q in zip(rule, mango))
                if (label == 1 and score <= 0) or (label == -1 and score >= 0):
                    rule = [p + label * q for p, q in zip(rule, mango)]
                total = [p + q for p, q in zip(total, rule)]
                shown += 1
        print(" ".join("%.9f" % (v / shown) for v in total))


main()
