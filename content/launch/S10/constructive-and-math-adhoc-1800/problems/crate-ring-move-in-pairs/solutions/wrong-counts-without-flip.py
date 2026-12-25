import sys


def fewest_pair_moves(s, t):
    prefix = []
    surplus = 0
    for i in range(len(s)):
        have = s[i] == "L"
        want = t[i] == "L"
        surplus += have - want
        prefix.append(surplus)  # viz: scan
    if surplus != 0:
        return -1
    middle = sorted(prefix)[len(prefix) // 2]
    return sum(abs(x - middle) for x in prefix)


def main():
    d = sys.stdin.read().split()
    print(fewest_pair_moves(d[1], d[2]))


main()
