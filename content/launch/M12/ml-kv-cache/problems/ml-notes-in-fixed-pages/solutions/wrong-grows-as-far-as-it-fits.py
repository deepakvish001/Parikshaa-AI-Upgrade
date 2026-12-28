import sys
import numpy as np


def run_pool(P, B, kind, who, arg):
    count = np.zeros(P, dtype=np.int64)
    free = list(range(P))
    chats = {}
    stored = 0
    used, waste, refused = [], [], 0

    def take(k):
        fresh = np.array(free[len(free) - k:], dtype=np.int64)
        del free[len(free) - k:]
        count[fresh] = 1
        return fresh

    for what, a, x in zip(kind.tolist(), who.tolist(), arg.tolist()):
        ok = False
        if what == 0:
            need = (x + B - 1) // B
            if a not in chats and need <= len(free):
                chats[a] = (take(need), x)
                stored += x
                ok = True
        elif what == 1:
            if a in chats and x not in chats:
                chats[x] = chats[a]
                count[chats[a][0]] += 1
                ok = True
        elif what == 2:
            if a in chats:
                blocks, size = chats[a]
                room = len(blocks) * B - size
                copy = room > 0 and count[blocks[-1]] > 1
                more = max(0, (x - room + B - 1) // B)
                if not copy and more > len(free):
                    more = len(free)
                    x = room + more * B
                if more + copy <= len(free):
                    if copy:
                        count[blocks[-1]] -= 1
                        blocks = np.append(blocks[:-1], take(1))
                        stored += B - room
                    chats[a] = (np.append(blocks, take(more)), size + x)
                    stored += x
                    ok = True
        elif a in chats:
            blocks, size = chats.pop(a)
            count[blocks] -= 1
            gone = blocks[count[blocks] == 0]
            free.extend(gone.tolist())
            stored -= len(gone) * B
            if count[blocks[-1]] == 0:
                stored += len(blocks) * B - size
            ok = True
        refused += not ok
        used.append(P - len(free))
        waste.append((P - len(free)) * B - stored)
    return np.array(used), np.array(waste), refused


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        P, B, e = (int(x) for x in data[at:at + 3])
        at += 3
        rows = data[at:at + 3 * e].reshape(e, 3)
        at += 3 * e
        used, waste, refused = run_pool(P, B, rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].copy())
        print(" ".join(str(int(x)) for x in used))
        print(" ".join(str(int(x)) for x in waste))
        print(int(refused))


main()
