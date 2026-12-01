import sys


def reverse_run(nxt, start, k):
    # Reverse the k cards that begin at start. The old start, now last of the run, is joined to the card
    # that followed the run, so the chain stays whole. Returns the new first card of the run.
    prev = 0
    cur = start
    for _ in range(k):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    nxt[start] = cur
    return prev


def first_mismatch(nxt, ch, start, length):
    # Look at the `length` cards from `start`. Return the first offset t whose letter differs from the
    # letter at offset length - 1 - t, or -1 if the window reads the same both ways.
    # The back half is reversed to walk it forwards, and reversed again before returning.
    half = length // 2
    if half == 0:
        return -1
    pre = start
    for _ in range(length - half - 1):
        pre = nxt[pre]  # pre = last card of the front part
    back = reverse_run(nxt, nxt[pre], half)
    res = -1
    p, q = start, back
    for t in range(half):
        if ch[p] != ch[q]:
            res = t
            break
        p = nxt[p]
        q = nxt[q]
    reverse_run(nxt, back, half)  # restore: nxt[pre] still points at the old start of the back half
    return res


def can_fix_with_one(nxt, ch, n, head):
    t = first_mismatch(nxt, ch, head, n)  # viz: scan
    if t == -1:
        return True
    node_t = head
    for _ in range(t):
        node_t = nxt[node_t]
    m = n - 2 * t - 1  # the cards strictly between the two mismatched ones, plus one of them
    ok_left = first_mismatch(nxt, ch, nxt[node_t], m) == -1  # viz: skip-left
    ok_right = first_mismatch(nxt, ch, node_t, m) == -1  # viz: skip-right
    return ok_left or ok_right


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        ch = " " + data[pos + 2].decode()
        pos += 3
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        out.append("YES" if can_fix_with_one(nxt, ch, n, head) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
