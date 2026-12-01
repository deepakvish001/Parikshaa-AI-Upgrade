import sys

# Wrong: checks only that the tag reads the same backwards, so ABBA (B does not mirror)
# is called MIRROR instead of PALINDROME.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for w in data[1:t + 1]:
    i, j = 0, len(w) - 1
    ok = True
    while i < j:
        if w[i] != w[j]:
            ok = False
        i += 1
        j -= 1
    out.append("MIRROR" if ok else "NO")
print("\n".join(out))
