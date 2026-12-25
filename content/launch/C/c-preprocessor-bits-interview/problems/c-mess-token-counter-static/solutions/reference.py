import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    given = []
    today = []
    for line in lines[1:q + 1]:
        parts = line.split()
        if parts[0] == "2":
            print(sum(today))
            today = []
            continue
        p = int(parts[1])
        if p < 1:
            print(-1)
        else:
            given.append(p)
            today.append(p)
            print(100 + len(given))


main()
