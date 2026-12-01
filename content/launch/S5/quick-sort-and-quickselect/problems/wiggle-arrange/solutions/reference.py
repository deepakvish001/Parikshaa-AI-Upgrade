import random
import sys

sys.setrecursionlimit(10000)


def quick_sort3(a):
    # Return a sorted copy of a: random pivot, three-way split (< v, == v, > v).
    # The equal block is never sorted again, so equal weights cannot slow it down.
    if len(a) <= 1:
        return a
    v = a[random.randrange(len(a))]
    less = [x for x in a if x < v]
    equal = [x for x in a if x == v]
    more = [x for x in a if x > v]
    return quick_sort3(less) + equal + quick_sort3(more)


def wave_order(a):
    # Return the shop rule's line for the weights a, or [] if it is not a wave.
    # When the rule's line is not a wave, no line is (proved in the editorial).
    s = quick_sort3(a)
    n = len(s)
    m = (n + 1) // 2  # the light half s[0..m-1] goes to the even places
    b = [0] * n
    for i in range(n):
        if i % 2 == 0:
            b[i] = s[m - 1 - i // 2]  # viz: valley
        else:
            b[i] = s[n - 1 - i // 2]  # viz: peak
    for i in range(n - 1):
        ok = b[i] < b[i + 1] if i % 2 == 0 else b[i] > b[i + 1]
        if not ok:
            return []  # viz: bad
    return b


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        b = wave_order(a)
        out.append(" ".join(map(str, b)) if b else "-1")
    sys.stdout.write("\n".join(out) + "\n")


main()
