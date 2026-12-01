import re
import sys

# Brute force: let a regular expression cut the word into (letter, number) pairs, then repeat each letter.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    pairs = re.findall(r"([a-z])([0-9]+)", data[1 + k])
    out.append("".join(ch * int(num) for ch, num in pairs))
print("\n".join(out))
