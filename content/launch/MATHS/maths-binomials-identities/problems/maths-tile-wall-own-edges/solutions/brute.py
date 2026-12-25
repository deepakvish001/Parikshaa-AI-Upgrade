import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    left = data[2:2 + n]
    right = data[2 + n:]
    row = [0]
    for i in range(n):
        inner = [(row[j - 1] + row[j]) % 1000000007 for j in range(1, len(row))]
        row = [left[i]] + inner + [right[i]]
    print(row[k])


main()
