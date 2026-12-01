import sys


def turn_groups(nxt, n, head):
    # nxt[i] is the cadet behind cadet i (0 = none); slot n + 1 is spare and serves as a dummy in front of
    # the head. Groups from the front have sizes 1, 2, 3, ...; every full group is reversed; a short last
    # group is reversed only if it has an even number of cadets. Returns the new head.
    dummy = n + 1
    nxt[dummy] = head
    before = dummy  # the cadet just before the current group
    size = 1
    while nxt[before] != 0:
        cnt = 0
        p = nxt[before]
        while p != 0 and cnt < size:  # count the group, at most size cadets
            cnt += 1
            p = nxt[p]
        if cnt < size and cnt % 2 == 1:
            break  # viz: keep
        first = nxt[before]
        prev = 0
        cur = first
        for _ in range(cnt):
            after = nxt[cur]
            nxt[cur] = prev
            prev = cur
            cur = after
        nxt[before] = prev  # viz: stitch
        nxt[first] = cur
        before = first  # the old first cadet is now the last of the group
        size += 1
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        nxt = [0] * (n + 2)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = turn_groups(nxt, n, head)
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
