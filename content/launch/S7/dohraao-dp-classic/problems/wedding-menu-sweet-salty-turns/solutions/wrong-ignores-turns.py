import sys


def longest_feast(a, b):
    row = [0] * (len(b) + 1)
    for c in a:
        new = [0]
        for j, d in enumerate(b):
            new.append(row[j] + 1 if c == d else max(row[j + 1], new[j]))
        row = new
    return row[-1]


def main():
    a, b = sys.stdin.read().split()
    print(longest_feast(a, b))


main()
