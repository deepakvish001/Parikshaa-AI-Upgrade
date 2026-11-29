import sys


def check_pnr(s):
    # The rules are checked in the order of the statement: length, then digits, then the checksum.
    if len(s) != 10:
        return "LENGTH"
    for c in s:
        if not ("0" <= c <= "9"):
            return "NOT_DIGITS"
    total = 0
    for k in range(9):
        total += ord(s[k]) - ord("0")
    if total % 10 != ord(s[9]) - ord("0"):  # viz: sum
        return "CHECKSUM"
    return "VALID"


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        s = data[k]
        verdict = check_pnr(s)
        out.append(verdict)  # viz: verdict
    sys.stdout.write("\n".join(out) + "\n")


main()
