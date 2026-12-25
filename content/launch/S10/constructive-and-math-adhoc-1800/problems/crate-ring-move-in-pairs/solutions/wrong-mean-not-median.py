import sys


def fewest_pair_moves(s, t):
    prefix = []
    surplus = 0
    for i in range(len(s)):
        have = (s[i] == "L") != (i % 2 == 1)
        want = (t[i] == "L") != (i % 2 == 1)
        surplus += have - want
        prefix.append(surplus)  # viz: scan
    if surplus != 0:
        return -1
    middle = round(sum(prefix) / len(prefix))
    return sum(abs(x - middle) for x in prefix)


def main():
    d = sys.stdin.read().split()
    print(fewest_pair_moves(d[1], d[2]))


main()
