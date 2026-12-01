import sys


def first_settle_day(a):
    # The first day k (counted from 1) with days i < j < k and a[i] < a[k] < a[j]; -1 if none.
    n = len(a)
    low = [0] * n  # low[j] = the lowest price before day j (only read for days on the stack)
    lowest = 10**9  # the lowest price before day k
    stack = []  # possible peaks j; prices strictly fall from bottom to top
    for k in range(n):
        # A peak not above a[k] cannot help day k. Day k is a better peak for every later day:
        # it is at least as high, and the lowest price before it is at most as low.
        while stack and a[stack[-1]] <= a[k]:
            stack.pop()  # viz: pop
        # Now every peak on the stack is above a[k]. The top has the lowest low (the latest day).
        if stack and low[stack[-1]] < a[k]:
            return k + 1  # viz: found
        low[k] = lowest
        stack.append(k)  # viz: push
        lowest = min(lowest, a[k])
    return -1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(str(first_settle_day(a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
