import sys


def codes(s):
    last = {}
    out = []
    for i, ch in enumerate(s):
        if ch.isdigit():
            out.append(-1 - int(ch))
        else:
            out.append(i - last[ch] if ch in last else 0)
            last[ch] = i
    return out


def find_slogan(p, t):
    # Return (number of places, 1-based start of the first one or -1).
    pat = codes(p)
    text = codes(t)
    m = len(pat)
    fail = [0] * (m + 1)
    k = 0
    for i in range(1, m):
        v = pat[i]
        while k > 0 and pat[k] != (v if v <= k else 0):
            k = fail[k]
        if pat[k] == (v if v <= k else 0):
            k += 1
        fail[i + 1] = k
    count, first, k = 0, -1, 0
    for i in range(len(text)):
        v = text[i]  # viz: read
        while k > 0 and pat[k] != (v if v <= k else 0):
            k = fail[k]
        if pat[k] == (v if v <= k else 0):
            k += 1
        if k == m:
            count += 1
            if first < 0:
                first = i - m + 2
            k = fail[k]
    return count, first


def main():
    p, t = sys.stdin.read().split()
    print(*find_slogan(p, t))


main()
