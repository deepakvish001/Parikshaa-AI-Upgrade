import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                     # viz: read
    low = 0
    out = sys.stdout
    for i in range(1, n + 1):
        x = int(data[i])                 # viz: get
        if i == 1 or x < low:            # invariant: low is the smallest of the first i values
            low = x
        out.write(str(low) + "\n")       # viz: show


main()
