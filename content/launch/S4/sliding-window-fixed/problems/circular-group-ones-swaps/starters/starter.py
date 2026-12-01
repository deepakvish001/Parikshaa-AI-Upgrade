import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = data[1]   # s[i] == "1" when chair i + 1 has a cousin
    # TODO: the fewest swaps that seat all the cousins in 1 block of chairs (the block may wrap past chair n)
    print(0)


main()
