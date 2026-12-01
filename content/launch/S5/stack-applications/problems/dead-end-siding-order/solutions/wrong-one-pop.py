import sys

# Wrong: after each coach goes in, it lets at most ONE coach leave (an "if" instead of a
# "while"). When several coaches are ready to leave one after another, the later ones
# stay stuck in the siding, and a possible order is reported as NO.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    p = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    st, moves, j = [], [], 0
    for i in range(1, n + 1):
        st.append(i)
        moves.append("I")
        if st and st[-1] == p[j]:
            st.pop()
            moves.append("O")
            j += 1
    out.append("NO" if st else "".join(moves))
print("\n".join(out))
