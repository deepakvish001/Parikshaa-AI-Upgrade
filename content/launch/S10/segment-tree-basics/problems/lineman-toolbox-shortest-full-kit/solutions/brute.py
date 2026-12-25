import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, b = data[:3]
    kit = data[3:3 + n]
    rest = data[3 + n:]
    full = (1 << b) - 1
    for j in range(q):
        t, x, y = rest[3 * j:3 * j + 3]
        if t == 1:
            kit[x - 1] = y
            continue
        lengths = []
        for start in range(x - 1, y):
            have = 0
            for end in range(start, y):
                have |= kit[end]
                if have == full:
                    lengths.append(end - start + 1)
                    break
        print(min(lengths) if lengths else -1)


main()
