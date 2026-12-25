import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    tag = data[1:1 + n]
    last = {}
    for i in range(n):
        last[tag[i]] = i
    i = 0
    moves = 0
    while i < n - 1:
        i = last[tag[i]] if last[tag[i]] > i else i + 1
        moves += 1
    print(moves)


main()
