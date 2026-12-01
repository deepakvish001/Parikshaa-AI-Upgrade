import sys


def steps_to_taller(h):
    # For every diya i, the number of steps clockwise to the first strictly taller diya, or -1.
    n = len(h)
    ans = [-1] * n
    stack = []  # indices of diyas still waiting for a taller one; heights never go up from bottom to top
    # Walk the circle twice: k = 0 .. 2n-1 visits diya k % n. The second lap only answers, it never pushes.
    for k in range(2 * n):
        i = k % n
        while stack and h[stack[-1]] < h[i]:  # strictly taller: an equal diya is not an answer
            top = stack.pop()
            ans[top] = k - top  # viz: answer
        if k < n:
            stack.append(i)  # viz: push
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
        out.append(" ".join(map(str, steps_to_taller(h))))
    sys.stdout.write("\n".join(out) + "\n")


main()
