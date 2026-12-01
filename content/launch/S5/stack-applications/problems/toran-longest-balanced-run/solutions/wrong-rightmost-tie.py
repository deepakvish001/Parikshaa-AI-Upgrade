# WRONG: uses >= when it compares lengths, so on a tie it reports the rightmost stretch, not the leftmost.
import sys

OPEN_OF = {")": "(", "]": "[", "}": "{"}


def longest_balanced(s):
    # Returns (length, start) of the longest balanced stretch, start counted from 1;
    # the leftmost one on ties; (0, 0) if there is none.
    # stack[0] is a wall: the index just before the stretch that can still grow (-1 at first).
    # Above the wall are the indices of openers that are still waiting for their closer.
    stack = [-1]
    best, start = 0, 0
    for i in range(len(s)):
        c = s[i]
        if c in "([{":
            stack.append(i)
        elif len(stack) > 1 and s[stack[-1]] == OPEN_OF[c]:
            stack.pop()
            # The stretch after the new top is balanced: it ends at i.
            length = i - stack[-1]
            if length >= best:  # BUG: a later stretch of the same length replaces the earlier one
                best = length
                start = stack[-1] + 2
        else:
            # A closer with no opener, or with the wrong kind on top: no balanced stretch can
            # contain index i. It becomes the new wall.
            stack = [i]
    return best, start


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        best, start = longest_balanced(data[1 + q])
        out.append(f"{best} {start}")
    sys.stdout.write("\n".join(out) + "\n")


main()
