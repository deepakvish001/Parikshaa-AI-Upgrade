import sys


def can_win(m, target):
    # Return True if the first player can force a win.
    if m * (m + 1) // 2 < target:
        return False
    memo = {}
    full = (1 << m) - 1

    def win(used, need):
        free = full ^ used
        # the highest free bit is the largest token left
        res = free.bit_length() >= need
        while free and not res:
            bit = free & -free
            free ^= bit
            after = used | bit
            other = memo.get(need - bit.bit_length())
            if other is None:
                other = win(after, need - bit.bit_length())
            res = not other
        memo[need] = res
        return res

    return win(0, target)


def main():
    m, target = map(int, sys.stdin.read().split())
    print("YES" if can_win(m, target) else "NO")


main()
