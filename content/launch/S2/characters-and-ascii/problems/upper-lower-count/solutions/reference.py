import sys


def group_of(c):
    # 0 = capital letter, 1 = small letter, 2 = digit, 3 = anything else (spaces too).
    if "A" <= c <= "Z":
        return 0
    if "a" <= c <= "z":
        return 1
    if "0" <= c <= "9":
        return 2
    return 3


def count_groups(s):
    cnt = [0, 0, 0, 0]
    for c in s:
        g = group_of(c)
        cnt[g] += 1  # viz: count
    return cnt


def main():
    s = sys.stdin.readline().rstrip("\r\n")
    cnt = count_groups(s)
    sys.stdout.write(" ".join(map(str, cnt)) + "\n")


main()
