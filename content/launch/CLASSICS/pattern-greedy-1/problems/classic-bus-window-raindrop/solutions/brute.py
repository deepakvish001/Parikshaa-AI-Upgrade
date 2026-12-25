import sys


def main():
    data = sys.stdin.read().split()
    m, n = int(data[0]), int(data[1])
    drops = [int(x) for x in data[2:2 + n]]
    seen = set()

    def search(mask, weight):
        if mask == (1 << n) - 1:
            return True
        if mask in seen:
            return False
        seen.add(mask)
        for i in range(n):
            if not (mask >> i) & 1 and drops[i] <= weight:
                if search(mask | (1 << i), weight + drops[i]):
                    return True
        return False

    print("YES" if search(0, m) else "NO")


main()
