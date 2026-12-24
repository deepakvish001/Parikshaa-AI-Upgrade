import sys


def fewest_reprints(a, b, c):
    row = [0] * (len(b) + 1)
    for i in range(len(a) + 1):
        for j in range(len(b) + 1):
            if i + j == 0:
                continue
            page = c[i + j - 1]
            from_a = row[j] + (a[i - 1] != page) if i else 10**9
            from_b = row[j - 1] + (b[j - 1] != page) if j else 10**9
            row[j] = min(from_a, from_b)  # viz: page
    return row[-1]


def main():
    a, b, c = sys.stdin.read().split()
    print(fewest_reprints(a, b, c))


main()
