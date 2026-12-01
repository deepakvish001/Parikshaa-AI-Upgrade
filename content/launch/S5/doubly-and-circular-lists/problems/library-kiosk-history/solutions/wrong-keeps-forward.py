import sys

# Wrong: a visit links the new page in BETWEEN the current page and its old next page,
# as if it were a normal insert. The old forward pages stay reachable, so a later
# "forward" can walk into pages that the visit should have thrown away.
name, prv, nxt = [], [], []
cur = 0


def new_node(page):
    name.append(page)
    prv.append(-1)
    nxt.append(-1)
    return len(name) - 1


def visit_page(page):
    global cur
    node = new_node(page)
    after = nxt[cur]
    prv[node] = cur
    nxt[node] = after
    if after != -1:
        prv[after] = node
    nxt[cur] = node
    cur = node
    return name[cur]


def go_back(k):
    global cur
    steps = 0
    while steps < k and prv[cur] != -1:
        cur = prv[cur]
        steps += 1
    return name[cur]


def go_forward(k):
    global cur
    steps = 0
    while steps < k and nxt[cur] != -1:
        cur = nxt[cur]
        steps += 1
    return name[cur]


data = sys.stdin.read().split()
q = int(data[0])
new_node("home")
out = []
pos = 1
for _ in range(q):
    cmd, arg = data[pos], data[pos + 1]
    pos += 2
    if cmd == "visit":
        out.append(visit_page(arg))
    elif cmd == "back":
        out.append(go_back(int(arg)))
    else:
        out.append(go_forward(int(arg)))
print("\n".join(out))
