import sys


def read_note(s):
    # Return the letters of the decoded note.
    partner = [-1] * len(s)
    stack = []
    for j in range(len(s)):
        if s[j] == "(":
            stack.append(j)
        elif s[j] == ")":
            i = stack.pop()
            partner[i], partner[j] = j, i  # viz: pair
    decoded = []
    i, step = 0, 1
    while i < len(s):
        if partner[i] >= 0:
            i = partner[i]  # viz: jump
            step = -step
        else:
            decoded.append(s[i])  # viz: take
        i += step
    return "".join(decoded)


def main():
    s = sys.stdin.read().strip()
    print(read_note(s))


main()
