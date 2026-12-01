import sys


def train_totals(head, w, nxt):
    # Walk one train from its first van until 0 (null): count the vans and add their loads.
    count = 0
    total = 0  # viz: start
    cur = head
    while cur != 0:
        count += 1
        total += w[cur]  # viz: add
        cur = nxt[cur]
    return count, total


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    # Index 0 is the null van; real vans are 1..n.
    w = [0] + [int(x) for x in data[2:2 + n]]
    nxt = [0] + [int(x) for x in data[2 + n:2 + 2 * n]]
    heads = [int(x) for x in data[2 + 2 * n:2 + 2 * n + k]]
    out = []
    for h in heads:
        count, total = train_totals(h, w, nxt)
        out.append(f"{count} {total}")
    sys.stdout.write("\n".join(out) + "\n")


main()
