import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = data[1]
    total = 0
    for start in range(n):
        last = ""
        lines = 0
        for end in range(start, n):
            c = s[end]
            if c != ".":
                if c != last:
                    lines += 1
                last = c
            total += lines
    print(total)


main()
