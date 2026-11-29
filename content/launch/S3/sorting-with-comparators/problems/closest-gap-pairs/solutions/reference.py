import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = sorted(int(x) for x in data[1:1 + n])   # viz: sort
    # After sorting, the closest pair is always 2 neighbours, so only n - 1 gaps matter.
    best = a[1] - a[0]   # viz: start
    pairs = []
    for i in range(n - 1):
        gap = a[i + 1] - a[i]   # viz: gap
        if gap < best:
            best = gap
            pairs = [i]   # viz: new
        elif gap == best:
            pairs.append(i)   # viz: tie
    out.append(f"{best} {len(pairs)}")
    for i in pairs:
        out.append(f"{a[i]} {a[i + 1]}")
    sys.stdout.write("\n".join(out) + "\n")


main()
