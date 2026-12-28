import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, subjects = int(data[at]), int(data[at + 1])
        at += 2
        rows = [[] for _ in range(subjects)]
        for i in range(n):
            rows[i % subjects].append(data[at + i])
        at += n
        print(subjects, n // subjects)
        for row in rows:
            print(" ".join(row))


main()
