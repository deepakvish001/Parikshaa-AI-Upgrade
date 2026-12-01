import sys

sys.setrecursionlimit(20000)


def fast_pow(b, e, m):
    # b^e % m for 0 <= b < m. Each call halves e, so the depth is about log2(e) + 2.
    # Base case: b^0 = 1, and 1 % m makes it 0 when m = 1.
    if e == 0:
        return 1 % m  # viz: base
    # Leap of faith: half = b^(e // 2) % m. Compute it ONCE, then square it.
    half = fast_pow(b, e // 2, m)
    result = half * half % m
    # If e is odd, e = 2 * (e // 2) + 1, so one more factor b is needed.
    if e % 2 == 1:
        result = result * b % m
    return result  # viz: back


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        b = int(data[1 + 3 * k])
        e = int(data[2 + 3 * k])
        m = int(data[3 + 3 * k])
        # Reduce b first: then every product below is of two numbers under m <= 10^9, under 10^18.
        b = b % m
        answer = fast_pow(b, e, m)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
