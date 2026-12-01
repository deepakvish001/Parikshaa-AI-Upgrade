import sys


def stall_code(s):
    # last[c]: the last position of letter c. The stack holds the answer so far; a bigger letter on top
    # is thrown out for a smaller new letter only if a later copy of it is still coming.
    last = {}
    for i, c in enumerate(s):
        last[c] = i
    st = []
    used = set()
    for i, c in enumerate(s):
        if c in used:
            continue
        while st and st[-1] > c and last[st[-1]] > i:
            gone = st.pop()
            used.discard(gone)  # viz: pop
        st.append(c)
        used.add(c)  # viz: push
    return "".join(st)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    sys.stdout.write("\n".join(stall_code(data[1 + q]) for q in range(t)) + "\n")


main()
