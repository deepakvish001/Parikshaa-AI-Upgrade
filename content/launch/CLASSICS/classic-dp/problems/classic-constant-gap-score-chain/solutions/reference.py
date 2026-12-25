import sys


def longest_chain(scores, d):
    # Return the largest number of picked matches.
    length = {}
    best = 0
    for x in scores:
        before = length.get(x - d, 0)
        length[x] = before + 1  # viz: put
        best = max(best, length[x])
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_chain(data[2:], data[1]))


main()
