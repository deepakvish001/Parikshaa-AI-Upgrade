import sys


def fewest_strikes(a, b):
    row = [0] * (len(b) + 1)
    for c in a:
        new = [0]
        for j, d in enumerate(b):
            if c == d:
                new.append(row[j] + 1)
            else:
                new.append(row[j + 1] if row[j + 1] > new[j] else new[j])
        row = new  # viz: paper
    return len(a) + len(b) - 2 * row[-1]


def main():
    a, b = sys.stdin.read().split()
    print(fewest_strikes(a, b))


main()
