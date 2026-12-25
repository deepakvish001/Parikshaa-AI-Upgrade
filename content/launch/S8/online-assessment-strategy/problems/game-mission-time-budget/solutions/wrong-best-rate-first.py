import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, left = data[0], data[1]
    options = []
    for i in range(n):
        a, p, b, q = data[2 + 4 * i:6 + 4 * i]
        options.append((p / a, a, p, i))
        options.append((q / b, b, q, i))
    used, score = set(), 0
    for _, cost, gain, i in sorted(options, reverse=True):
        if i not in used and cost <= left:
            used.add(i)
            left -= cost
            score += gain
    print(score)


main()
