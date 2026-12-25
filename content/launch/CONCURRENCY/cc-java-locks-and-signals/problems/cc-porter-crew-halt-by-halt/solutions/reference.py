import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, h = data[0], data[1]
    for r in range(h):
        row = data[2 + r * p:2 + (r + 1) * p]
        print(f"halt {r + 1}: total {sum(row)}, busiest porter {row.index(max(row)) + 1}")


main()
