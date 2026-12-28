import sys


def turn_over(book):
    m, k = len(book), len(book[0])
    turned = [[0] * m for _ in range(k)]
    for i in range(m):
        for j in range(k):
            turned[j][i] = book[i][j]
    same = m == k
    if same:
        for i in range(m):
            for j in range(k):
                if turned[i][j] != book[i][j]:
                    same = False
    return turned, same


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        at += 2
        book = []
        for _ in range(m):
            book.append([int(x) for x in data[at:at + k]])
            at += k
        turned, same = turn_over(book)
        print("same" if same else "different")
        for row in turned:
            print(" ".join(map(str, row)))


main()
