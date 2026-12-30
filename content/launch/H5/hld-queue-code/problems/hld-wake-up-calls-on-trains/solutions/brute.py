q = int(input())
booked = []
for _ in range(q):
    w = input().split()
    now = int(w[1])
    if w[0] in ("book", "cancel"):
        others = [b for b in booked if b[0] != w[2]]
        if w[0] == "cancel":
            print("no booking" if len(others) == len(booked) else "cancelled")
        else:
            others.append((w[2], int(w[3])))
        booked = others
    elif w[0] == "due":
        ready = sorted([b for b in booked if b[1] <= now], key=lambda b: b[1])[:int(w[2])]
        booked = [b for b in booked if b not in ready]
        print("call", " ".join(seat for seat, _ in ready) or "-")
    else:
        print("sleep", max(0, min(at for _, at in booked) - now) if booked else "-")
