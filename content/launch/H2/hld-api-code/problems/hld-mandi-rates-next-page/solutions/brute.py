def before(a, b):
    """Does row a stand above row b?"""
    if a[1] != b[1]:
        return a[1] > b[1]
    return a[0] < b[0]


def following(table, place):
    """The first row below a place, found by looking at every row."""
    best = None
    for row in table:
        if (place is None or before(place, row)) and (best is None or before(row, best)):
            best = row
    return best


q = int(input())
size = int(input())
table, places = [], {}
for _ in range(q - 1):
    word, *rest = input().split()
    if word == "add":
        table.append((int(rest[0]), int(rest[1])))
    elif word == "del":
        table = [row for row in table if row[0] != int(rest[0])]
    else:
        reader = rest[0]
        if word == "first":
            places[reader] = None
        elif reader not in places:
            continue
        shown = []
        while len(shown) < size:
            row = following(table, places[reader])
            if row is None:
                break
            shown.append(str(row[0]))
            places[reader] = row
        more = following(table, places[reader]) is not None
        if not more:
            del places[reader]
        print(reader, " ".join(shown) or "-", "more" if more else "end")
