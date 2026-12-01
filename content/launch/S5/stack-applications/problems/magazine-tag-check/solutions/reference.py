import sys


def check_tags(tokens):
    # tokens are like "<poem>" (an opening tag) or "</poem>" (a closing tag).
    # Return "OK d" with d the deepest nesting, or "BAD i" with i the 1-based position of the
    # first mistake (len(tokens) + 1 if some tags are still open at the end).
    st = []  # names of the open tags; st[-1] is the newest
    depth = 0  # the deepest nesting seen so far
    for k, tok in enumerate(tokens):
        if tok[1] != "/":
            name = tok[1:-1]
            st.append(name)
            depth = max(depth, len(st))  # viz: open
        else:
            name = tok[2:-1]
            if not st or st[-1] != name:
                return f"BAD {k + 1}"  # viz: bad
            st.pop()  # viz: close
    if st:
        return f"BAD {len(tokens) + 1}"  # viz: left
    return f"OK {depth}"


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        m = int(data[pos])
        out.append(check_tags(data[pos + 1:pos + 1 + m]))
        pos += 1 + m
    sys.stdout.write("\n".join(out) + "\n")


main()
