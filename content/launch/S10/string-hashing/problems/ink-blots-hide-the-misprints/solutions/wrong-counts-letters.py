import sys
import random


def blot_matches(proof, line, k, w):
    mod = (1 << 61) - 1
    base = random.randrange(500, mod - 500)
    n, m = len(proof), len(line)
    pw = [1]
    for _ in range(n):
        pw.append(pw[-1] * base % mod)
    hp, hl = [0], [0]
    for ch in proof:
        hp.append((hp[-1] * base + ord(ch)) % mod)
    for ch in line:
        hl.append((hl[-1] * base + ord(ch)) % mod)
    total, first = 0, 0
    for i in range(n - m + 1):
        j, left, good = 0, k * w, True
        while j < m:
            at = i + j
            if proof[at] == line[j]:
                lo, hi = 1, m - j
                if (hp[at + hi] - hl[j + hi] - (hp[at] - hl[j]) * pw[hi]) % mod == 0:
                    break
                hi -= 1
                while lo < hi:
                    mid = (lo + hi + 1) // 2
                    if (hp[at + mid] - hl[j + mid] - (hp[at] - hl[j]) * pw[mid]) % mod == 0:
                        lo = mid
                    else:
                        hi = mid - 1
                j += lo
            if left == 0:
                good = False
                break
            left -= 1  # viz: blot
            j += 1
        if good:
            total += 1
            first = first or i + 1  # viz: good
    return total, first


def main():
    data = sys.stdin.read().split()
    k, w = int(data[2]), int(data[3])
    print(*blot_matches(data[4], data[5], k, w))


main()
