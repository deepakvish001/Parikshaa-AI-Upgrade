import sys


def digit_info(n):
    # Return "<how many digits n has> <the sum of its digits>", like "4 10" for 2026.
    # 0 has one digit. Tip: str(n) writes n as text, one character per digit.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        out.append(digit_info(int(data[1 + k])))
    sys.stdout.write("\n".join(out) + "\n")


main()
