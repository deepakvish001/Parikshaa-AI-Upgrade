import sys
from collections import Counter

# Bug: checks that every code of b can be found in a (as many times as b needs it), but
# not in the same order. For a = 5 8 2 9 2 7 and b = 9 8 2, all 3 codes are in a, so it
# prints SUBSEQUENCE; but 8 comes before 9 in a, so the answer is NEITHER.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        a = data[pos + 2:pos + 2 + n]
        b = data[pos + 2 + n:pos + 2 + n + m]
        pos += 2 + n + m
        if any(a[i:i + m] == b for i in range(n - m + 1)):
            out.append("SUBARRAY")
        else:
            have = Counter(a)
            need = Counter(b)
            ok = all(have[c] >= k for c, k in need.items())
            out.append("SUBSEQUENCE" if ok else "NEITHER")
    print("\n".join(out))


main()
