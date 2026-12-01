import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = sorted(int(t) for t in data[2:2 + n])   # stick lengths, shortest first
    xs = [int(t) for t in data[2 + n:2 + n + q]]
    order = sorted(range(q), key=lambda k: xs[k])   # customers by limit, smallest first
    ans = [0] * q
    best = 0   # the largest perimeter using only the sticks a[0..j-1]
    j = 0      # a[0..j-1] are the sticks that fit under the current limit
    for k in order:
        x = xs[k]
        while j < n and a[j] <= x:
            # a[j] is the longest stick so far; its best partners are its 2 neighbours below
            if j >= 2 and a[j - 2] + a[j - 1] > a[j]:
                best = a[j - 2] + a[j - 1] + a[j]
            j += 1   # viz: add
        ans[k] = best   # viz: answer
    sys.stdout.write("\n".join(map(str, ans)) + "\n")


main()
