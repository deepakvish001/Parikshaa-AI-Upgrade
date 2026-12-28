import sys


def sheds_for_orders(time, memory, belt, limit, most, orders):
    L = len(time)
    lines = set()
    for mask in range(1 << (L - 1)):
        if bin(mask).count("1") + 1 > most:
            continue
        slowest = load = space = 0
        sheds = 1
        fits = True
        for i in range(L):
            load += time[i]
            space += memory[i]
            if space > limit:
                fits = False
                break
            if mask >> i & 1:
                slowest = max(slowest, load + belt[i])
                load, space = belt[i], 0
                sheds += 1
        if fits:
            lines.add((sheds, max(slowest, load)))
    out = []
    for m in orders:
        if lines:
            finish, sheds = min(((m + k - 1) * beat, k) for k, beat in lines)
            out.append((sheds, finish))
        else:
            out.append((0, -1))
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        L, limit, most, q = data[at:at + 4]
        at += 4
        parts = []
        for size in (L, L, L, q):
            parts.append(data[at:at + size])
            at += size
        for sheds, finish in sheds_for_orders(parts[0], parts[1], parts[2], limit, most, parts[3]):
            print(sheds, finish)


main()
