def page(rows, size, cursor):
    # The higher price first, then the smaller id: a key that grows down the list.
    order = sorted((-price, row_id) for row_id, price in rows)
    if cursor is not None:
        price, row_id = map(int, cursor.split(":"))
        if (-price, row_id) in order:
            order = order[order.index((-price, row_id)) + 1:]
    shown = order[:size]
    if len(order) <= size:
        return [row_id for _, row_id in shown], None
    price, row_id = -shown[-1][0], shown[-1][1]
    return [row_id for _, row_id in shown], f"{price}:{row_id}"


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
