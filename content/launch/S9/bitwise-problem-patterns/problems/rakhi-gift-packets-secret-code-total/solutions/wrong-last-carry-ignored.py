import sys


def secret_codes(n, S, a):
    # a[i] is the old number of packet i + 1. Return (count of codes, smallest code or -1).
    top = min(30, max(max(a), S // n).bit_length())
    column = [sum(v >> b & 1 for v in a) for b in range(top)]  # viz: col
    states = {0: (1, 0)}
    for b in range(top):
        after = {}
        want = S >> b & 1
        for carry, (ways, smallest) in states.items():
            for one, add in ((0, column[b]), (1, n - column[b])):
                total = carry + add
                if total & 1 != want:
                    continue
                key = total >> 1  # viz: bit
                code = smallest | one << b
                old = after.get(key)
                if old is None:
                    after[key] = (ways, code)
                else:
                    after[key] = (old[0] + ways, min(old[1], code))
        states = after
    ways, smallest = 0, -1
    for count_, code in states.values():
        ways += count_
        smallest = code if smallest < 0 else min(smallest, code)
    return ways, smallest  # viz: done


def main():
    data = sys.stdin.read().split()
    n, S = int(data[0]), int(data[1])
    print(*secret_codes(n, S, [int(v) for v in data[2:]]))


main()
