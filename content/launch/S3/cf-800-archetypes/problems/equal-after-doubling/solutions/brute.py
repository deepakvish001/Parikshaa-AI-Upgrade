import sys

# Every common final value must be reachable from a[0], so it is a[0] * 2^k. Try k from
# 0 to 64 and, for each target at least as big as every number, double every number
# step by step and count the moves. A target past 2^64 would only cost more.


def best(a):
    ans = -1
    for k in range(65):
        target = a[0] << k
        if target < max(a):
            continue
        moves = 0
        ok = True
        for v in a:
            while v < target:
                v *= 2
                moves += 1
            if v != target:
                ok = False
                break
        if ok and (ans == -1 or moves < ans):
            ans = moves
    return ans


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        if n > 50:
            sys.exit("brute: n is too big")
        out.append(str(best(a)))
    print("\n".join(out))


main()
