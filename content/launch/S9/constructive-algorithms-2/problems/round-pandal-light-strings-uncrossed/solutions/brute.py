import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    d = [int(x) for x in data[1:]]
    pairs = [(i, j) for i in range(n) for j in range(i + 1, n)]
    used = []

    def go(at):
        if not any(d):
            return True
        if at == len(pairs):
            return False
        i, j = pairs[at]
        if i and any(d[:i]):
            return False
        crosses = any(a < i < b < j or i < a < j < b for a, b, _ in used)
        most = 0 if crosses or len(used) == n else min(d[i], d[j])
        for t in range(most, -1, -1):
            if t:
                used.append((i, j, t))
                d[i] -= t
                d[j] -= t
            if go(at + 1):
                return True
            if t:
                used.pop()
                d[i] += t
                d[j] += t
        return False

    if sum(d) % 2 == 0 and go(0):
        print("YES")
        print(len(used))
        for i, j, t in used:
            print(i + 1, j + 1, t)
    else:
        print("NO")


main()
