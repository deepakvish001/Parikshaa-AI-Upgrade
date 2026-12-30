def total(book, name):
    return sum(m[3] * ((m[2] == name) - (m[1] == name)) for m in book)


book, plan = [], ""
for _ in range(int(input())):
    w = input().split()
    if w[0] == "crash":
        plan = w[1]
    elif w[0] == "balance":
        print(w[1], total(book, w[1]))
    else:
        move = [w[1], w[2], w[3], int(w[4])]
        if move in book:
            print("ok")
        elif w[2] != "bank" and total(book, w[2]) < move[3]:
            print("short")
        else:
            if plan != "before":
                book.append(move)
            print("crash" if plan else "ok")
        plan = ""
print("entries", 2 * len(book), "sum 0")
