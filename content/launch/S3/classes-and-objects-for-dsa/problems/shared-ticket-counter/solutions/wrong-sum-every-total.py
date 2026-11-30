import sys


# Bug (speed): no shared total. Every "total" walks all k counters and adds them up: O(k) per query,
# so 3 * 10^4 totals over 10^5 counters is about 3 * 10^9 steps.
class Counter:
    def __init__(self):
        self.sold = 0


data = sys.stdin.buffer.read().split()
k, q = int(data[0]), int(data[1])
counters = [Counter() for _ in range(k + 1)]
out = []
pos = 2
for _ in range(q):
    op = data[pos]
    if op == b"total":
        s = 0
        for c in counters:
            s += c.sold
        out.append(s)
        pos += 1
    else:
        i = int(data[pos + 1])
        pos += 2
        if op == b"inc":
            counters[i].sold += 1
        else:
            out.append(counters[i].sold)
sys.stdout.write("\n".join(map(str, out)) + "\n")
