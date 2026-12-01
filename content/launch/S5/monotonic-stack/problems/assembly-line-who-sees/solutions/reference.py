import sys


def count_visible(h):
    # ans[i] = how many students to the right student i can see. i sees j if everybody between
    # them is strictly shorter than both h[i] and h[j].
    n = len(h)
    ans = [0] * n
    # Going from right to left, the stack holds the students that someone further left could
    # still see: from top to bottom their heights strictly go up.
    stack = []
    for i in range(n - 1, -1, -1):
        seen = 0
        while stack and h[stack[-1]] < h[i]:
            # i sees this shorter student, and nobody left of i will: i blocks the view.
            stack.pop()
            seen += 1  # viz: pop
        if stack:
            seen += 1  # the first student at least as tall as i: seen, and the view stops there
            if h[stack[-1]] == h[i]:
                # Same height as i: hidden from everybody left of i, so it leaves the stack.
                stack.pop()  # viz: equal
        ans[i] = seen  # viz: done
        stack.append(i)
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        h = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(" ".join(map(str, count_visible(h))))
    sys.stdout.write("\n".join(out) + "\n")


main()
