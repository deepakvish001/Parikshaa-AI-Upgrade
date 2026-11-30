import sys


def main():
    n = int(sys.stdin.read().split()[0])      # viz: read-n
    k = 1                                     # viz: start
    for i in range(1, n + 1):
        row = ""
        for j in range(1, i + 1):
            if j > 1:
                row += " "
            row += str(k)
            k += 1
        print(row)                            # viz: row


main()
