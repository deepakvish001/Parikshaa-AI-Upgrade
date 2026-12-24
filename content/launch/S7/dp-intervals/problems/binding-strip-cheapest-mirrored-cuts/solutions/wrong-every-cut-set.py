import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    c = [int(x) for x in data[1:]]
    best = None
    for mask in range(1 << (len(s) - 1)):
        start, cost, good = 0, 0, True
        for i in range(len(s)):
            if i == len(s) - 1 or mask >> i & 1:
                piece = s[start:i + 1]
                if piece != piece[::-1]:
                    good = False
                    break
                if i < len(s) - 1:
                    cost += c[i]
                start = i + 1
        if good and (best is None or cost < best):
            best = cost
    print(best)


main()
