import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    cnt = {}
    for x in a:
        cnt[x] = cnt.get(x, 0) + 1
    # Level 2: for every count c, how many different ids have exactly that count.
    fof = {}
    for c in cnt.values():
        fof[c] = fof.get(c, 0) + 1   # viz: tally
    # A dict's order is not the order of c, so sort the counts before printing.
    for c in sorted(fof):
        out.append(f"{c} {fof[c]}")   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
