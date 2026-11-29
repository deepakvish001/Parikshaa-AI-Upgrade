import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])          # viz: read
    line = ""
    if a <= b:
        for f in range(a, b + 1):              # going up: a, a + 1, ..., b
            if f != a:
                line = line + " "
            line = line + str(f)
    else:
        for f in range(a, b - 1, -1):          # going down: a, a - 1, ..., b
            if f != a:
                line = line + " "
            line = line + str(f)               # viz: down
    print(line)                                # viz: print


main()
