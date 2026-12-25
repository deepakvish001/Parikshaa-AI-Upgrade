import sys


def line_at(first, n):
    if n == 1:
        return first
    out = []
    i = 0
    while i < len(line_at(first, n - 1)):
        j = i
        while j < len(line_at(first, n - 1)) and line_at(first, n - 1)[j] == line_at(first, n - 1)[i]:
            j += 1
        out.append(str(j - i) + line_at(first, n - 1)[i])
        i = j
    return "".join(out)


def main():
    data = sys.stdin.read().split()
    print(line_at(data[1], int(data[0])))


main()
