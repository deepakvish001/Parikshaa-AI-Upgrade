import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rows = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]
    taken = []
    plan = ["1"] * n
    for i in sorted(range(n), key=lambda i: min(rows[i][:2])):
        d = rows[i][2]
        for s, mark in sorted([(rows[i][0], "1"), (rows[i][1], "2")]):
            if all(s + d <= a or b <= s for a, b in taken):
                taken.append((s, s + d))
                plan[i] = mark
                break
        else:
            print("NO")
            return
    print("YES")
    print("".join(plan))
    return
    for mask in range(1 << n):
        chosen = sorted((rows[i][mask >> i & 1], rows[i][mask >> i & 1] + rows[i][2]) for i in range(n))
        if all(chosen[i][1] <= chosen[i + 1][0] for i in range(n - 1)):
            print("YES")
            print("".join("2" if mask >> i & 1 else "1" for i in range(n)))
            return
    print("NO")


main()
