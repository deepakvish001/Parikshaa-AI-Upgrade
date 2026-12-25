import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    panel = data[2:2 + n]
    groups = {}
    for i, row in enumerate(panel):
        if "1" in row:
            groups.setdefault(row, []).append(i)
    print(len(groups))
    for row, members in groups.items():
        chosen = set(members)
        print("".join("1" if i in chosen else "0" for i in range(n)), row)


main()
