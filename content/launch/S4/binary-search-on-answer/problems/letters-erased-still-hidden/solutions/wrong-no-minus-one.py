import sys


def main():
    data = sys.stdin.buffer.read().split()
    s = data[0].decode()
    p = data[1].decode()
    r = int(data[2])
    e = [int(x) for x in data[3:3 + r]]
    n, m = len(s), len(p)
    # when[i]: the wipe that erases position i (0-based), 1..r; r + 1 if the duster never touches it
    when = [r + 1] * n
    for t in range(r):
        when[e[t] - 1] = t + 1

    def hidden(k):
        # After the first k wipes, letter i is still there when when[i] > k.
        # Greedy: match each letter of p with the earliest letter of s that is still there.
        j = 0
        for i in range(n):
            if when[i] > k and s[i] == p[j]:
                j += 1
                if j == m:
                    return True
        return False

    lo = 1   # "p is surely hidden before any wipe"
    hi = r
    ans = 0
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        ok = hidden(mid)
        if ok:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    sys.stdout.write(str(ans) + "\n")


main()
