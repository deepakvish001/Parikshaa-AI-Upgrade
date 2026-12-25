import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    made = [None]
    for i in range(q):
        t, v, p = data[2 + 3 * i:5 + 3 * i]
        chain = []
        at = v
        while at:
            chain.append(made[at])
            at = made[at][0]
        full = set()
        for _, kind, box in reversed(chain):
            if kind == 1:
                if box > 0:
                    full.add(box)
            else:
                full.discard(box)
        if t == 1:
            box = p
            while box <= n and box in full:
                box += 1
            if box > n:
                box = -1
            print(box)
        else:
            box = p
        made.append((v, t, box))


main()
