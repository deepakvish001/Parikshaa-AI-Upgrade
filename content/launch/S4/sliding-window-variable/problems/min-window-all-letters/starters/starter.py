import sys


def main():
    data = sys.stdin.read().split()
    t, p = data[0], data[1]
    # TODO: find the shortest piece of t that holds every letter of p (with its count),
    # the leftmost one on a tie, or NONE
    answer = ""
    sys.stdout.write(answer + "\n")


main()
