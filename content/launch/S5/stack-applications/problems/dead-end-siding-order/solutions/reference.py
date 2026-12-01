import sys


def siding_moves(n, p):
    # Coaches 1..n arrive in order. 'I' moves the next arriving coach into the siding
    # (a stack); 'O' moves the coach at the open end of the siding out to the departure line.
    # p is the order the coaches must leave in. Return the moves, or None if it is impossible.
    st = []  # coaches in the siding; st[-1] is at the open end
    moves = []
    j = 0  # p[j] is the next coach that must leave
    for i in range(1, n + 1):
        st.append(i)
        moves.append("I")  # viz: push
        while st and st[-1] == p[j]:
            st.pop()
            moves.append("O")
            j += 1  # viz: pop
    if st:
        return None  # viz: stuck
    return "".join(moves)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        p = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        r = siding_moves(n, p)
        out.append("NO" if r is None else r)
    sys.stdout.write("\n".join(out) + "\n")


main()
