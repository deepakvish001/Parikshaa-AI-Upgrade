import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:1 + n]]
    # The fixed shelf can only be the sorted copy: a non-decreasing order of the same prices is unique.
    s = sorted(p)  # viz: sorted
    wrong = []  # the 1-based places where the shelf and the copy differ
    for i in range(n):
        if p[i] != s[i]: wrong.append(i + 1)  # viz: look
    # 1 swap changes exactly 2 places, so it can fix the shelf only if exactly 2 places are wrong.
    if len(wrong) == 0:
        ans = "0 0"
    elif len(wrong) == 2:
        ans = f"{wrong[0]} {wrong[1]}"  # viz: pair
    else:
        ans = "-1"
    sys.stdout.write(ans + "\n")


main()
