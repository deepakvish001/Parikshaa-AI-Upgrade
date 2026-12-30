q = int(input())
budget = int(input())
shelf = []
for step in range(q - 1):
    w = input().split()
    if w[0] == "used":
        print(sum(row[2] for row in shelf))
    elif w[0] == "get":
        hits = [row for row in shelf if row[1] == w[1]]
        for row in hits:
            row[0] = step
        print(hits[0][3] if hits else "miss")
    else:
        size = int(w[2])
        shelf = [row for row in shelf if row[1] != w[1]]
        gone = []
        if size <= budget:
            while sum(row[2] for row in shelf) > budget - size:
                oldest = min(shelf)
                shelf.remove(oldest)
                gone.append(oldest[1])
            shelf.append([step, w[1], size, w[3]])
        print("evicted", *(gone or ["nobody"]))
