import sys


def check(s):
    # Keep letters and digits only, compare them without case. Positions printed are 1-based
    # places in the original line, spaces and punctuation included.
    l, r = 0, len(s) - 1
    while l < r:
        if not s[l].isalnum():
            l += 1  # viz: skip-left
        elif not s[r].isalnum():
            r -= 1  # viz: skip-right
        else:
            a, b = s[l].lower(), s[r].lower()  # viz: compare
            if a != b:
                return f"NO {l + 1} {r + 1}"
            l += 1
            r -= 1
    return "YES"


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = [check(lines[i].rstrip("\r")) for i in range(1, t + 1)]
    sys.stdout.write("\n".join(out) + "\n")


main()
