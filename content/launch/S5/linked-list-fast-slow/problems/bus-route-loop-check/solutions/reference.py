import sys


def has_loop(nxt, head):
    # nxt[i] is the stop after stop i (0 = the depot, where the route ends); stops are 1..n.
    # Floyd: slow moves one stop per round, fast moves two. If the route ends, fast reaches
    # the depot first. If it loops, fast laps slow inside the loop and they meet.
    slow = head
    fast = head  # viz: start
    while fast != 0 and nxt[fast] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]  # viz: move
        if slow == fast:
            return True  # viz: meet
    return False  # viz: exit


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        out.append("YES" if has_loop(nxt, head) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
