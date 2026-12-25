import sys


def common(a, b):
    row = [0] * (len(b) + 1)
    for x in a:
        new = [0] * (len(b) + 1)
        for j in range(1, len(b) + 1):
            if x == b[j - 1]:
                new[j] = row[j - 1] + 1
            else:
                new[j] = max(row[j], new[j - 1])
        row = new
    return row[len(b)]


def main():
    data = sys.stdin.read().split()
    s, names = data[0], data[2:]
    good = [(-len(w), w) for w in names if common(s, w) == len(w)]
    print(min(good)[1] if good else "-")


main()
