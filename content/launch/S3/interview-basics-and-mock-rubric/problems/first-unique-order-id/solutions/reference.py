import sys
from collections import deque

out = []


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cnt = {}
    # Ids in the order they first came. The front is the answer once every id
    # in front of it that has repeated is thrown away.
    q = deque()
    for t in range(1, n + 1):
        x = data[t]  # a string: "0450" and "450" are different ids
        cnt[x] = cnt.get(x, 0) + 1
        if cnt[x] == 1:
            q.append(x)
        while q and cnt[q[0]] > 1:
            q.popleft()
        ans = q[0] if q else "NONE"
        out.append(ans)                                                        # viz: order
    sys.stdout.write("\n".join(out) + "\n")


main()
