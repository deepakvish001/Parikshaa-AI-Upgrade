import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # cnt[v] = how many cards before card i have code v. Python ints never overflow.
    cnt = {}
    ans = 0
    for i in range(n):
        x = a[i]
        need = k - x
        # Look first: card i pairs with every earlier card whose code is k - x ...
        ans += cnt.get(need, 0)  # viz: look
        # ... then add: card i becomes an earlier card for the cards after it.
        cnt[x] = cnt.get(x, 0) + 1  # viz: add
    sys.stdout.write(f"{ans}\n")


main()
