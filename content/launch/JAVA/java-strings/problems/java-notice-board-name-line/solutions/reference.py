import sys


def main():
    data = sys.stdin.read().split("\n")
    k = int(data[0])
    names = []
    for i in range(1, k + 1):
        row = data[i] if i < len(data) else ""
        row = row.strip(" ")
        if row:
            names.append(row)
    print(" | ".join(names) if names else "(nobody)")


main()
