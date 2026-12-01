import sys


def loop_entry(nxt, s):
    # nxt[i] is the stop after stop i; 0 means the route ends at the depot.
    slow = s
    fast = s
    # Phase 1: slow moves 1 stop, fast moves 2 stops, until they meet or fast falls off the end.
    while True:
        if nxt[fast] == 0 or nxt[nxt[fast]] == 0:
            return -1  # viz: none
        slow = nxt[slow]
        fast = nxt[nxt[fast]]  # viz: move
        if slow == fast:
            break  # viz: meet
    # Phase 2: slow goes back to the start; both move 1 stop. They meet at the loop entry.
    slow = s
    while slow != fast:
        slow, fast = nxt[slow], nxt[fast]  # viz: walk
    return slow  # viz: entry


def loop_closer(nxt, entry):
    # Walk round the loop once: the stop whose arrow points back to entry closes the ring.
    cur = entry
    while nxt[cur] != entry:
        cur = nxt[cur]
    return cur


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, s = int(data[pos]), int(data[pos + 1])
        pos += 2
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        entry = loop_entry(nxt, s)
        if entry == -1:
            out.append("-1")
        else:
            out.append(f"{entry} {loop_closer(nxt, entry)}")
    sys.stdout.write("\n".join(out) + "\n")


main()
