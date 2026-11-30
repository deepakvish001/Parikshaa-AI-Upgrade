import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    m = int(data[0])
    pos = 1
    # A dict used as a hash set: price -> the number of the list where it was first seen.
    # len(first) is the count of different prices. Python has no ordered set, so the smallest
    # and the largest price live in 2 plain variables, and the keys are sorted once at the end.
    first = {}
    lo, hi = 10**7, 0
    for i in range(m):
        c = int(data[pos])
        pos += 1
        for j in range(c):
            p = int(data[pos + j])
            if p not in first:
                first[p] = i + 1                                               # viz: new
                lo = min(lo, p)
                hi = max(hi, p)
        pos += c
        out.append(f"{len(first)} {lo} {hi}")                                  # viz: report
    out.append(" ".join(map(str, sorted(first))))                              # viz: final
    sys.stdout.write("\n".join(out) + "\n")


main()
