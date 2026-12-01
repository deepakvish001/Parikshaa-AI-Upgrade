import sys


def mark_at(k, p):
    # R(k) = R(k - 1), k, R(k - 1). Its middle is at position 2^(k - 1).
    middle = 1 << (k - 1)
    # Base case: p is the middle mark. For k = 1 the only position is the middle.
    if p == middle:
        ans = k  # viz: middle
        return ans
    # Leap of faith: mark_at(k - 1, ...) is right for the smaller ruler.
    if p < middle:
        # The left copy of R(k - 1) starts at position 1: the same position.
        ans = mark_at(k - 1, p)  # viz: left
    else:
        # The right copy starts just after the middle: position p - middle in it.
        ans = mark_at(k - 1, p - middle)  # viz: right
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        k = int(data[1 + 2 * q])
        p = int(data[2 + 2 * q])
        out.append(str(mark_at(k, p)))
    sys.stdout.write("\n".join(out) + "\n")


main()
