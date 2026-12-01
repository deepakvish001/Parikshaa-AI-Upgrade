import sys


def turn_groups(nxt, n, head):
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
        # BUG: no check for the short last group. Every group is reversed, so a short last group with an
        # odd number of cadets is turned around too, although the rule says it stays.
        first = nxt[before]
        prev = 0
        cur = first
        for _ in range(cnt):
            after = nxt[cur]
            nxt[cur] = prev
            prev = cur
            cur = after
        nxt[before] = prev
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
