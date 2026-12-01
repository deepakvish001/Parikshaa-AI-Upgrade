import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    b = [int(x) for x in data[1:1 + n]]
    best, best_cnt = 0, 0
    # TODO: find the most common change b[i + 1] - b[i] (the smaller one on a tie) and its count
    print(best, best_cnt)


main()
