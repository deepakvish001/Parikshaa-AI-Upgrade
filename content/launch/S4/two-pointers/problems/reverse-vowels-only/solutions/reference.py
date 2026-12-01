import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = list(data[1].decode())
    vowels = set("aeiouAEIOU")  # both cases count
    # l walks right from the start, r walks left from the end. Each pair of vowels they stop on swaps.
    l, r = 0, n - 1
    while l < r:
        if s[l] not in vowels:
            l += 1  # viz: skip-left
        elif s[r] not in vowels:
            r -= 1  # viz: skip-right
        else:
            s[l], s[r] = s[r], s[l]  # viz: swap
            l += 1
            r -= 1
    sys.stdout.write("".join(s) + "\n")


main()
