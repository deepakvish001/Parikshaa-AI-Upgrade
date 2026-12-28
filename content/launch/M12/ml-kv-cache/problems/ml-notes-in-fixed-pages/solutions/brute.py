import sys


def run_pool(P, B, kind, who, arg):
    chats = {}

    def blocks_in_use():
        found = {}
        for blocks in chats.values():
            for block in blocks:
                found[id(block)] = block
        return list(found.values())

    def pages(n):
        made = []
        while n > 0:
            made.append([min(n, B)])
            n -= B
        return made

    used, waste, refused = [], [], 0
    for what, a, x in zip(kind, who, arg):
        free = P - len(blocks_in_use())
        ok = False
        if what == 0:
            if a not in chats and len(pages(x)) <= free:
                chats[a] = pages(x)
                ok = True
        elif what == 1:
            if a in chats and x not in chats:
                chats[x] = list(chats[a])
                ok = True
        elif what == 2:
            if a in chats:
                mine = list(chats[a])
                last = mine[-1]
                room = B - last[0]
                others = any(block is last for c in chats if c != a for block in chats[c])
                more = pages(x - room)
                copy = 1 if room > 0 and others else 0
                if copy + len(more) <= free:
                    if copy:
                        mine[-1] = [last[0]]
                    mine[-1][0] += min(room, x)
                    chats[a] = mine + more
                    ok = True
        elif a in chats:
            del chats[a]
            ok = True
        if not ok:
            refused += 1
        now = blocks_in_use()
        used.append(len(now))
        waste.append(sum(B - block[0] for block in now))
    return used, waste, refused


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        P, B, e = data[at:at + 3]
        at += 3
        rows = data[at:at + 3 * e]
        at += 3 * e
        used, waste, refused = run_pool(P, B, rows[0::3], rows[1::3], rows[2::3])
        print(" ".join(map(str, used)))
        print(" ".join(map(str, waste)))
        print(refused)


main()
