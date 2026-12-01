import sys


def is_anagram(a, b):
    # Return True if a and b use the same letters, each the same number of times, in any order.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        out.append("YES" if is_anagram(a, b) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
