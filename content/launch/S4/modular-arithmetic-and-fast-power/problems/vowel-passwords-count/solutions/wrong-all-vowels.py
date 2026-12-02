import sys

# Mistake: subtracts the wrong set. "Not at least 1 vowel" means "no vowel at all", which is
# 21^n (only consonants), not 5^n (only vowels).
M = 1000000007
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for i in range(q):
    n = int(data[1 + i])
    out.append(str((pow(26, n, M) - pow(5, n, M)) % M))
sys.stdout.write("\n".join(out) + "\n")
