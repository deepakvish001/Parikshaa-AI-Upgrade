import sys

# For every closer, the opener it needs.
MATCH = {")": "(", "]": "[", "}": "{", ">": "<"}


def longest_balanced_prefix(s):
    st = []  # openers that are still waiting for their closer; st[-1] is the newest
    best = 0  # the longest balanced prefix found so far
    for i, c in enumerate(s):
        if c not in MATCH:
            st.append(c)  # viz: push
        else:
            if not st or st[-1] != MATCH[c]:
                break  # viz: fail
            st.pop()  # viz: pop
            if not st:
                best = i + 1  # viz: whole
    return best


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(str(longest_balanced_prefix(data[1 + q].decode())))
    sys.stdout.write("\n".join(out) + "\n")


main()
