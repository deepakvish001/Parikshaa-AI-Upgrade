calls, kept, broken = {}, {}, set()


def get(key):
    if key not in kept:
        calls[key] = calls.get(key, 0) + 1
        if key in broken:
            broken.discard(key)
            return "failed"
        kept[key] = f"{key}#{calls[key]}"
    return kept[key]


for _ in range(int(input())):
    op, *a = input().split()
    if op == "get":
        print(get(a[0]))
    elif op == "forget":
        print("yes" if kept.pop(a[0], None) else "no")
    elif op == "size":
        print(len(kept))
    elif op == "fail":
        kept.pop(a[0], None)
        broken.add(a[0])
    elif op == "crowd":
        print(1, get(a[0]))
    else:
        kept.pop(a[0], None)
        kept.pop(a[1], None)
        print("together", get(a[0]), get(a[1]))
