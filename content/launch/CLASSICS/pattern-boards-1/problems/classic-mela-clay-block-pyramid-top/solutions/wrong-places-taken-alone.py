import sys


def main():
    data = sys.stdin.read().split()
    above = {}
    for rule in data[2:]:
        above.setdefault(rule[:2], set()).add(rule[2])
    row = [{c} for c in data[0]]
    while len(row) > 1:
        row = [{z for x in row[i] for y in row[i + 1] for z in above.get(x + y, ())} for i in range(len(row) - 1)]
    print("YES" if row[0] else "NO")


main()
