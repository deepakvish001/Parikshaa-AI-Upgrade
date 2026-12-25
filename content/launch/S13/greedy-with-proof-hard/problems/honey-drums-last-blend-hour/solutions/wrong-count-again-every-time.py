import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, q = data[0], data[1]
    top = max(data[3::2])
    many = [0] * (top + 1)
    for i in range(q):
        kind, a = data[2 + 2 * i], data[3 + 2 * i]
        many[a] += 1 if kind == 1 else -1
        last = top
        while many[last] == 0:
            last -= 1
        carry = 0
        for h in range(last + 1):
            carry = (carry + k - 1) // k + many[h]
        hour = last
        while carry > 1:
            carry = (carry + k - 1) // k
            hour += 1
        print(hour)


main()
