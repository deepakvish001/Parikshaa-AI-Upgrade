import sys


# Wrong: allows up to TWO letters with an odd count. With two odd letters no palindrome exists,
# but this puts the last odd letter in the middle and prints YES with a string that is not even
# the same letters: "ab" gives YES b instead of NO.
def smallest_palindrome(w):
    cnt = [0] * 26
    for ch in w:
        cnt[ord(ch) - 97] += 1
    odd = sum(1 for c in range(26) if cnt[c] % 2 == 1)
    if odd > 2:
        return ""
    left, mid = "", ""
    for c in range(26):
        if cnt[c] % 2 == 1:
            mid = chr(97 + c)
        left += chr(97 + c) * (cnt[c] // 2)
    return left + mid + left[::-1]


data = sys.stdin.read().split()
t = int(data[0])
res = []
for k in range(t):
    p = smallest_palindrome(data[1 + k])
    res.append("NO" if p == "" else "YES " + p)
print("\n".join(res))
