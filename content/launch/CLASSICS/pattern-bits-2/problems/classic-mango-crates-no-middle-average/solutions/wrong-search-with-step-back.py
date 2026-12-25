import sys


def fair_row(n):
    row, where = [], {}
    tried = [0]
    while len(row) < n:
        value = tried[-1] + 1
        while value <= n:
            if value not in where:
                good = True
                for left in row:
                    right = 2 * value - left
                    if 1 <= right <= n and right not in where:
                        good = False
                        break
                if good:
                    break
            value += 1
        if value <= n:
            tried[-1] = value
            where[value] = len(row)
            row.append(value)
            tried.append(0)
        else:
            tried.pop()
            del where[row.pop()]
    return row


def main():
    data = sys.stdin.read().split()
    for word in data[1:]:
        print(*fair_row(int(word)))


main()
