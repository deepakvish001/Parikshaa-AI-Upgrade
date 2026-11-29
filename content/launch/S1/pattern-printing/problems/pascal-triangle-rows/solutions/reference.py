import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                          # viz: read
    for r in range(n):
        v = 1
        row = "1"                             # viz: start
        for k in range(r):
            v = v * (r - k) // (k + 1)        # viz: next
            row += " " + str(v)
        print(row)                            # viz: row


main()
