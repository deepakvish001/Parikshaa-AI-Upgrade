import sys


def main():
    rows = sys.stdin.read().split("\n")
    line = []
    for row in rows[1:int(rows[0]) + 1]:
        part = row.split()
        if part[0] == "J":
            line = line + [part[1]]
        elif part[0] == "C":
            k = int(part[1]) - 1
            line = line[:k] + [part[2]] + line[k:]
        elif line:
            print(line[0])
            line = line[1:]
        else:
            print("-")
    print(" ".join(line) if line else "empty")


main()
