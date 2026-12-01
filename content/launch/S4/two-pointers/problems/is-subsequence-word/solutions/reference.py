import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s, p = data[1 + 2 * k], data[2 + 2 * k]
        # i walks the sign s, j walks the word p. A letter of s is used at most once:
        # i moves on every step, j only when s[i] is the letter p needs next.
        i, j = 0, 0
        while i < len(s) and j < len(p):
            if s[i] == p[j]:
                j += 1  # viz: match
            i += 1
        verdict = "YES" if j == len(p) else "NO"  # viz: verdict
        out.append(verdict)
    sys.stdout.write("\n".join(out) + "\n")


main()
