import sys


def matches_at(a, b, k):
    # Is b equal to a rotated left by k? Check b[i] == a[(i + k) % n] box by box.
    n = len(a)
    for i in range(n):
        if b[i] != a[(i + k) % n]:
            return False  # viz: miss
    return True  # viz: match


def find_rotation(a, b):
    # The smallest k >= 0 with b = a rotated left by k, or -1 if there is none.
    n = len(a)
    for k in range(n):
        if matches_at(a, b, k):
            return k
    return -1  # viz: none


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(v) for v in data[pos + 1:pos + 1 + n]]
        b = [int(v) for v in data[pos + 1 + n:pos + 1 + 2 * n]]
        pos += 1 + 2 * n
        k = find_rotation(a, b)
        out.append("NO" if k == -1 else "YES " + str(k))
    sys.stdout.write("\n".join(out) + "\n")


main()
