import sys

# SLOW (correct answers, too slow): for every start, extend to the right with a fresh stack until the
# stretch breaks, and remember the longest balanced prefix. O(n^2): on "()()()...()" with 200000 beads,
# every start runs to the end, about 2 * 10^10 steps.
OPEN_OF = {")": "(", "]": "[", "}": "{"}


def longest_balanced(s):
    n = len(s)
    best, start = 0, 0
    for a in range(n):
        st = []
        for b in range(a, n):
            c = s[b]
            if c in "([{":
                st.append(c)
            elif st and st[-1] == OPEN_OF[c]:
                st.pop()
                if not st and b - a + 1 > best:
                    best, start = b - a + 1, a + 1
            else:
                break
    return best, start


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join("%d %d" % longest_balanced(data[1 + q]) for q in range(t)))
