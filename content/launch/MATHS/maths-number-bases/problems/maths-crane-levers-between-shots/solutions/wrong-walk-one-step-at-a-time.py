import sys


def main():
    data = sys.stdin.read().split()
    b, n = int(data[0]), int(data[1])
    levers = [0] * 64
    now = 0
    total = 0
    for v in data[2:2 + n]:
        target = int(v)
        before = levers[:]
        while now != target:
            step = 1 if target > now else -1
            now += step
            carry = step
            i = 0
            while carry:
                s = levers[i] + carry
                levers[i] = s % b
                carry = -(s // b)
                i += 1
        total += sum(abs(a - c) for a, c in zip(before, levers))
    print(total)


main()
