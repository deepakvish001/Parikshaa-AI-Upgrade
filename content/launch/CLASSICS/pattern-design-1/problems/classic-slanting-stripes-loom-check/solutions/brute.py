import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    groups = {}
    for i in range(r):
        for j in range(c):
            groups.setdefault(i - j, set()).add(int(data[2 + i * c + j]))
    print("YES" if all(len(s) == 1 for s in groups.values()) else "NO")


main()
