import sys
import random


def check_log(log, queries):
    # queries is a list of (l, r, p), positions from 1. Return a list of True or False.
    mod = (1 << 61) - 1
    base = random.randrange(300, mod - 1)
    n = len(log)
    h = [0] * (n + 1)
    pw = [1] * (n + 1)
    for i, ch in enumerate(log):
        h[i + 1] = (h[i] * base + ord(ch)) % mod
        pw[i + 1] = pw[i] * base % mod

    def next_bad(i, end, p):
        # first position in [i, end) whose letter differs from the one p later, else end
        if i >= end:
            return end
        if log[i] != log[i + p]:
            return i
        low, high = 1, end - i
        while low < high:
            mid = (low + high + 1) // 2
            j = i + p
            if (h[i + mid] - h[i] * pw[mid] - h[j + mid] + h[j] * pw[mid]) % mod == 0:
                low = mid
            else:
                high = mid - 1
        return i + low

    answers = []
    for l, r, p in queries:
        start, end = l - 1, r - p
        bad = []
        at = start
        while len(bad) < 3:
            at = next_bad(at, end, p)  # viz: seek
            if at >= end:
                break
            bad.append(at)
            at += 1
        if not bad:
            ok = True
        elif len(bad) == 1:
            i = bad[0]
            ok = i - p < start or i + 2 * p >= r
        elif len(bad) == 2:
            i = bad[0]
            ok = bad[1] == i + p and log[i] == log[i + 2 * p]
        else:
            ok = False
        answers.append(ok)
    return answers


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    log = data[2]
    queries = [(int(data[3 + 3 * k]), int(data[4 + 3 * k]), int(data[5 + 3 * k])) for k in range(q)]
    print("\n".join("YES" if ok else "NO" for ok in check_log(log, queries)))


main()
