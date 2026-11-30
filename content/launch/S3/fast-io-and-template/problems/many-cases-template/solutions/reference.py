import sys

# Flower j (counted from 1) of kind x is tied to every earlier flower of kind x. If k of them
# stand at positions that add up to s, those threads add k * j - s. So per kind we keep cnt and
# pos, made once at full size; after each garland we clear only the kinds that garland used.
MAXC = 10**6
cnt = [0] * (MAXC + 1)
pos = [0] * (MAXC + 1)
out = []


def solve(c):
    ans = 0
    for j in range(1, len(c) + 1):
        x = c[j - 1]
        k = cnt[x]
        s = pos[x]
        ans += k * j - s                                                       # viz: add
        cnt[x] = k + 1
        pos[x] = s + j
    for x in c:                     # the reset: O(n) for this garland, not O(10^6)
        cnt[x] = 0
        pos[x] = 0
    out.append(str(ans))                                                       # viz: answer


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    p = 1
    for _ in range(t):
        n = int(data[p])
        solve(list(map(int, data[p + 1:p + 1 + n])))
        p += 1 + n
    sys.stdout.write("\n".join(out) + "\n")


main()
