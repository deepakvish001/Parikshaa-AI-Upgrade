for _ in range(int(input())):
    w = input().split()
    booked, refused = [], False
    for step in w[3:]:
        name, answer, _ = step.split(":")
        if answer == "no":
            refused = True
            break
        booked.append(name)
    way = ["do:" + name for name in booked]
    if refused:
        way += ["undo:" + name for name in booked[::-1]]
    print(w[1] if w[0] == "book" else "restart", " ".join(way) or "-")
