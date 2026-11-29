import sys

# Wrong: counts every character by its own code, so 'M' and 'm' go into different boxes
# and a letter written in both cases is split into two smaller counts.
s = sys.stdin.readline().rstrip("\r\n")
cnt = [0] * 128
for c in s:
    cnt[ord(c)] += 1
best = -1
best_count = 0
for code in range(128):
    ch = chr(code)
    if ("a" <= ch <= "z" or "A" <= ch <= "Z") and cnt[code] > best_count:
        best = code
        best_count = cnt[code]
print("NONE" if best == -1 else f"{chr(best).lower()} {best_count}")
