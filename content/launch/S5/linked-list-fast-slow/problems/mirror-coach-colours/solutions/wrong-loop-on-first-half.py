import sys

# Compares "while p != 0" (the first half) instead of "while q != 0" (the reversed second half).
# The walk from the head is always longer than the reversed second half (it still reaches the old first
# coach of the second half), so an extra coach is compared with 0 and a real mirror train is reported as NO.


def reverse_chain(nxt, start):
    prev, cur = 0, start
    while cur != 0:
        after = nxt[cur]
        nxt[cur] = prev
        prev, cur = cur, after
    return prev


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head = int(data[pos]), int(data[pos + 1])
    pos += 2
    val = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    slow = fast = head
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    second = reverse_chain(nxt, nxt[slow])
    p, q = head, second
    ok = True
    while p != 0:
        if val[p] != val[q]:
            ok = False
            break
        p = nxt[p]
        q = nxt[q]
    nxt[slow] = reverse_chain(nxt, second)
    out.append("YES" if ok else "NO")
    codes = []
    cur = head
    while cur != 0:
        codes.append(str(val[cur]))
        cur = nxt[cur]
    out.append(" ".join(codes))
print("\n".join(out))
