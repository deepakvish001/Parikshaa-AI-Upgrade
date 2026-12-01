import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        a = data[pos + 2:pos + 2 + n]
        pos += 2 + n
        # odd[j] = the page number (1-based) of the j-th odd entry
        odd = []
        for i in range(n):
            if int(a[i]) % 2 != 0:
                odd.append(i + 1)   # viz: odd
        cnt = len(odd)
        if cnt >= k and (cnt - k) % 2 == 0:
            # booklets 1..k-1 end at the first k-1 odd entries; the last booklet ends at page n
            ends = odd[:k - 1] + [n]
            out.append("YES")   # viz: yes
            out.append(" ".join(map(str, ends)))
        else:
            out.append("NO")   # viz: no
    sys.stdout.write("\n".join(out) + "\n")


main()
