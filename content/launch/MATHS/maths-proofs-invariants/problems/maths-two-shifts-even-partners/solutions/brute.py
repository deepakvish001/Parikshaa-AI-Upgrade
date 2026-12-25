import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rows = data[1:]
    for mask in range(1 << n):
        side = [(mask >> i) & 1 for i in range(n)]
        if all(sum(rows[i][j] == "1" and side[i] == side[j] for j in range(n)) % 2 == 0 for i in range(n)):
            print("".join(map(str, side)))
            return


main()
