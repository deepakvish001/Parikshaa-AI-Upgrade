import sys


def reverse_in_groups(nxt, head, k):
    # nxt[i] is the book after book i (0 = none). Slot 0 is never a book, so it is the dummy:
    # nxt[0] holds the first book, and the dummy is the "last book" before the first group.
    nxt[0] = head
    group_prev = 0
    while True:
        # Are there k books after group_prev? Walk at most k steps to find out.
        probe = nxt[group_prev]
        count = 0
        while probe != 0 and count < k:
            probe = nxt[probe]
            count += 1
        if count < k:
            break  # fewer than k left: this last group stays as it is
        first = nxt[group_prev]  # the old first of the group; it will be the group's last
        prev = probe  # start prev at the book after the group, so the group's last points there
        cur = first
        for _ in range(k):
            after = nxt[cur]  # save the rest before this arrow is turned around
            nxt[cur] = prev  # viz: turn
            prev = cur
            cur = after
        nxt[group_prev] = prev  # viz: join
        group_prev = first
    return nxt[0]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, head = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = reverse_in_groups(nxt, head, k)
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
