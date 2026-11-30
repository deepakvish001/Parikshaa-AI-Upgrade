import sys


def with_commas(x):
    # Return x with a comma before every group of 3 digits, counted from the right:
    # 1234567 gives "1,234,567" and -1000 gives "-1,000". Start from the digits of str(x).
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        x = int(data[1 + k])
        out.append(with_commas(x))
    sys.stdout.write("\n".join(out) + "\n")


main()
