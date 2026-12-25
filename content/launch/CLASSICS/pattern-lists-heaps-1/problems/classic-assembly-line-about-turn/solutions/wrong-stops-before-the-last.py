import sys


def reverse_list(head, prv, nxt):
    # prv[i] and nxt[i] are the links of node i, 0 means none. Return the new front.
    new_head = 0
    cur = head
    while cur and nxt[cur]:
        prv[cur], nxt[cur] = nxt[cur], prv[cur]  # viz: swap
        new_head = cur
        cur = prv[cur]
    return new_head


def walk(start, links, roll):
    seen = []
    at = start
    while at and len(seen) < len(roll) - 1:
        seen.append(roll[at])
        at = links[at]
    return " ".join(map(str, seen))


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    roll = [0] + [int(x) for x in data[1:n + 1]]
    prv = [0] + list(range(n))
    nxt = [0] + list(range(2, n + 1)) + [0]
    head = reverse_list(1, prv, nxt)
    print(walk(head, nxt, roll))
    print(walk(1, prv, roll))


main()
