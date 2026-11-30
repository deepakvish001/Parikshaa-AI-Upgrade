import sys


def kth_char(s, k):
    # Walk the pairs without ever writing the long word. For each pair read the letter and
    # its number (j moves over the digits: num = num * 10 + digit). If k <= num, the k-th letter
    # is inside this pair. Otherwise these num letters come before it: k -= num, next pair.
    # Numbers go up to 10^9 and k up to 10^14, so C++ and Java need 64-bit integers.
    n = len(s)
    i = 0
    while i < n:
        ch = s[i]
        j = i + 1
        num = 0
        while j < n and "0" <= s[j] <= "9":
            num = num * 10 + (ord(s[j]) - ord("0"))
            j += 1
        if k <= num:  # viz: pair
            return ch
        k -= num
        i = j
    return "?"


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        s = data[1 + 2 * q]
        k = int(data[2 + 2 * q])
        answer = kth_char(s, k)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
