import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for c in range(t):
        n = int(data[1 + 2 * c])
        k = int(data[2 + 2 * c])
        # cnt[j] = packets of 2^j grams. Start from the binary form of n: the fewest packets.
        cnt = [(n >> j) & 1 for j in range(31)]
        have = sum(cnt)  # viz: start
        # Fewest packets = the set bits of n; most packets = n packets of 1 gram.
        if k < have or k > n:
            out.append("NO")  # viz: no
            continue
        need = k - have
        # Splitting 1 packet of 2^j into 2 of 2^(j-1) adds 1 packet. Split from the top down,
        # many at once, so the halves can be split again further down.
        for j in range(30, 0, -1):
            if need == 0:
                break
            x = min(cnt[j], need)
            if x > 0:
                cnt[j] -= x
                cnt[j - 1] += 2 * x
                need -= x  # viz: split
        sizes = [j for j in range(31) if cnt[j] > 0]
        out.append("YES")
        out.append(str(len(sizes)))
        for j in sizes:
            out.append(f"{1 << j} {cnt[j]}")
    sys.stdout.write("\n".join(out) + "\n")


main()
