import sys

# Fill cartons one at a time with every possible content (i small, j big packets,
# i + 2j <= c) and keep the set of (small packed, big packed) pairs that can be
# reached. The answer is the first number of cartons that reaches (x, y).


def fewest(x, y, c):
    kinds = [(i, j) for j in range(c // 2 + 1) for i in range(c - 2 * j + 1)]
    reach = {(0, 0)}
    boxes = 0
    while (x, y) not in reach:
        boxes += 1
        reach = {(min(x, a + i), min(y, b + j)) for a, b in reach for i, j in kinds}
    return boxes


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        x, y, c = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
        if x > 12 or y > 12 or c > 12:
            sys.exit("brute: values too big")
        out.append(str(fewest(x, y, c)))
    print("\n".join(out))


main()
