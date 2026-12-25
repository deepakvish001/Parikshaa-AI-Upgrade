import sys


def main():
    data = sys.stdin.read().split()
    row = []
    at = 1
    for _ in range(int(data[0])):
        command = data[at]
        at += 1
        if command == "A":
            row.append(int(data[at]))
            at += 1
        elif command == "F":
            row = [row[i] for i in range(len(row) - 1, -1, -1)]
        else:
            print(row.pop(0) if row else -1)


main()
