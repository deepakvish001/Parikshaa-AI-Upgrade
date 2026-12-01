import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    # pos[code] = the place of that dish on the menu card, 0-based.
    pos = {}
    for i in range(m):
        pos[b[i]] = i
    # One number per plate decides its place: a menu dish gets its menu place 0..m-1, any
    # other dish gets m + code, which is larger than every menu place and grows with the code.
    keys = []
    for x in a:
        k = pos[x] if x in pos else m + x
        keys.append(k)  # viz: key
    keys.sort()  # viz: sorted
    # Turn every key back into its dish code.
    out = [b[k] if k < m else k - m for k in keys]
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
