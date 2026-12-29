def page(rows, size, cursor):
    # TODO: the ids of this page, and the cursor for the next one
    return [], None


# ---- The program around your function. ----
def main():
    q = int(input())
    size = int(input())
    table, cursors = {}, {}
    for _ in range(q - 1):
        word, *rest = input().split()
        if word == "add":
            table[int(rest[0])] = int(rest[1])
        elif word == "del":
            del table[int(rest[0])]
        elif word == "first" or cursors.get(rest[0]) is not None:
            reader = rest[0]
            cursor = None if word == "first" else cursors[reader]
            ids, after = page(list(table.items()), size, cursor)
            if after is not None and (not isinstance(after, str) or len(after) > 40):
                print("bad cursor")
                after = None
            cursors[reader] = after
            print(reader, " ".join(map(str, ids)) or "-", "end" if after is None else "more")


main()
