import sys

# Wrong: the new letter is linked in right AFTER the cursor, but the cursor does not move
# past it. Typing "abc" then gives "cba", because every letter goes in front of the last.
HEAD, TAIL = 0, 1
ch = ["", ""]
prv = [-1, HEAD]
nxt = [TAIL, -1]
cur = HEAD

data = sys.stdin.read().split()
n = int(data[0])
pos = 1
for _ in range(n):
    cmd = data[pos]
    pos += 1
    if cmd == "I":
        node = len(ch)
        ch.append(data[pos])
        pos += 1
        after = nxt[cur]
        prv.append(cur)
        nxt.append(after)
        nxt[cur] = node
        prv[after] = node
    elif cmd == "B":
        if cur != HEAD:
            before, after = prv[cur], nxt[cur]
            nxt[before] = after
            prv[after] = before
            cur = before
    elif cmd == "L":
        if cur != HEAD:
            cur = prv[cur]
    else:
        if nxt[cur] != TAIL:
            cur = nxt[cur]
out = []
k = nxt[HEAD]
while k != TAIL:
    out.append(ch[k])
    k = nxt[k]
print("".join(out) if out else "EMPTY")
