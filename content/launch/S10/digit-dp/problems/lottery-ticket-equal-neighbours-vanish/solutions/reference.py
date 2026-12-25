import sys


MOD = 1000000007


def count_vanishing(lo, hi):
    # lo and hi are strings of digits. Return the count modulo MOD.
    longest = len(hi)
    g = [[1] + [0] * (longest + 1)]
    for r in range(1, longest + 1):
        last = g[-1]
        row = [10 * last[1] % MOD]
        row += [(9 * up + down) % MOD for up, down in zip(last[2:], last)]
        row.append(0)
        g.append(row)

    def walk(n):
        # (vanishing tickets below n, whether n itself vanishes)
        size = len(n)
        total = 0
        for length in range(2, size, 2):
            total += 9 * g[length - 1][1]
        if size % 2:
            return total % MOD, 0
        stack = []
        for i, ch in enumerate(n):
            add = 0
            for d in range(1 if i == 0 else 0, int(ch)):
                h = len(stack)
                add += g[size - 1 - i][h - 1 if stack and stack[-1] == d else h + 1]
            total += add  # viz: digit
            if stack and stack[-1] == int(ch):
                stack.pop()
            else:
                stack.append(int(ch))
        return total % MOD, 0 if stack else 1

    below_hi, hi_itself = walk(hi)
    below_lo, _ = walk(lo)
    return (below_hi + hi_itself - below_lo) % MOD


def main():
    lo, hi = sys.stdin.read().split()
    print(count_vanishing(lo, hi))


main()
