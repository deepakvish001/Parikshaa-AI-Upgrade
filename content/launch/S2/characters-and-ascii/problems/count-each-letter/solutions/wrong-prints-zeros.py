import sys

# Wrong: prints all 26 boxes, so letters that never appear are printed with count 0.
s = sys.stdin.readline().strip()
cnt = [0] * 26
for c in s:
    cnt[ord(c) - ord("a")] += 1
out = []
for i in range(26):
    out.append(chr(ord("a") + i) + " " + str(cnt[i]))
print("\n".join(out))
