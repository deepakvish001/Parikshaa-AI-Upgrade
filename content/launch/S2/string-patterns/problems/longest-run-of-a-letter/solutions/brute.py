import sys

# Brute force: try every index as the start of a run, walk forward while the letter stays the same,
# and keep the longest with a strict > so the first one wins a tie.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    w = data[1 + k]
    best_len, best_ch = 0, ""
    for start in range(len(w)):
        end = start
        while end + 1 < len(w) and w[end + 1] == w[start]:
            end += 1
        if end - start + 1 > best_len:
            best_len, best_ch = end - start + 1, w[start]
    out.append(best_ch + " " + str(best_len))
print("\n".join(out))
