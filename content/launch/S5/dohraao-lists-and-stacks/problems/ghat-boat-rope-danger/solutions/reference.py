import sys


def days_to_danger(a, c):
    # For every day d, the first later day j with a[j] > a[d] + c; return j - d, or -1.
    n = len(a)
    ans = [-1] * n
    # st is a stack of days. Going from the right, after day d is pushed, st holds the chain
    # d, (next strictly higher day after d), (next strictly higher after that), ...
    # with d on top. So the levels strictly fall from the bottom (st[0]) to the top (st[-1]).
    st = []
    for d in range(n - 1, -1, -1):
        limit = a[d] + c
        # Right now st is the chain of day d + 1. The first day after d above `limit` is on this
        # chain, and it is the chain day closest to the top whose level is above `limit`.
        # Levels fall towards the top, so "level > limit" holds for st[0..p]: binary search for p.
        lo, hi = 0, len(st) - 1
        best = -1
        while lo <= hi:
            mid = (lo + hi) // 2
            if a[st[mid]] > limit:
                best = mid  # a candidate; look nearer the top for a closer one
                lo = mid + 1
            else:
                hi = mid - 1
        wait = st[best] - d if best >= 0 else -1  # viz: ask
        ans[d] = wait
        # Day d hides every later day that is not higher than it: pop them, then push d.
        while st and a[st[-1]] <= a[d]:
            st.pop()
        st.append(d)  # viz: push
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n, c = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    sys.stdout.write(" ".join(map(str, days_to_danger(a, c))) + "\n")


main()
