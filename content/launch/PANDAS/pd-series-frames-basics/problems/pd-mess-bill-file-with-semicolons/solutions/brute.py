import sys


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        k = int(lines[at])
        rows = [line.split(";") for line in lines[at + 2:at + 2 + k]]
        at += 2 + k
        print(len(rows), sum(int(r[2]) for r in rows))
        print(" ".join(r[0] for r in rows))


main()
