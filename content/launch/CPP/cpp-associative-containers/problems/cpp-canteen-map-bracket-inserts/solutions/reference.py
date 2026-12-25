import sys


def main():
    data = sys.stdin.read().split()
    book = {}
    out = []
    i = 1
    for _ in range(int(data[0])):
        cmd, name = data[i], data[i + 1]
        i += 2
        if cmd == "buy":
            book[name] = book.get(name, 0) + int(data[i])
            i += 1
        elif cmd == "use":
            if book.get(name, 0) > 0:
                book[name] -= 1
                out.append("yes")
            else:
                out.append("no")
        else:
            out.append(str(book.get(name, -1)))
    out.append(str(len(book)))
    out.extend(f"{n} {book[n]}" for n in sorted(book))
    print("\n".join(out))


main()
