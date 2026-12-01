import sys


def is_plain_int32(tok):
    # TODO: return True if tok is a valid 32-bit signed integer written plainly.
    return False


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = ["YES" if is_plain_int32(tok) else "NO" for tok in data[1:1 + t]]
    sys.stdout.write("\n".join(out) + "\n")


main()
