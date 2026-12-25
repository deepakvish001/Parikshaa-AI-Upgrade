import sys


def near_top(m, v, w):
    # Return (k, mark): the first strike k >= 1 after which the hand is within w marks of 0.
    far, near = m, v
    before, now = 0, 1
    if min(v, m - v) <= w:
        return 1, v
    while near > 0:
        q = far // near
        far, near = near, far - q * near  # viz: step
        before, now = now, before - q * now
    return abs(now), near if now > 0 else (m - near) % m  # viz: found


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        m, v, w = (int(x) for x in data[3 * c + 1:3 * c + 4])
        print(*near_top(m, v, w))


main()
