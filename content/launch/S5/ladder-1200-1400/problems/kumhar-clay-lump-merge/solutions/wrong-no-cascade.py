import sys

# Bug: kneads the new lump with the one before it at most once. After 4 4 is kneaded into 8, an 8
# just before it must be kneaded too, but this code never looks again.
data = sys.stdin.buffer.read().split()
n = int(data[0])
st = []
for v in data[1:1 + n]:
    x = int(v)
    if st and st[-1] == x:
        st[-1] = x * 2
    else:
        st.append(x)
print(len(st))
print(" ".join(map(str, st)))
