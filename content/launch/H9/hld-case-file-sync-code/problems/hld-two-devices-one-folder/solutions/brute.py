import sys

diary = []          # (laptop, name, blocks); the line number is the version
held = []


def look(name):
    for i in range(len(diary) - 1, -1, -1):
        if diary[i][1] == name:
            return i + 1, diary[i][0], diary[i][2]
    return 0, None, None


def write(laptop, name, blocks):
    diary.append((laptop, name, blocks))
    return len(diary)


def push(laptop, name, base, blocks):
    lacking = [b for i, b in enumerate(blocks or []) if b not in held and b not in blocks[:i]]
    if lacking:
        return "need", lacking
    version, author, now = look(name)
    if now == blocks:
        return "same", name, version
    conflict = base != version and author != laptop
    if conflict and blocks is None:
        return "kept", name, version
    if not conflict or now is None:
        return "saved", name, write(laptop, name, blocks)
    k = 1
    while True:
        other = "~".join([name, laptop, str(k)])
        version, _, there = look(other)
        if version == 0:
            return "copy", other, write(laptop, other, blocks)
        if there == blocks:
            return "copy", other, version
        k += 1


def changes(since):
    out = []
    for i, (_, name, blocks) in enumerate(diary, 1):
        if i > since and all(d[1] != name for d in diary[i:]):
            out.append((i, name, blocks))
    return out


laptops = {}
for _ in range(int(sys.stdin.readline())):
    w = sys.stdin.readline().split()
    files, unsent, last = laptops.setdefault(w[1], ({}, set(), [0]))
    if w[0] in ("edit", "del"):
        files[w[2]] = (files.get(w[2], (0, None))[0], w[3].split(",") if w[0] == "edit" else None)
        unsent.add(w[2])
        continue
    for name in sorted(unsent):
        answer, gave = push(w[1], name, *files[name]), 0
        if answer[0] == "need":
            gave = len(answer[1])
            held.extend(answer[1])
            answer = push(w[1], name, *files[name])
        print(w[1], *answer, "gave", gave)
    if w[0] == "cut":
        print(w[1], "lost")
        continue
    unsent.clear()
    for version, name, blocks in changes(last[0]):
        files[name] = (version, blocks)
        last[0] = version
    shown = [f"{n}:{files[n][0]}:{','.join(files[n][1])}" for n in sorted(files) if files[n][1] is not None]
    print(w[1], "has", *(shown or ["nothing"]))
