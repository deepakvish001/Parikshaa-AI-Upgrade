now, version = {"rate": 5}, 1
held = (dict(now), 1)
for _ in range(int(input())):
    op, *a = input().split()
    if op == "set":
        now[a[0]] = int(a[1])
        version += 1
        print(version)
    elif op in ("get", "spoil"):
        print(now.get(a[0], -1))
    elif op == "hold":
        held = (dict(now), version)
    elif op == "held":
        print(held[1], held[0].get(a[0], -1))
    elif op == "race":
        now[a[0]] = now.get(a[0], 0) + int(a[1])
        version += int(a[1])
        print(now[a[0]], version)
    else:
        old = now.get(a[0], -1)
        now[a[0]] = int(a[1])
        version += 1
        print("free", old, a[1])
