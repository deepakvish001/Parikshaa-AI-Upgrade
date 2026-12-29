numbers = {}       # group: numbers given so far
posted = []        # (group, user, id, number)
boxes = {}         # (user, group): the copies [number, text, got, read]
alive = set()
for _ in range(int(input())):
    w = input().split()
    kind = w[0]
    if kind == "join":
        boxes.setdefault((w[2], w[1]), [])
    elif kind == "leave":
        boxes.pop((w[2], w[1]), None)
    elif kind == "offline":
        alive.discard(w[1])
    elif kind == "post":
        _, group, user, ident, text = w
        if (user, group) not in boxes:
            print("refused")
            continue
        old = [p[3] for p in posted if p[:3] == (group, user, ident)]
        if old:
            print(group, old[0])
            continue
        numbers[group] = numbers.get(group, 0) + 1
        posted.append((group, user, ident, numbers[group]))
        print(group, numbers[group])
        for (member, where), box in sorted(boxes.items()):
            if where == group and member != user:
                box.append([numbers[group], text, False, False])
                if member in alive:
                    print("  to", member, group, numbers[group], text)
    elif kind == "online":
        alive.add(w[1])
        for (member, group), box in sorted(boxes.items()):
            if member == w[1]:
                for number, text, got, _ in box:
                    if not got:
                        print("  to", member, group, number, text)
    elif kind in ("got", "read"):
        for copy in boxes.get((w[1], w[2]), []):
            if copy[0] <= int(w[3]):
                copy[2] = True
                if kind == "read":
                    copy[3] = True
    else:
        counts = [(g, sum(not c[3] for c in box)) for (u, g), box in sorted(boxes.items()) if u == w[1]]
        print(w[1], " ".join(f"{g}={n}" for g, n in counts if n) or "nothing")
