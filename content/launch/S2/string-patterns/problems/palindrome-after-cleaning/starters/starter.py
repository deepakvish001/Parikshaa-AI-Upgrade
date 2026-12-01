import sys


def is_clean_palindrome(line):
    # Return True if line reads the same both ways when you keep only letters and digits
    # and treat a capital and its small letter as equal. Spaces and punctuation are ignored.
    # TODO: your code here
    return False


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = []
    for k in range(t):
        line = lines[1 + k].rstrip("\r")
        out.append("YES" if is_clean_palindrome(line) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
