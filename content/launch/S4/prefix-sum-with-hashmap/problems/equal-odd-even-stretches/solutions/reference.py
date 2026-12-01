import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] + [int(x) for x in data[1:1 + n]]   # a[1..n]; a[0] is not a reading
    # bal = (odd readings) - (even readings) among a[1..i]; a stretch is balanced when the
    # balance before it equals the balance after it.
    # cnt[b] = how many earlier balances bal[0..i-1] equal b; bal[0] = 0 gives {0: 1}
    cnt = {0: 1}
    bal = 0
    ans = 0
    for i in range(1, n + 1):
        bal += 1 if a[i] % 2 != 0 else -1   # odd: +1, even: -1 (-7 is odd too)
        c = cnt.get(bal, 0)
        ans += c   # viz: count
        cnt[bal] = c + 1
    sys.stdout.write(f"{ans}\n")


main()
