import sys


def check_password(p):
    # Return "STRONG", or the first rule that fails, in this order:
    # "SHORT", "NO_UPPER", "NO_LOWER", "NO_DIGIT", "NO_SPECIAL".
    # Only the 8 symbols !@#$%^&* count as special.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        p = data[1 + k].decode()
        out.append(check_password(p))
    sys.stdout.write("\n".join(out) + "\n")


main()
