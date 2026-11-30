import sys


def reformat_date(s):
    # s is a date written as DD-MM-YYYY. Return the same date written as YYYY/MM/DD.
    # TODO: your code here
    return s


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        out.append(reformat_date(s))
    sys.stdout.write("\n".join(out) + "\n")


main()
