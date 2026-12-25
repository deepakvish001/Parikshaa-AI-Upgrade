import sys


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    rows = [(int(data[i]), data[i + 1], int(data[i + 2]), data[i + 3]) for i in range(3, 3 + 4 * (m + q), 4)]
    notes = set()
    for a, x, b, y in rows[:m]:
        notes.add((a, x, b, y))
        notes.add((b, y, a, x))
    other = {"I": "O", "O": "I"}
    out = []
    for a, x, b, y in rows[m:]:
        bad = a == b and x != y
        bad = bad or (a, other[x], b, other[y]) in notes or (a, other[x], a, other[x]) in notes or (b, other[y], b, other[y]) in notes
        out.append("N" if bad else "Y")
    print("".join(out))


main()
