import sys


def main():
    s, t = sys.stdin.read().split()
    abc = "abcdefghijklmnopqrstuvwxyz"
    if s == t:
        print("SAME")
    elif any(s[:i] + c + s[i + 1:] == t for i in range(len(s)) for c in abc):
        print("CHANGE")
    elif any(s[:i] + c + s[i:] == t for i in range(len(s) + 1) for c in abc):
        print("ADD")
    elif any(s[:i] + s[i + 1:] == t for i in range(len(s))):
        print("REMOVE")
    else:
        print("NO")


main()
