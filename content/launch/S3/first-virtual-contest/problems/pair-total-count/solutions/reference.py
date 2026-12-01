import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        a = sorted(int(x) for x in data[pos + 2:pos + 2 + n])
        pos += 2 + n
        # Two pointers on the sorted scores. If a[l] + a[r] >= k, then every l' in l..r-1 also
        # works with r (a[l'] >= a[l]): that is r - l pairs whose larger index is r.
        count = 0
        l, r = 0, n - 1
        while l < r:
            if a[l] + a[r] >= k:
                count += r - l                                                 # viz: take
                r -= 1
            else:
                l += 1                                                         # viz: move
        out.append(str(count))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
