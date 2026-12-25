import sys


def build_rack(r, c):
    counts = []
    batches = []
    for _ in range(r):
        count_row = []
        batch_row = []
        for _ in range(c):
            count_row.append(0)
            batch_row.append(list())
        counts.append(count_row)
        batches.append(batch_row)
    return counts, batches


data = list(map(int, sys.stdin.read().split()))
r, c, q = data[:3]
log = []
for k in range(q):
    f, i, j, b = data[3 + 4 * k:7 + 4 * k]
    log.append((f, i, j, b))
    same = [x[3] for x in log if x[:3] == (f, i, j)]
    print(len(same), len(same))
for f in (1, 2):
    for i in range(1, r + 1):
        line = []
        for j in range(1, c + 1):
            found = [x[3] for x in log if x[:3] == (f, i, j)]
            line.append(str(len(found)) + ":" + str(sum(found)))
        print(" ".join(line))
