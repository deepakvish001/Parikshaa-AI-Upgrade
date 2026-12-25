import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    tag = data[1:1 + n]
    best = {tag[0]: 0}
    moves = 0
    for i in range(1, n):
        moves = min(moves + 1, best.get(tag[i], n) + 1)
        best[tag[i]] = min(best.get(tag[i], n), moves)
    print(moves)


main()
