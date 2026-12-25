import sys


def main():
    it = iter(sys.stdin.read().split())
    principal, rate, pin, b, q = (int(next(it)) for _ in range(5))
    scheme = {"principal": principal, "rate": rate, "_pin": pin, "interest": None, "deposit": None}
    books = [None] + [{} for _ in range(b)]

    def read(w, name):
        if w and name in books[w]:
            return books[w][name]
        if name.startswith("_") or name == "deposit":
            return "-"
        if name == "interest":
            return read(w, "principal") * read(w, "rate") // 100
        return scheme.get(name, "-")

    def write(w, name, value):
        if w and name in books[w]:
            books[w][name] = value
            return "ok"
        if name.startswith("_") or name == "interest":
            return "no"
        if name == "deposit":
            write(w, "principal", read(w, "principal") + value)
        elif w:
            books[w][name] = value
        else:
            scheme[name] = value
        return "ok"

    out = []
    for _ in range(q):
        op, w = next(it), int(next(it))
        if op == "keys":
            keys = list(books[w]) if w else [k for k in scheme if k[0] != "_"]
            out.append(" ".join(keys) or "-")
            continue
        name = next(it)
        if op == "read":
            out.append(str(read(w, name)))
        elif op == "write":
            out.append(write(w, name, int(next(it))))
        elif op == "has":
            found = (w and name in books[w]) or (name[0] != "_" and name in scheme)
            out.append("yes" if found else "no")
        elif w:
            books[w].pop(name, None)
            out.append("ok")
        elif name[0] == "_":
            out.append("no")
        else:
            scheme.pop(name, None)
            out.append("ok")
    print("\n".join(out))


main()
