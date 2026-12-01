import sys

# Brute force: read the house number as text. Its length is the number of digits,
# and each character is one digit. Raise each to that power with ** and add.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(1, t + 1):
    text = data[i]
    total = sum(int(ch) ** len(text) for ch in text)
    out.append("YES" if total == int(text) else "NO")
print("\n".join(out))
