import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, w = data[:3]
    grams = []
    for i, c in enumerate(data[3:]):
        grams += [i] * c
    found = 0
    row = [0] * n

    def smallest():
        both = row + row
        back = both[::-1]
        for s in range(n):
            if both[s : s + n] < row or back[s : s + n] < row:
                return False
        return True

    def fill(at, left):
        nonlocal found
        if at == n:
            if left == 0 and smallest():
                found += 1
            return
        for kind in range(len(grams)):
            if grams[kind] <= left:
                row[at] = kind
                fill(at + 1, left - grams[kind])

    fill(0, w)
    print(found % 998244353)


main()
