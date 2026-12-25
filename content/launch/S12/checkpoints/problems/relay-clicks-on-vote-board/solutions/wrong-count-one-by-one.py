import sys


def main():
    a, b = map(int, sys.stdin.read().split())
    bars = ["abcdef", "bc", "abdeg", "abcdg", "bcfg", "acdfg", "acdefg", "abc", "abcdefg", "abcdfg"]
    total = 0
    for x in range(a, b):
        old = str(x).rjust(17)
        new = str(x + 1).rjust(17)
        for i in range(17):
            if old[i] != new[i]:
                first = set(bars[int(old[i])]) if old[i] != " " else set()
                second = set(bars[int(new[i])]) if new[i] != " " else set()
                total += len(first ^ second)
    print(total)


main()
