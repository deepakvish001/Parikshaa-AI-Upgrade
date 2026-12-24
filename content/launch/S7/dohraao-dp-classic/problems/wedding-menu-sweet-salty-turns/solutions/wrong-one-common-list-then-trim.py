import sys


def longest_feast(a, b):
    row = [""] * (len(b) + 1)
    for c in a:
        new = [""]
        for j, d in enumerate(b):
            new.append(row[j] + c if c == d else max(row[j + 1], new[j], key=len))
        row = new
    kept = []
    for c in row[-1]:
        if not kept or kept[-1].isupper() != c.isupper():
            kept.append(c)
    return len(kept)


def main():
    a, b = sys.stdin.read().split()
    print(longest_feast(a, b))


main()
