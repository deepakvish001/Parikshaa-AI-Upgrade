import sys


def convoys(D, tractors):
    # tractors: list of (position, speed). Go from the back of the road to the front.
    # st holds the convoys formed so far behind the current tractor, as (dist, speed, size):
    # the convoy's leader would reach the mandi at time dist / speed. From the bottom of the
    # stack to the top these times strictly fall, and the top is the convoy nearest the front.
    st = []
    for p, v in sorted(tractors):
        d = D - p
        size = 1
        # A convoy right behind with time <= d / v catches this tractor (at the mandi at the latest).
        # Compare the fractions without division: db / vb <= d / v  <=>  db * v <= d * vb.
        while st and st[-1][0] * v <= d * st[-1][1]:
            size += st[-1][2]
            st.pop()  # viz: merge
        st.append((d, v, size))  # viz: push
    # The top of the stack is the front convoy: it arrives first.
    return [c[2] for c in reversed(st)]


def main():
    data = sys.stdin.buffer.read().split()
    n, D = int(data[0]), int(data[1])
    tractors = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    sizes = convoys(D, tractors)
    sys.stdout.write(str(len(sizes)) + "\n" + " ".join(map(str, sizes)) + "\n")


main()
