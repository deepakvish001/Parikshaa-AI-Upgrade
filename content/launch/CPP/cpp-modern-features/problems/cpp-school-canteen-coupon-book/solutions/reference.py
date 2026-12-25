import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    pos = 1
    book = {}

    def spend(name, k):
        have = book.get(name, 0)
        if have < k:
            return -1
        if have == k:
            del book[name]
        else:
            book[name] = have - k
        return have - k

    for _ in range(q):
        op = data[pos]
        if op == "give":
            name, k = data[pos + 1], int(data[pos + 2])
            book[name] = book.get(name, 0) + k
            print(book[name], len(book))
            pos += 3
        elif op == "spend":
            left = spend(data[pos + 1], int(data[pos + 2]))
            print(left, len(book))
            pos += 3
        elif op == "held":
            print(book.get(data[pos + 1], 0), len(book))
            pos += 2
        else:
            a, b, k = data[pos + 1], data[pos + 2], int(data[pos + 3])
            ok = spend(a, k) >= 0
            if ok:
                book[b] = book.get(b, 0) + k
            print("yes" if ok else "no", len(book))
            pos += 4


main()
