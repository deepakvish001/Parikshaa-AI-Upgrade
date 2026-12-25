import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    values = [int(x) for x in data[2:]]
    calls = sorted((value, place < n) for place, value in enumerate(values))
    total = len(calls)
    moves = 0
    for i in range(total - 1):
        if calls[i][1] != calls[i + 1][1]:
            moves += 1
    longest = 0
    for start in range(total):
        end = start
        while end < total and calls[end][1] == calls[start][1]:
            end += 1
        longest = max(longest, end - start)
    print(moves, longest)


main()
