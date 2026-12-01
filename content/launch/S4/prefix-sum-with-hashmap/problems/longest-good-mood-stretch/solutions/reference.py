import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = data[1]
    # pre = (good days) - (bad days) among days 1..i+1
    # first[v] = the first index where the prefix value v appeared (-1 is the empty prefix)
    first = {0: -1}
    pre = 0
    best = 0
    for i in range(n):
        pre += 1 if s[i] == "G" else -1
        if pre > 0:
            best = i + 1                          # all of days 1..i+1 work
        elif pre - 1 in first:
            best = max(best, i - first[pre - 1])  # start right after the first prefix pre - 1
        first.setdefault(pre, i)   # viz: day
    print(best)


main()
