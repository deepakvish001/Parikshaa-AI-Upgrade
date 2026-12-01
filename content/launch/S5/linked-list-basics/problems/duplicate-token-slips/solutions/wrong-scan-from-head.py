import sys


def remove_duplicates(tok, nxt, head):
    # Correct answers, but slow: it ignores that the tokens are sorted. For every slip it walks
    # the kept slips from the head to ask "have I seen this token before?". O(n^2) in the worst case.
    removed = 0
    prev = head
    cur = nxt[head]
    while cur != 0:
        seen = False
        k = head
        while k != cur:
            if tok[k] == tok[cur]:
                seen = True
                break
            k = nxt[k]
        if seen:
            nxt[prev] = nxt[cur]
            removed += 1
        else:
            prev = cur
        cur = nxt[prev]
    return removed


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        tok = [0] * (n + 1)
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            tok[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        removed = remove_duplicates(tok, nxt, head)
        line = []
        cur = head
        while cur != 0:
            line.append(tok[cur])
            cur = nxt[cur]
        out.append(str(removed))
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
