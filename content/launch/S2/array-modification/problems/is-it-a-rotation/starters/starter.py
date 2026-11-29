import sys


def matches_at(a, b, k):
    # Return True if b is a rotated left by k: b[i] == a[(i + k) % n] for every i.
    # TODO: your code here
    return False


def find_rotation(a, b):
    # Return the smallest k >= 0 with b = a rotated left by k, or -1 if there is none.
    # Tip: try every k with matches_at.
    # TODO: your code here
    return -1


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
