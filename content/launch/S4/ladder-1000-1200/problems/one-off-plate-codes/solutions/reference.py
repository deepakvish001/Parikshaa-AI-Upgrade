import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, L = int(data[0]), int(data[1])
    codes = [x.decode() for x in data[2:2 + n]]
    # 2 codes differ in exactly 1 place p exactly when they match after place p is hidden, and
    # they are not equal. Equal codes match with any place hidden, so they are counted L times.
    total = 0
    for p in range(L):
        cnt = {}
        for c in codes:
            key = c[:p] + "*" + c[p + 1:]
            cnt[key] = cnt.get(key, 0) + 1
        pairs_here = sum(k * (k - 1) // 2 for k in cnt.values())
        total += pairs_here  # viz: hide
    same = {}
    for c in codes:
        same[c] = same.get(c, 0) + 1
    eqpairs = sum(k * (k - 1) // 2 for k in same.values())
    ans = total - L * eqpairs  # viz: dups
    sys.stdout.write(str(ans) + "\n")  # viz: answer


main()
