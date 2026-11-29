import sys


def main():
    data = sys.stdin.read().split()
    a, d, c = int(data[0]), int(data[1]), int(data[2])   # viz: read
    term = a                                              # viz: start
    parts = []
    for i in range(1, c + 1):
        parts.append(str(term))                           # viz: keep
        term += d
    print(" ".join(parts))                                # viz: print


main()
