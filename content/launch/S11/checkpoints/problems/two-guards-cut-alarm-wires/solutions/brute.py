import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    wires = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n - 1)]
    memo = {}

    def hanging(mask):
        seen = {1}
        kept = 0
        changed = True
        while changed:
            changed = False
            for i, (a, b) in enumerate(wires):
                if mask >> i & 1 and not kept >> i & 1 and (a in seen or b in seen):
                    kept |= 1 << i
                    seen.add(a)
                    seen.add(b)
                    changed = True
        return kept

    def wins(mask):
        if mask not in memo:
            memo[mask] = any(mask >> i & 1 and not wins(hanging(mask & ~(1 << i))) for i in range(n - 1))
        return memo[mask]

    full = (1 << (n - 1)) - 1
    print(sum(1 for i in range(n - 1) if not wins(hanging(full & ~(1 << i)))))


main()
