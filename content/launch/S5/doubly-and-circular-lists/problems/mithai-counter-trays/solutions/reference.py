import sys

# Two doubly linked lists in one array pool, most recently used first.
# List of class 1 (regular): sentinels 0 (head) and 1 (tail).
# List of class 2 (festival): sentinels 2 (head) and 3 (tail).
# Every tray is one node; where[key] is its node (or -1 when it is not on the counter).
HEADS = {1: 0, 2: 2}
TAILS = {1: 1, 2: 3}
tkey = [0, 0, 0, 0]
tval = [0, 0, 0, 0]
tcls = [0, 0, 0, 0]
prv = [-1, 0, -1, 2]
nxt = [1, -1, 3, -1]
where = {}
size = 0
cap = 0


def unlink(node):
    nxt[prv[node]] = nxt[node]
    prv[nxt[node]] = prv[node]


def add_front(node, cls):
    head = HEADS[cls]
    first = nxt[head]
    prv[node] = head
    nxt[node] = first
    prv[first] = node
    nxt[head] = node
    tcls[node] = cls


def get_tray(key):
    node = where.get(key, -1)
    if node == -1:
        value = -1  # viz: miss
        return value
    # A hit is a use: move the tray to the front of its own class list.
    unlink(node)
    add_front(node, tcls[node])
    value = tval[node]  # viz: hit
    return value


def put_tray(key, value, cls):
    global size
    node = where.get(key, -1)
    if node != -1:
        # Update: new value, maybe a new class; it is now the most recent of that class.
        unlink(node)
        tval[node] = value
        add_front(node, cls)  # viz: update
        return
    if size == cap:
        # Evict the least recently used tray of class 1; only if there is none, of class 2.
        victim_cls = 1 if nxt[HEADS[1]] != TAILS[1] else 2
        victim = prv[TAILS[victim_cls]]
        unlink(victim)
        del where[tkey[victim]]
        gone = tkey[victim]  # viz: evict
        size -= 1
    node = len(tkey)
    tkey.append(key)
    tval.append(value)
    tcls.append(cls)
    prv.append(-1)
    nxt.append(-1)
    add_front(node, cls)
    where[key] = node
    size += 1


def main():
    global cap
    data = sys.stdin.buffer.read().split()
    cap = int(data[0])
    q = int(data[1])
    pos = 2
    out = []
    for _ in range(q):
        if data[pos] == b"get":
            out.append(str(get_tray(int(data[pos + 1]))))
            pos += 2
        else:
            put_tray(int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3]))
            pos += 4
    sys.stdout.write("\n".join(out) + ("\n" if out else ""))


main()
