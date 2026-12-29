import sys


rows = sys.stdin.read().split("\n")
s, room, q = map(int, rows[0].split())
stages = [(kind, int(k)) for kind, k in (row.split() for row in rows[1:s + 1])]


def through(x):
    for kind, k in stages:
        if kind == "add":
            x += k
        elif kind == "times":
            x *= k
        elif kind == "limit" and x > k:
            return "spoilt", f"!over{k}"
        elif kind == "crash" and x % k == 0:
            return "broken", f"broken crash{k}"
    return "good", str(x)


for row in rows[s + 1:s + 1 + q]:
    kind, *a = row.split()
    items = map(int, a) if kind == "run" else range(1, int(a[0]) + 1)
    ends = []
    for x in items:
        ends.append(through(x))
        if ends[-1][0] == "broken":
            break
    far = " far no" if kind == "stream" else ""
    if ends and ends[-1][0] == "broken":
        print(ends[-1][1] + far)
    elif kind == "run":
        print(" ".join(text for _, text in ends) or "-")
    else:
        good = sum(end == "good" for end, _ in ends)
        print(f"good {good} spoilt {len(ends) - good}{far}")
    print("left 0")
