import sys


def reformat_date(s):
    # s is DD-MM-YYYY: day at indexes 0-1, month at 3-4, year at 6-9.
    # A Python slice s[i:j] stops before index j.
    day = s[0:2]
    month = s[3:5]
    year = s[6:10]  # viz: cut
    return year + "/" + month + "/" + day


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        answer = reformat_date(s)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
