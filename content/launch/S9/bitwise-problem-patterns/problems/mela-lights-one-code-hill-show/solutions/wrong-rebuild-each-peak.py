import sys


def hill_code(n, a):
    # a[i] is the brightness of bulb i. Return the smallest code x, or -1.
    bits, want = [], []
    for i in range(n - 1):
        differ = a[i] ^ a[i + 1]
        if differ == 0:
            return -1
        bit = 1 << (differ.bit_length() - 1)
        bits.append(bit)
        want.append(a[i] & bit)
    after = [(0, 0)] * n
    one = zero = 0
    for i in range(n - 2, -1, -1):
        if want[i]:
            zero |= bits[i]
        else:
            one |= bits[i]
        after[i] = (one, zero)
    best = -1
    one = zero = 0
    for peak in range(n):
        one = zero = 0
        for i in range(peak):
            if want[i]:
                one |= bits[i]
            else:
                zero |= bits[i]
        ones = one | after[peak][0]
        if ones & (zero | after[peak][1]) == 0 and (best < 0 or ones < best):  # viz: peak
            best = ones
        if peak < n - 1:
            if want[peak]:
                one |= bits[peak]
            else:
                zero |= bits[peak]
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(hill_code(n, [int(t) for t in data[1:]]))


main()
