import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    parts = []
    for i in range(1, n + 1):
        if i % 3 == 0:
            continue                         # viz: skip
        parts.append(str(i))                 # viz: keep
    print(" ".join(parts))                   # viz: print


main()
