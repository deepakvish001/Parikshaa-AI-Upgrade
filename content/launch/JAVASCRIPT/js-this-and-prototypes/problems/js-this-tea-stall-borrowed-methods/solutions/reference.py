import sys


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    books = [["head", 0, 0]] + [[name, 0, 0] for name in data[1:n + 1]]
    for line in data[n + 1:n + 1 + q]:
        p = line.split()
        if p[0] == "4":
            length = int(p[1])
            text = "+".join(p[3:3 + length])
            print("chai", text if text else "plain")
            continue
        book = books[int(p[1])]
        if p[0] == "1":
            book[1] += int(p[2])
            book[2] += int(p[2]) * int(p[3])
            print(book[2])
        elif p[0] == "2":
            book[2] -= int(p[2])
            print(book[2])
        else:
            print(*book)


main()
