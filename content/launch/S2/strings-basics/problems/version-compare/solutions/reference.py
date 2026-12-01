import sys


def compare_versions(a, b):
    # Walk both versions part by part. i and j point at the start of the next part.
    # A version that has run out gives 0 for every missing part.
    # Returns 1 if a is newer, -1 if b is newer, 0 if they are the same version.
    n, m = len(a), len(b)
    i, j = 0, 0
    while i < n or j < m:
        x = 0
        while i < n and a[i] != ".":
            x = x * 10 + (ord(a[i]) - ord("0"))
            i += 1
        y = 0
        while j < m and b[j] != ".":
            y = y * 10 + (ord(b[j]) - ord("0"))
            j += 1
        if x != y:  # viz: part
            if x > y:
                return 1
            return -1
        i += 1  # step over the dot
        j += 1
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        c = compare_versions(a, b)
        if c > 0:
            label = "FIRST"
        elif c < 0:
            label = "SECOND"
        else:
            label = "SAME"
        out.append(label)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
