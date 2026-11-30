import sys


def is_palindrome(w):
    # Return True if w reads the same from left to right and from right to left.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k].decode()
        out.append("YES" if is_palindrome(w) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
