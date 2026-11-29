import sys


def same_word(a, b):
    # In Python, == compares the text of two strings, letter by letter.
    return a == b


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a = data[1 + 2 * k].decode()
        b = data[2 + 2 * k].decode()
        same = same_word(a, b)  # viz: check
        answer = "SAME" if same else "DIFFERENT"
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
