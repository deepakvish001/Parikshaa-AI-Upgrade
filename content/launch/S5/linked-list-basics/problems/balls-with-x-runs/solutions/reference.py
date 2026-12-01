import sys


def find_all(run, nxt, head, x):
    # run[i] is the runs of card i, nxt[i] the card after it (0 = none).
    # Return the positions (1 = the head) of every card with exactly x runs.
    found = []
    pos = 0
    cur = head
    while cur != 0:
        pos += 1  # viz: look
        if run[cur] == x:
            found.append(pos)  # viz: hit
        cur = nxt[cur]
    return found


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    p = 1
    out = []
    for _ in range(t):
        n, head, x = int(data[p]), int(data[p + 1]), int(data[p + 2])
        p += 3
        run = [0] + [int(v) for v in data[p:p + n]]
        p += n
        nxt = [0] + [int(v) for v in data[p:p + n]]
        p += n
        found = find_all(run, nxt, head, x)
        out.append(" ".join(map(str, [len(found)] + found)))
    sys.stdout.write("\n".join(out) + "\n")


main()
