import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = sorted(int(x) for x in data[1:1 + n])
    # After sorting, equal codes stand together. Each run of equal codes is 1 group: (count, code).
    groups = []
    out = []   # the stack, top first
    i = 0
    while i < n:
        j = i
        while j < n and a[j] == a[i]:
            j += 1
        groups.append((j - i, a[i]))   # viz: run
        i = j
    # More slips first; on an equal count, the smaller code first.
    groups.sort(key=lambda g: (-g[0], g[1]))
    for c, v in groups:
        out.extend([v] * c)   # viz: emit
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
