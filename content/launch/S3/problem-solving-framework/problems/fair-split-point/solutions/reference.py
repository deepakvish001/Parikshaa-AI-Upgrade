import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # Prefix sums: if the first k days add up to pre, the last n - k days add up to
    # total - pre, and the gap is |pre - (total - pre)| = |2 * pre - total|.
    total = sum(a)
    best = -1
    best_k = 0
    pre = 0
    for k in range(1, n):
        pre += a[k - 1]
        diff = abs(2 * pre - total)
        if best < 0 or diff < best:
            best = diff
            best_k = k
        right = total - pre                                                    # viz: split
    out.append(f"{best} {best_k}")                                             # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
