import sys


def smallest_palindrome(w):
    # If the letters of w can be rearranged into a palindrome, return the smallest such
    # palindrome in dictionary order. If they cannot, return "".
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        p = smallest_palindrome(data[1 + k])
        out.append("NO" if p == "" else "YES " + p)
    sys.stdout.write("\n".join(out) + "\n")


main()
