import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])           # viz: read
    start = a if a % 2 == 1 else a + 1          # viz: start
    parts = []
    for i in range(start, b + 1, 2):
        parts.append(str(i))                    # viz: add
    print(" ".join(parts))                      # viz: print


main()
