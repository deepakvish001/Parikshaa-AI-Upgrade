import sys


def set_bells(n, a, b):
    # a[i], b[i]: the two settings of bell i + 1. Return (count, setting), or None when Meera cannot win.
    basis = [0] * 61
    owner = [-1] * 61
    need = 0
    for x in a:
        need ^= x
    rank = 0
    for i in range(n - 1, -1, -1):
        x = a[i] ^ b[i]
        while x:
            p = x.bit_length()
            if not basis[p]:
                basis[p] = x
                owner[p] = i
                rank += 1  # viz: insert
                break
            x ^= basis[p]

    def reachable(x, start):
        while x:
            p = x.bit_length()
            if owner[p] < start:
                return False
            x ^= basis[p]
        return True

    if not reachable(need, 0):
        return None
    letters = []
    for i in range(n):
        if reachable(need, i + 1):
            letters.append("A")  # viz: keep
        else:
            need ^= a[i] ^ b[i]
            letters.append("B")  # viz: swap
    return pow(2, sum(x == y for x, y in zip(a, b)), 1000000007), "".join(letters)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    answer = set_bells(data[0], data[1::2], data[2::2])
    if answer is None:
        print(-1)
    else:
        print(answer[0])
        print(answer[1])


main()
