import sys


def count_readings(L, R, D, T):
    # Return how many x in [L, R] have digitsum(x + D) - digitsum(x) == T.
    gap = sum(int(ch) for ch in str(D)) - T
    if gap < 0 or gap % 9 != 0 or gap // 9 > 19:
        return 0
    want = gap // 9

    def upto(limit):
        states = {(0, 0, 0): 1}
        dd, nn = D, limit
        for pos in range(19):
            add, top = dd % 10, nn % 10
            dd //= 10
            nn //= 10
            new = {}
            for (carry, used, over), ways in states.items():
                for digit in range(10):
                    out = 1 if digit + add + carry >= 10 else 0
                    more = used + out
                    if more > want:
                        continue
                    bigger = over if digit == top else (1 if digit > top else 0)
                    key = (out, more, bigger)
                    new[key] = new.get(key, 0) + ways
            states = new
        return sum(ways for (carry, used, over), ways in states.items() if used == want and not over)

    return upto(R) - upto(L - 1)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        lo, hi, d, t = [int(v) for v in data[1 + 4 * i:5 + 4 * i]]
        print(count_readings(lo, hi, d, t))  # viz: case


main()
