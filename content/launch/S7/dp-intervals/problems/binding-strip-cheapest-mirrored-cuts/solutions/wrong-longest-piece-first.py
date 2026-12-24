import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    c = [int(x) for x in data[1:]]
    start, cost = 0, 0
    while start < len(s):
        for end in range(len(s), start, -1):
            piece = s[start:end]
            if piece == piece[::-1]:
                break
        if end < len(s):
            cost += c[end - 1]
        start = end
    print(cost)


main()
