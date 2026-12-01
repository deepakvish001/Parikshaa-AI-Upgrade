import sys


def leave_order(n, chits):
    # Friends 1..n sit in a circle: a circular doubly linked list in two arrays.
    nxt = [0] * (n + 1)
    prv = [0] * (n + 1)
    for p in range(1, n + 1):
        nxt[p] = p % n + 1
        prv[p] = (p - 2) % n + 1
    cur = 1
    r = n
    order = []
    for k in chits:
        # Counting k people from cur (cur says 1) lands m = (k - 1) mod r places ahead.
        # On a circle of r people, m places ahead is also r - m places back: walk the shorter way.
        m = (k - 1) % r
        if m <= r - m:
            way = "forward"
            steps = m
            for _ in range(steps):
                cur = nxt[cur]
        else:
            way = "back"
            steps = r - m
            for _ in range(steps):
                cur = prv[cur]
        victim = cur  # viz: pick
        order.append(victim)
        # Unlink the victim in O(1); the next round starts at the friend after it.
        before = prv[victim]
        after = nxt[victim]
        nxt[before] = after
        prv[after] = before
        cur = after
        r -= 1
    return order


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    chits = [int(x) for x in data[1:1 + n]]
    print(" ".join(map(str, leave_order(n, chits))))


main()
