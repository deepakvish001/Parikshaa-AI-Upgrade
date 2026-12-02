import sys

# Bug: lets every letter use all w blanks on its own, (have + w) // need, and takes the smallest.
# The blanks are shared: a blank carved into an "a" cannot also be an "m".
data = sys.stdin.read().split()
name = data[0]
have = [int(x) for x in data[1:27]]
w = int(data[27])
need = [0] * 26
for ch in name:
    need[ord(ch) - 97] += 1
print(min((have[c] + w) // need[c] for c in range(26) if need[c]))
