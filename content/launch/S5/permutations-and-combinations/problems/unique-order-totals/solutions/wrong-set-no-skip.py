import sys

sys.setrecursionlimit(10000)


# Slow: no duplicate skip. Equal prices grow the same orders again and again, so a set
# removes the repeats at the end. The answer is right, but with many equal cheap items
# (say 25 items of price 1 and k = 12) the search visits millions of index sets.
def build_orders(a, start, left, cur, seen):
    if left == 0:
        seen.add(tuple(cur))
        return
    for i in range(start, len(a)):
        if a[i] > left:
            break
        cur.append(a[i])
        build_orders(a, i + 1, left - a[i], cur, seen)
        cur.pop()


data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = sorted(int(x) for x in data[2:2 + n])
seen = set()
build_orders(a, 0, k, [], seen)
lines = [" ".join(map(str, b)) for b in sorted(seen)]
lines.append(str(len(seen)))
sys.stdout.write("\n".join(lines) + "\n")
