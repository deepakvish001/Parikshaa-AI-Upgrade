import sys


def solve(n, q, wall, calls):
    # TODO: for each called word, count the wall words that are its anagrams.
    # Return the list of answers, one per called word.
    return []


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    wall = data[2:2 + n]
    calls = data[2 + n:2 + n + q]
    sys.stdout.write("\n".join(map(str, solve(n, q, wall, calls))) + "\n")


main()
