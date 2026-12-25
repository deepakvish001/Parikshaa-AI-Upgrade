import sys
d = list(map(int, sys.stdin.read().split()))
shelf = []
pos = 1

def state():
    print("open", len(shelf), "cover", sum(v or 0 for _, v in shelf))

def leave(item):
    ident, value = item
    if value is not None:
        print("release", ident, value)
    print("close", ident)

for _ in range(d[0]):
    kind = d[pos]
    if kind == 1:
        shelf.append((d[pos + 1], None))
        pos += 2
    elif kind == 2:
        shelf.append((d[pos + 1], d[pos + 2]))
        pos += 3
    else:
        k = d[pos + 1]
        pos += 2
        if 1 <= k <= len(shelf):
            leave(shelf.pop(k - 1))
        else:
            print("no parcel")
    state()
while shelf:
    leave(shelf.pop(0))
state()
