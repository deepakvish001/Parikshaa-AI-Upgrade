import sys


def main():
    data = sys.stdin.read().split()
    price = [int(x) for x in data[:26]]
    a, b = data[26], data[27]
    prev = [(0, 0)] * (len(b) + 1)
    for c in a:
        cur = [(0, 0)] * (len(b) + 1)
        value = price[ord(c) - 97]
        for j in range(1, len(b) + 1):
            top = max(prev[j], cur[j - 1])
            if c == b[j - 1]:
                top = max(top, (prev[j - 1][0] + 1, prev[j - 1][1] + value))
            cur[j] = top
        prev = cur
    print(prev[len(b)][1])


main()
