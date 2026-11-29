import sys


def rotate_roster(names, k, d):
    # Return the roster after k turns in direction d ('L' or 'R').
    n = len(names)
    rotated = []
    s = k % n  # viz: shrink
    if d == "R":
        s = (n - s) % n  # viz: turn
    for i in range(n):
        rotated.append(names[(s + i) % n])  # viz: place
    return rotated


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, d = int(data[pos]), int(data[pos + 1]), data[pos + 2].decode()
        pos += 3
        names = [x.decode() for x in data[pos:pos + n]]
        pos += n
        out.append(" ".join(rotate_roster(names, k, d)))
    sys.stdout.write("\n".join(out) + "\n")


main()
