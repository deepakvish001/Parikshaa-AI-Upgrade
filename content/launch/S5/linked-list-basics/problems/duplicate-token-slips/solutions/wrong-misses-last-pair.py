import sys


def remove_duplicates(tok, nxt, head):
    # tok[i] is the token on slip i, nxt[i] the slip after it (0 = none).
    # The tokens never go down along the chain, so equal tokens sit next to each other.
    # Keep the first slip of every token; return how many slips were unlinked.
    removed = 0
    cur = head
    # BUG: also asks for a slip two places ahead, so the last pair of slips is never compared.
    while nxt[cur] != 0 and nxt[nxt[cur]] != 0:
        after = nxt[cur]
        if tok[after] == tok[cur]:
            nxt[cur] = nxt[after]
            removed += 1
        else:
            cur = after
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
