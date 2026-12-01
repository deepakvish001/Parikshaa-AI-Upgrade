import sys

# Bug: removes repeats inside each list first, then merges the 2 short lists for
# line 2. A score that is in BOTH lists still comes out twice: on sample 1, 35 and 72
# are repeated on the distinct line.
def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    m = int(data[1 + n])
    b = [int(x) for x in data[2 + n:2 + n + m]]

    def merge(p, q):
        res = []
        i = j = 0
        while i < len(p) or j < len(q):
            if j == len(q) or (i < len(p) and p[i] <= q[j]):
                res.append(p[i])
                i += 1
            else:
                res.append(q[j])
                j += 1
        return res

    def dedupe(p):
        return [x for k, x in enumerate(p) if k == 0 or p[k - 1] != x]

    line1 = merge(a, b)
    line2 = merge(dedupe(a), dedupe(b))
    sys.stdout.write(" ".join(map(str, line1)) + "\n" + " ".join(map(str, line2)) + "\n")


main()
