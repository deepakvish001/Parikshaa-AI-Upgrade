import sys


def cost(s, w, a, b):
    if a >= b:
        return 0
    low = cost(s, w, a, b - 1) + w[ord(s[b - 1]) - 97]
    for k in range(a, b - 1):
        if s[k] == s[b - 1]:
            low = min(low, cost(s, w, a, k + 1) + cost(s, w, k + 1, b - 1))
    return low


def main():
    data = sys.stdin.read().split()
    s = data[0]
    print(cost(s, [int(x) for x in data[1:]], 0, len(s)))


main()
