import sys


def smallest_palindrome(w):
    # Count the letters in 26 boxes. A palindrome pairs every letter with its mirror, so at
    # most one letter may have an odd count (it goes in the middle). If more are odd, return "".
    # The smallest palindrome puts the small letters first: the left half is a..z, each letter
    # cnt // 2 times, then the odd letter, then the left half reversed.
    cnt = [0] * 26
    for ch in w:
        cnt[ord(ch) - ord("a")] += 1
    odd = 0
    for c in range(26):
        if cnt[c] % 2 == 1:
            odd += 1
    if odd > 1:
        return ""
    left = ""
    mid = ""
    for c in range(26):
        if cnt[c] % 2 == 1:
            mid = chr(ord("a") + c)  # viz: middle
        half = cnt[c] // 2
        if half > 0:
            left += chr(ord("a") + c) * half  # viz: half
    return left + mid + left[::-1]


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k]
        p = smallest_palindrome(w)
        answer = "NO" if p == "" else "YES " + p
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
