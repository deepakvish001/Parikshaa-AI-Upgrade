import sys


def main():
    data = iter(sys.stdin.read().split())
    q = int(next(data))
    books = {"1": {}, "2": {}}
    out = []
    for _ in range(q):
        book = books[next(data)]
        cmd = next(data)
        slot = next(data)
        if cmd == "book":
            name = next(data)
            if slot not in book:
                book[slot] = name
            result = book[slot]
        elif cmd == "who":
            result = book[slot] if slot in book else "free"
        else:
            result = "true" if book.pop(slot, None) is not None else "false"
        out.append(f"{result} {len(book)}")
    print("\n".join(out))


main()
