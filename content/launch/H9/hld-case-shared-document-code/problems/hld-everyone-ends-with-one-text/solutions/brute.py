import sys


def do(letters, change):
    letters = list(letters)
    if change[1] == "ins":
        letters[change[2]:change[2]] = list(change[3])
    elif change[1] == "del":
        del letters[change[2]]
    return letters


def shift(a, b):
    """Do b on numbered letters, then look for the letter or the gap that a means."""
    if a[1] == "none":
        return a
    row = do(range(max(a[2], b[2]) + 2), (b[0], b[1], b[2], ["new"] * len(b[3])))
    if a[1] == "del":
        return (a[0], "del", row.index(a[2]), "") if a[2] in row else (a[0], "none", 0, "")
    new_is_left = b[2] < a[2] or (b[2] == a[2] and b[0] < a[0])
    left = [x for x in row if (new_is_left if x == "new" else x < a[2])]
    return (a[0], "ins", len(left), a[3])


q = int(sys.stdin.readline())
count, start = sys.stdin.readline().split()
start = "" if start == "-" else start
placed = []
phones = [{"base": list(start), "wait": [], "seen": 0, "sent": False} for _ in range(int(count))]


def screen(p):
    text = p["base"]
    for change in p["wait"]:
        text = do(text, change)
    return "".join(text)


def server():
    text = list(start)
    for change in placed:
        text = do(text, change)
    return "".join(text)


def up(p):
    if p["sent"] or not p["wait"]:
        return False
    change = p["wait"][0]
    for other in placed[p["seen"]:]:
        change = shift(change, other)
    placed.append(change)
    p["sent"] = True
    return True


def down(p, number, k):
    for change in placed[p["seen"]:p["seen"] + k]:
        p["seen"] += 1
        p["base"] = do(p["base"], change)
        if change[0] == number:
            p["wait"].pop(0)
            p["sent"] = False
            continue
        fresh = []
        for mine in p["wait"]:
            fresh.append(shift(mine, change))
            change = shift(change, mine)
        p["wait"] = fresh


for _ in range(q - 1):
    w = sys.stdin.readline().split()
    number = int(w[1])
    p = phones[number - 1]
    if w[0] == "ins":
        p["wait"].append((number, "ins", int(w[2]) % (len(screen(p)) + 1), w[3]))
    elif w[0] == "del":
        if screen(p):
            p["wait"].append((number, "del", int(w[2]) % len(screen(p)), ""))
    elif w[0] == "up":
        print(f"[{server()}]" if up(p) else f"phone {number} sends nothing")
    else:
        down(p, number, int(w[2]))
        print(f"[{screen(p)}]")
while any(p["wait"] for p in phones):
    for i, p in enumerate(phones):
        up(p)
        down(p, i + 1, len(placed))
for i, p in enumerate(phones):
    down(p, i + 1, len(placed))
print("final")
for text in [server()] + [screen(p) for p in phones]:
    print(f"[{text}]")
