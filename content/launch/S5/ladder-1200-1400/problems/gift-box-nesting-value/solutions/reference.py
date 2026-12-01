import sys

MOD = 1_000_000_007


def box_value(s):
    # st[k] is the value collected so far inside the k-th box that is still open;
    # st[0] is the table itself (the whole row of outer boxes).
    st = [0]
    for i, ch in enumerate(s):
        if ch == "(":
            st.append(0)  # viz: open
        else:
            inside = st.pop()
            if s[i - 1] == "(":
                val = 1  # an empty box: worth 1 rupee
            else:
                val = 2 * inside % MOD  # a box with things in it: twice what is inside
            st[-1] = (st[-1] + val) % MOD  # viz: close
    return st[0]


def main():
    s = sys.stdin.read().split()[0]
    sys.stdout.write(str(box_value(s)) + "\n")


main()
