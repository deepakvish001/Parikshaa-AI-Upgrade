q = int(input())
step, per, low, high, rest = [int(x) for x in input().split()]
slots = [None] * low      # a worker each: None when idle, else its photo
photos = []               # [arrival, name, urgency, waits], in the order added
handed = []
quiet_until = 0
for _ in range(q - 1):
    w = input().split()
    now = int(w[1])
    if w[0] == "add":
        photos.append([now, w[2], int(w[3]), True])
    elif w[0] == "tick":
        line = [p for p in photos if p[3]]
        want = low
        while want < high and want * per < len(line):
            want += 1
        if len(slots) < want:
            quiet_until = now + rest
            while len(slots) < want:
                slots.append(None)
        line.sort(key=lambda p: p[2] + (now - p[0]) // step, reverse=True)    # stable: the older one stays ahead
        names = []
        for i in range(len(slots)):
            if slots[i] is None and line:
                slots[i] = line.pop(0)
                slots[i][3] = False
                names.append(slots[i][1])
                handed.append(slots[i])
        while now >= quiet_until and len(slots) > want and None in slots:
            slots.remove(None)
        print(len(slots), " ".join(names) or "-")
    elif int(w[2]) <= len(handed):
        photo = handed.pop(int(w[2]) - 1)
        i = [s is photo for s in slots].index(True)
        if w[0] == "done":
            slots[i] = None
            photos.remove(photo)
        else:
            del slots[i]
            photo[3] = True
