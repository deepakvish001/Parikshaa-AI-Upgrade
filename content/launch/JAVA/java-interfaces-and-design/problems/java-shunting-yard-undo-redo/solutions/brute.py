import sys

d = iter(map(int, sys.stdin.read().split()))
q = next(d)


def build(ops):
    t = []
    for kind, x in ops:
        if kind == 1:
            t.append(x)
        elif kind == 2:
            t.pop()
        else:
            t.append(t.pop(0))
    return t


done, back = [], []
for _ in range(q):
    op = next(d)
    x = next(d) if op == 1 else 0
    ok = True
    if op <= 3:
        if op != 1 and not build(done):
            ok = False
        else:
            done.append((op, x))
            back = []
    elif op == 4:
        if done:
            back.append(done.pop())
        else:
            ok = False
    else:
        if back:
            done.append(back.pop())
        else:
            ok = False
    if op >= 4:
        t = build(done)
        print("yes" if ok else "no", len(t), *([t[0], t[-1]] if t else []))
    elif not ok:
        print("no")
t = build(done)
print(len(t), *([t[0], t[-1]] if t else []))
