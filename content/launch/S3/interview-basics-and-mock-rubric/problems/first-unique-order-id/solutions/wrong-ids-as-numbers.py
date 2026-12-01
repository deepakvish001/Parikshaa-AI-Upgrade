import sys
from collections import deque

# Bug: treats an order id as a number. "0450", "00450" and "450" become the same
# order 450, so they count as repeats of each other, and the screen prints 450
# instead of the id as it was given (sample 3).
def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cnt = {}
    q = deque()
    out = []
    for t in range(1, n + 1):
        x = int(data[t])
        cnt[x] = cnt.get(x, 0) + 1
        if cnt[x] == 1:
            q.append(x)
        while q and cnt[q[0]] > 1:
            q.popleft()
        out.append(str(q[0]) if q else "NONE")
    sys.stdout.write("\n".join(out) + "\n")


main()
