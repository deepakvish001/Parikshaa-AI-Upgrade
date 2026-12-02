import sys

# Mistake: for every count shared by several colours, removes just 1 kite from each extra colour,
# as if 1 step down always found a free count. With counts 2 2 2 the second colour goes to 1, but the
# third one also lands on 1, so 2 more kites must go. This prints 2 instead of 3.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for case in range(t):
    s = data[1 + case]
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    same = {}
    for c in freq.values():
        same[c] = same.get(c, 0) + 1
    out.append(str(sum(k - 1 for k in same.values())))
print("\n".join(out))
