import sys

# Brute force: for every id from 1 to 1000, walk all the records of the test again and add up that id.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    recs = []
    for k in range(n):
        recs.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    low = []
    for item_id in range(1, 1001):
        found = False
        s = 0
        for rid, q in recs:
            if rid == item_id:
                found = True
                s += q
        if found and s < r:
            low.append(str(item_id))
    print(" ".join(low) if low else "OK")
