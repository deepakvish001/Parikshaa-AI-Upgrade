import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    out = {}
    answer = []
    for i in range(q):
        sign, x = data[1 + 2 * i], int(data[2 + 2 * i])
        out[x] = out.get(x, 0) + (1 if sign == "+" else -1)
        best = 0
        most = 0
        for book in out:
            copies = out[book]
            if copies > most or (copies == most and copies > 0 and book < best):
                best, most = book, copies
        answer.append(best)
    print(*answer)


main()
