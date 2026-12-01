import sys

# Three parallel stacks, one entry per box (index 0 is the bottom box):
#   wts[i]   = the weight of box i
#   mins[i] = the lightest weight among boxes 0..i
#   cnts[i] = how many of boxes 0..i have that lightest weight
wts = []
mins = []
cnts = []


def add_box(w):
    if not wts or w < mins[-1]:
        mn, cnt = w, 1
    elif w == mins[-1]:
        mn, cnt = w, cnts[-1] + 1
    else:
        mn, cnt = mins[-1], cnts[-1]
    wts.append(w)
    mins.append(mn)
    cnts.append(cnt)  # viz: add


def sell_box():
    if not wts:
        return -1  # viz: empty
    mins.pop()
    cnts.pop()
    w = wts.pop()  # viz: sell
    return w


def lightest():
    if not wts:
        return None  # viz: empty
    mn, cnt = mins[-1], cnts[-1]  # viz: light
    return (mn, cnt)


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    i = 1
    for _ in range(q):
        cmd = data[i]
        i += 1
        if cmd == b"add":
            add_box(int(data[i]))
            i += 1
        elif cmd == b"sell":
            w = sell_box()
            out.append("EMPTY" if w == -1 else str(w))
        else:
            r = lightest()
            out.append("EMPTY" if r is None else f"{r[0]} {r[1]}")
    sys.stdout.write("\n".join(out) + "\n")


main()
