import sys


def main():
    data = sys.stdin.read().split()
    first, step, last, q = map(int, data[:4])
    at = 4
    slots = {}
    out = []

    def pull(pos, k):
        got = []
        while k > 0 and pos <= last:
            got.append(pos)
            pos += step
            k -= 1
        return got, pos

    for _ in range(q):
        cmd = data[at]
        at += 1
        if cmd == "take":
            got, _p = pull(first, int(data[at]))
            at += 1
            out.append(" ".join(map(str, got)) or "none")
            continue
        s = data[at]
        at += 1
        if cmd == "make":
            slots[s] = first
        elif cmd == "next":
            got, slots[s] = pull(slots[s], 1)
            out.append(f"{got[0]} false" if got else "- true")
        else:
            got, slots[s] = pull(slots[s], int(data[at]))
            at += 1
            out.append(" ".join(map(str, got)) or "none")
    print("\n".join(out))


main()
