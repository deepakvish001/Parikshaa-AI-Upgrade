import sys


def carts_left(carts):
    # st holds the carts that are safe so far, in road order (west to east).
    st = []
    for v in carts:
        alive = True
        # Only a west-moving cart (v < 0) can meet carts already on the stack,
        # and only those that move east (top > 0).
        while alive and v < 0 and st and st[-1] > 0:
            top = st[-1]
            if top < -v:
                st.pop()  # viz: east-out
            elif top == -v:
                st.pop()
                alive = False  # viz: both-out
            else:
                alive = False  # viz: west-out
        if alive:
            st.append(v)  # viz: push
    return st


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    carts = [int(x) for x in data[1:1 + n]]
    left = carts_left(carts)
    out = str(len(left)) + "\n"
    if left:
        out += " ".join(map(str, left)) + "\n"
    sys.stdout.write(out)


main()
