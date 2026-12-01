import sys

out = []


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    # book maps a name to its latest number. Saving the same name again replaces the value.
    book = {}
    for i in range(n):
        name, num = data[2 + 2 * i], data[3 + 2 * i]
        book[name] = num                                          # viz: save
    for j in range(q):
        name = data[2 + 2 * n + j]
        # get() only reads: a missing name gives None and is NOT added to the dict.
        num = book.get(name)
        if num is None:
            out.append("NOT FOUND")                               # viz: missing
        else:
            out.append(num)                                       # viz: found
    sys.stdout.write("\n".join(out) + "\n")


main()
