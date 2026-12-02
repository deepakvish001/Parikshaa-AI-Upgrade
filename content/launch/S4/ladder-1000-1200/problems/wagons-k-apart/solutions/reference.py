import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        # A wagon at position i can only reach positions i, i + k, i + 2k, ... (and back),
        # so the positions with the same remainder mod k form 1 group. Inside a group, swaps
        # of neighbours in the group can put the loads in any order, so sort every group.
        for r in range(k):
            group = sorted(a[r::k])
            a[r::k] = group  # viz: group
        # Sorting each group is the best we can do. Now the whole line must be in order.
        ok = True
        for i in range(n - 1):
            if a[i] > a[i + 1]:  # equal loads next to each other are fine
                ok = False  # viz: bad
                break
        out.append("YES" if ok else "NO")  # viz: verdict
    sys.stdout.write("\n".join(out) + "\n")


main()
