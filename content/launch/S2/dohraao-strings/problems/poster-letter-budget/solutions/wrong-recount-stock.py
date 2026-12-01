import sys

# Wrong (too slow): for every letter of every poster it walks the whole stock again to count that
# letter. With a stock of 2*10^5 letters and posters of 5*10^5 letters in all, that is about 10^11 steps.
lines = sys.stdin.read().split("\n")
stock = lines[0].strip()
t = int(lines[1])
out = []
for k in range(t):
    poster = lines[2 + k]
    used = [0] * 26
    extra = 0
    for c in poster:
        if c == " ":
            continue
        have = 0
        for s in stock:
            if s == c:
                have += 1
        i = ord(c) - ord("a")
        used[i] += 1
        if used[i] > have:
            extra += 1
    out.append("YES" if extra == 0 else "NO " + str(extra))
print("\n".join(out))
