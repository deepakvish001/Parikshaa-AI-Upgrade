import sys


def line_at(first, n):
    # first is line 1. Return line n as a string.
    line = first
    for _ in range(n - 1):
        parts = []
        i = 0
        while i < len(line):
            j = i
            while j < len(line) and j - i < 3 and line[j] == line[i]:
                j += 1
            parts.append(str(j - i) + line[i])  # viz: block
            i = j
        line = "".join(parts)
    return line


def main():
    data = sys.stdin.read().split()
    print(line_at(data[1], int(data[0])))


main()
