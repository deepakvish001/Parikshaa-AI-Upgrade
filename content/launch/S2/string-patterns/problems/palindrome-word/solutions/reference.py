import sys


def is_palindrome(w):
    # i walks in from the left, j from the right. They stop when they meet in the middle.
    i = 0
    j = len(w) - 1
    while i < j:
        same = w[i] == w[j]  # viz: compare
        if not same:
            return False
        i += 1
        j -= 1
    return True


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k].decode()
        answer = "YES" if is_palindrome(w) else "NO"
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
