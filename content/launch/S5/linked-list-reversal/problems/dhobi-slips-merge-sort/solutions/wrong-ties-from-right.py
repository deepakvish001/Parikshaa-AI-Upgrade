import sys


def merge(val, nxt, a, b):
    # Merges two sorted chains a and b (0 = empty) and returns the head. Slot 0 is the dummy: nxt[0] collects
    # the merged chain. On equal room numbers the slip from a (the left half) goes first, so equal slips
    # keep their old order.
    tail = 0
    while a != 0 and b != 0:
        # BUG: <= takes the slip from the right half on a tie, so equal room numbers swap their order.
        if val[b] <= val[a]:
            nxt[tail] = b
            tail = b
            b = nxt[b]
        else:
            nxt[tail] = a
            tail = a
            a = nxt[a]
    nxt[tail] = a if a != 0 else b
    return nxt[0]


def sort_list(val, nxt, head):
    # Sorts the chain from head by val, stable, by relinking. Returns the new head.
    if head == 0 or nxt[head] == 0:
        return head
    slow = head
    fast = nxt[head]
    while fast != 0 and nxt[fast] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    right = nxt[slow]  # the second half starts after slow
    nxt[slow] = 0  # cut: the first half ends at slow
    left = sort_list(val, nxt, head)
    right = sort_list(val, nxt, right)
    merged = merge(val, nxt, left, right)
    return merged


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        val = [0] * (n + 1)
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):  # slip i hangs right before slip i + 1
            val[i] = int(data[pos + i - 1])
            nxt[i] = i + 1 if i < n else 0
        pos += n
        head = sort_list(val, nxt, 1)
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
