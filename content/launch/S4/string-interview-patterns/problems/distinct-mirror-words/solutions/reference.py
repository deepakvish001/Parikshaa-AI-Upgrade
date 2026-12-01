import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    # seen: every different mirror word found so far. It stays "closed": if a word of length 3 or more
    # is in seen, the word without its first and last letter is in seen too.
    seen = set()
    for c in range(2 * n - 1):
        # centre c: a letter (c even) or the gap between 2 letters (c odd)
        l = c // 2
        r = l + c % 2
        while l >= 0 and r < n and s[l] == s[r]:
            l -= 1
            r += 1
        l += 1
        r -= 1
        # s[l..r] is the longest mirror word at this centre (none when l > r).
        # Walk inwards; once a word is already in seen, all the shorter ones inside it are too.
        while l <= r:
            p = s[l:r + 1]
            if p in seen:
                break   # viz: old
            seen.add(p)   # viz: new
            l += 1
            r -= 1
    print(len(seen))


main()
