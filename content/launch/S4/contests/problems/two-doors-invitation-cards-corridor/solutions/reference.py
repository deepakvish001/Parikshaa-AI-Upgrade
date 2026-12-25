import sys


def fewest_steps(n, L, p):
    # Meera walks from position 0, Kabir from position L. Return the smallest total walk.
    marks = [0] + sorted(p) + [L]
    widest = 0
    for i in range(1, len(marks)):
        gap = marks[i] - marks[i - 1]
        widest = max(widest, gap)  # viz: gap
    return 2 * (L - widest)


def main():
    data = sys.stdin.read().split()
    n, L = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:]]
    print(fewest_steps(n, L, p))


main()
