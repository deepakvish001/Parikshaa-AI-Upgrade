import sys


def count_work(P, G):
    tokens_with = scores_with = tokens_without = scores_without = 0
    kept = 0
    for made in range(G):
        there = P + made
        for i in range(kept, there):
            tokens_with += 1
            scores_with += i + 1
        kept = there
        for i in range(there):
            tokens_without += 1
            scores_without += i + 1
    return tokens_with, tokens_without, scores_with, scores_without


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for i in range(data[0]):
        print(*count_work(data[1 + 2 * i], data[2 + 2 * i]))


main()
