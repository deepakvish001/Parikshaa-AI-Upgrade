import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    h, w, q = data[0], data[1], data[2]
    answer = []
    for d in range(q):
        r1, c1, r2, c2 = data[3 + 4 * d: 7 + 4 * d]
        row = [0] * (w + 1)
        for r in range(1, h + 1):
            for c in range(1, w + 1):
                if (r, c) == (r1, c1) or (r, c) == (r2, c2):
                    row[c] = 0
                elif (r, c) == (1, 1):
                    row[c] = 1
                else:
                    row[c] = (row[c] + row[c - 1]) % 1000000007
        answer.append(row[w])
    print(*answer)


main()
