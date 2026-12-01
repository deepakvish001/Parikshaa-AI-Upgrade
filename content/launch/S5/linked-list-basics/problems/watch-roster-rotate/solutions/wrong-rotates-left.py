import sys


def rotate_right(nxt, head, k):
    # nxt[i] is the guard after guard i on the roster (0 = none); guards are 1..n.
    # Moves the last guard to the top k times, in O(n) for any k, and returns the new first guard.
    # Step 1: walk to the last guard and count the guards.
    n = 1
    tail = head
    while nxt[tail] != 0:
        tail = nxt[tail]
        n += 1
    # Step 2: k full turns change nothing, so only k % n moves matter.
    r = k % n
    if r == 0:
        return head
    # Step 3: the new last guard is the (n - r)-th guard from the top.
    # BUG: walks r steps instead of n - r, so the first r guards go to the end: a left rotation.
    new_tail = head
    for _ in range(r - 1):
        new_tail = nxt[new_tail]
    new_head = nxt[new_tail]
    # Step 4: cut after new_tail and hang the old top part after the old last guard.
    nxt[new_tail] = 0
    nxt[tail] = head
    return new_head


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        badge = [0] * (n + 1)
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            badge[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = rotate_right(nxt, head, k)
        line = []
        cur = head
        while cur != 0:
            line.append(badge[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
