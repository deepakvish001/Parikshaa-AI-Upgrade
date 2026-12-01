import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    # seen[p] = how many prefixes so far (the empty prefix included) have the XOR p
    seen = {0: 1}
    pre = 0
    ans = 0
    for i in range(n):
        pre ^= a[i]
        need = pre ^ x
        ans += seen.get(need, 0)
        seen[pre] = seen.get(pre, 0) + 1   # viz: step
    print(ans)


main()
