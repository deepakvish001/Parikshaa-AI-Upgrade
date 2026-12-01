import sys


def reverse_word(s):
    # Walk from the last index n - 1 down to index 0 and add each character to a new string.
    n = len(s)
    r = ""
    for i in range(n - 1, -1, -1):
        r += s[i]  # viz: take
    return r


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        answer = reverse_word(s)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
