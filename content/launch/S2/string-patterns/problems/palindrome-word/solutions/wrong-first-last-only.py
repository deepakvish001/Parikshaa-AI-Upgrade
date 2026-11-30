import sys


# Wrong: compares only the first and the last letter, so amla (a ... a) is called a palindrome.
def is_palindrome(w):
    return w[0] == w[-1]


data = sys.stdin.read().split()
t = int(data[0])
out = []
for w in data[1:1 + t]:
    out.append("YES" if is_palindrome(w) else "NO")
print("\n".join(out))
