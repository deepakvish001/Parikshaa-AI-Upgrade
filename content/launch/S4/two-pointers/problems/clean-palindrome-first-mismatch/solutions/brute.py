import sys

# Plainly correct: build the cleaned copy (small letters and digits) together with the place of
# each kept character, then compare cleaned[k] with cleaned[m - 1 - k] for k = 0, 1, ...
lines = sys.stdin.read().split("\n")
t = int(lines[0])
for i in range(1, t + 1):
    s = lines[i].rstrip("\r")
    kept = [(c.lower(), p) for p, c in enumerate(s) if c.isalnum()]
    m = len(kept)
    answer = "YES"
    for k in range(m // 2):
        if kept[k][0] != kept[m - 1 - k][0]:
            answer = f"NO {kept[k][1] + 1} {kept[m - 1 - k][1] + 1}"
            break
    print(answer)
