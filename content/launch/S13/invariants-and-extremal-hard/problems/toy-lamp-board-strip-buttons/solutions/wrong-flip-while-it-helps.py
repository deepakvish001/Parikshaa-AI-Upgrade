import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[2]), int(data[3])
    small = [[0] * a for _ in range(b)]
    for i, row in enumerate(data[4:]):
        for j, ch in enumerate(row):
            small[i % b][j % a] ^= int(ch)
    changed = True
    while changed:
        changed = False
        for i in range(b):
            if 2 * sum(small[i]) > a:
                small[i] = [1 - x for x in small[i]]
                changed = True
        for j in range(a):
            if 2 * sum(small[i][j] for i in range(b)) > b:
                for i in range(b):
                    small[i][j] ^= 1
                changed = True
    print(sum(map(sum, small)))


main()
