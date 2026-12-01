import sys

# One shelf: an array a of cap slots shared by two stacks.
# Aman's books (side 0) fill a[0], a[1], ... from the left; his top book is a[sa - 1].
# Bilal's books (side 1) fill a[cap-1], a[cap-2], ... from the right; his top book is a[cap - sb].
a = []
cap = 0
sa = 0
sb = 0


def put_book(side, x):
    global sa, sb
    if sa + sb == cap:
        return False  # viz: full
    if side == 0:
        a[sa] = x
        sa += 1  # viz: puta
    else:
        a[cap - 1 - sb] = x
        sb += 1  # viz: putb
    return True


def take_book(side):
    global sa, sb
    if (sa if side == 0 else sb) == 0:
        return -1  # viz: empty
    if side == 0:
        sa -= 1
        x = a[sa]  # viz: takea
    else:
        sb -= 1
        x = a[cap - 1 - sb]  # viz: takeb
    return x


def main():
    global a, cap
    data = sys.stdin.buffer.read().split()
    cap, q = int(data[0]), int(data[1])
    a = [0] * cap
    out = []
    i = 2
    for _ in range(q):
        cmd, side = data[i], 0 if data[i + 1] == b"A" else 1
        i += 2
        if cmd == b"put":
            out.append("OK" if put_book(side, int(data[i])) else "FULL")
            i += 1
        else:
            x = take_book(side)
            out.append("EMPTY" if x == -1 else str(x))
    sys.stdout.write("\n".join(out) + "\n")


main()
