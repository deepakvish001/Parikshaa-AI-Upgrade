import sys


def reverse_chain(nxt, start):
    # Reverse the chain that starts at start (it ends at 0). Return the new first coach.
    prev = 0
    cur = start
    while cur != 0:
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    return prev


def is_mirror(val, nxt, head):
    # 1. Find the end of the first half: slow stops on the first middle coach.
    slow = head
    fast = head
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]  # viz: half
    # 2. Reverse the second half, so it can be read from the guard van towards the middle.
    second = reverse_chain(nxt, nxt[slow])
    # 3. Compare the first half from the engine with the reversed second half.
    p = head
    q = second
    ok = True
    while q != 0:
        if val[p] != val[q]:
            ok = False  # viz: diff
            break
        p = nxt[p]
        q = nxt[q]  # viz: match
    # 4. Put the train back the way it was.
    nxt[slow] = reverse_chain(nxt, second)  # viz: restore
    return ok


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        val = [0] * (n + 1)
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            val[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        out.append("YES" if is_mirror(val, nxt, head) else "NO")
        # Walk the train again from the engine: it must be exactly as it was.
        codes = []
        cur = head
        while cur != 0:
            codes.append(str(val[cur]))
            cur = nxt[cur]
        out.append(" ".join(codes))
    sys.stdout.write("\n".join(out) + "\n")


main()
