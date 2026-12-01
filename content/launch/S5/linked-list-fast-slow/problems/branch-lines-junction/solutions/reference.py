import sys


def first_common(nxt, a, b):
    # nxt[i] is the station after station i; 0 means the line ends.
    # pa walks line A and then line B; pb walks line B and then line A.
    # Both walk lenA + lenB stations in total, so they reach the junction (or the end) together.
    pa = a
    pb = b
    while pa != pb:
        pa = nxt[pa] if pa != 0 else b
        pb = nxt[pb] if pb != 0 else a  # viz: step
    if pa == 0:
        return -1  # viz: none
    return pa  # viz: found


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        # The station codes val[1..n] are read but never compared: two stations can share a code.
        pos += n
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        out.append(str(first_common(nxt, a, b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
