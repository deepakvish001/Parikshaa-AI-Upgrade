import sys


def lucky_code(q, l, r, s):
    # evening i takes stalls l[i], l[i] + 2^s[i], ... up to r[i]. Return the q XOR codes.
    def upto(m):
        if m < 0:
            return 0
        return (m, 1, m + 1, 0)[m % 4]

    codes = []
    for i in range(q):
        shift = s[i]
        count = ((r[i] - l[i]) >> shift) + 1
        first = l[i] >> shift
        high = upto(first + count - 1) ^ upto(first - 1)
        low = l[i] & ((1 << shift) - 1) if count % 2 == 1 else 0
        codes.append((high << shift) | low)  # viz: eve
    return codes


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    rest = [int(x) for x in data[1:]]
    print("\n".join(map(str, lucky_code(q, rest[0::3], rest[1::3], rest[2::3]))))


main()
