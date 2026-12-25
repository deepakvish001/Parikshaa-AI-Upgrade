import sys


def kth_token(keys, k):
    # Return the number on token k as a string.
    d = len(keys)
    shift = 0
    out = []
    while k > 0:
        k -= shift
        out.append(keys[k % d])  # viz: digit
        k //= d
    return "".join(reversed(out))


def main():
    keys, k = sys.stdin.read().split()
    print(kth_token(keys, int(k)))


main()
