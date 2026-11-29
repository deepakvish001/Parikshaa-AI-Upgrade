import sys

# Wrong: counts signs as "other" but skips spaces, so every space is lost.
s = sys.stdin.readline().rstrip("\r\n")
cnt = [0, 0, 0, 0]
for c in s:
    if "A" <= c <= "Z":
        cnt[0] += 1
    elif "a" <= c <= "z":
        cnt[1] += 1
    elif "0" <= c <= "9":
        cnt[2] += 1
    elif c != " ":
        cnt[3] += 1
print(" ".join(map(str, cnt)))
