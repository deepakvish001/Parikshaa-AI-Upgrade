import sys


class FineBook:
    def __init__(self):
        pass


    def put(self, code, fine):
        return -1

    def get(self, code):
        return -1

    def remove(self, code):
        return -1


def main():
    data = iter(sys.stdin.read().split())
    book = FineBook()
    out = []
    for _ in range(int(next(data))):
        op, code = next(data), int(next(data))
        if op == "put":
            out.append(book.put(code, int(next(data))))
        elif op == "get":
            out.append(book.get(code))
        else:
            out.append(book.remove(code))
    print(*out, sep="\n")


main()
