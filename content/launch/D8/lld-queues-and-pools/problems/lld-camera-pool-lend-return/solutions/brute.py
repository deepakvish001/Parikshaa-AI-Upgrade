import sys


rows = sys.stdin.read().split("\n")
ready = rows[1].split()
pairs, line = [], []
for row in rows[2:2 + int(rows[0])]:
    kind, *a = row.split()
    said = []
    if kind == "free":
        print(" ".join(ready) or "-")
        continue
    if kind == "back":
        said.append("yes" if (a[0], a[1]) in pairs else "no")
        if said[0] == "yes":
            pairs.remove((a[0], a[1]))
            ready.append(a[1])
    else:
        line.append((a[0], a[1] if kind == "shoot" else ""))
    while line and ready:
        person, end = line.pop(0)
        camera = ready.pop(0)
        if end:
            said.append(f"{person}:{camera}:{end}")
            ready.append(camera)
        else:
            said.append(f"{person}:{camera}")
            pairs.append((person, camera))
    print(" ".join(said) or "-")
