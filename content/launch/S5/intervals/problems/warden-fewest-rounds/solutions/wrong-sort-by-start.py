import sys

# Wrong: sorts by the arrival minute l and makes a round at the r of the first unseen student.
# A student who arrives early but stays long sets the round too late, and a short visitor in between is missed.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    st = []
    for _ in range(n):
        st.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    st.sort()
    last = 0
    rounds = 0
    for l, r in st:
        if l <= last:
            continue
        last = r
        rounds += 1
    out.append(str(rounds))
print("\n".join(out))
