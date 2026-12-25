import sys


def after_presses(size, now, k):
    # Return the list of wheel values after k presses.
    result = now[:]
    carry = k
    for i in range(len(size) - 1, -1, -1):
        carry, result[i] = divmod(carry + result[i], size[i])  # viz: wheel
    if carry:
        result[-1] = (result[-1] + carry) % size[-1]
    return result


def main():
    if hasattr(sys, "set_int_max_str_digits"):
        sys.set_int_max_str_digits(0)
    data = sys.stdin.read().split()
    n = int(data[0])
    size = [int(x) for x in data[1:n + 1]]
    now = [int(x) for x in data[n + 1:2 * n + 1]]
    print(*after_presses(size, now, int(data[2 * n + 1])))


main()
