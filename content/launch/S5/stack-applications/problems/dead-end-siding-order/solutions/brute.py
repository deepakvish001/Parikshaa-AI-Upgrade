import sys

# Brute force: try every sequence of moves with a depth-first search over the states
# (next arriving coach, siding contents, how many have left). Exponential, but the
# search is cut as soon as a coach leaves out of order. Only for small tests.
sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    p = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    found = []

    def go(nxt, st, left, moves):
        if found:
            return
        if left == n:
            found.append("".join(moves))
            return
        if nxt <= n:
            st.append(nxt)
            moves.append("I")
            go(nxt + 1, st, left, moves)
            moves.pop()
            st.pop()
        if st and st[-1] == p[left]:
            c = st.pop()
            moves.append("O")
            go(nxt, st, left + 1, moves)
            moves.pop()
            st.append(c)

    go(1, [], 0, [])
    out.append(found[0] if found else "NO")
print("\n".join(out))
