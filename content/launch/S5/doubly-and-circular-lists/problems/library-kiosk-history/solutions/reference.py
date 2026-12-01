import sys

# Every opened page is a node in one array pool: node k has the page name[k],
# the link back prv[k] and the link forward nxt[k] (-1 = none).
name = []
prv = []
nxt = []
cur = 0


def new_node(page):
    name.append(page)
    prv.append(-1)
    nxt.append(-1)
    return len(name) - 1


def visit_page(page):
    # Open a new page right after the current one. nxt[cur] now points at the new
    # node, so the old forward part is cut off and can never be reached again.
    global cur
    node = new_node(page)
    prv[node] = cur
    nxt[cur] = node
    cur = node  # viz: visit
    return name[cur]


def go_back(k):
    # Walk back at most k pages; stop early at the first page (prv = -1).
    global cur
    steps = 0
    while steps < k and prv[cur] != -1:
        cur = prv[cur]
        steps += 1
    page = name[cur]  # viz: back
    return page


def go_forward(k):
    # Walk forward at most k pages; stop early at the last page (nxt = -1).
    global cur
    steps = 0
    while steps < k and nxt[cur] != -1:
        cur = nxt[cur]
        steps += 1
    page = name[cur]  # viz: forward
    return page


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    new_node("home")
    out = []
    pos = 1
    for _ in range(q):
        cmd = data[pos].decode()
        arg = data[pos + 1].decode()
        pos += 2
        if cmd == "visit":
            out.append(visit_page(arg))
        elif cmd == "back":
            out.append(go_back(int(arg)))
        else:
            out.append(go_forward(int(arg)))
    sys.stdout.write("\n".join(out) + "\n")


main()
