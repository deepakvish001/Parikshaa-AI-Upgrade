import sys

MAX_ID = 1000
total = [0] * (MAX_ID + 1)
seen = [False] * (MAX_ID + 1)


def restock_list(ids, qty, r):
    # Add up the quantity of every id, then list the ids that appeared with a total below r.
    for k in range(len(ids)):
        item_id = ids[k]
        total[item_id] += qty[k]  # viz: add
        seen[item_id] = True
    low = []
    for item_id in range(1, MAX_ID + 1):
        if seen[item_id]:
            if total[item_id] < r:
                low.append(item_id)
            total[item_id] = 0  # reset this box for the next test
            seen[item_id] = False
    return low


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        ids = [int(x) for x in data[pos:pos + 2 * n:2]]
        qty = [int(x) for x in data[pos + 1:pos + 2 * n:2]]
        pos += 2 * n
        low = restock_list(ids, qty, r)
        line = " ".join(map(str, low)) if low else "OK"
        out.append(line)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
