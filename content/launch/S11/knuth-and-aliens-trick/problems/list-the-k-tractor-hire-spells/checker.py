def main():
    import sys

    data = open(sys.argv[1]).read().split()
    n, k, lo, hi = (int(v) for v in data[:4])
    a = [int(v) for v in data[4 : 4 + n]]
    want = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()

    def reject(why):
        print(why)
        sys.exit(1)

    if k * lo > n:
        if got != ["-1"]:
            reject("k spells do not fit, so only -1 is right")
        return
    if len(got) != 1 + 2 * k:
        reject("expected the total and k spells")
    try:
        values = [int(v) for v in got]
    except ValueError:
        reject("not a number")
    prefix = [0]
    for v in a:
        prefix.append(prefix[-1] + v)
    total, end = 0, 0
    for i in range(k):
        first, last = values[1 + 2 * i], values[2 + 2 * i]
        if not (end < first <= last <= n):
            reject("spells must be inside the days, in order and apart")
        if not lo <= last - first + 1 <= hi:
            reject("a spell has a wrong length")
        total += prefix[last] - prefix[first - 1]
        end = last
    if total != values[0]:
        reject("the total is not the sum of the spells")
    if total != int(want[0]):
        reject("the total is not the largest" if total < int(want[0]) else "better than the expected total")


main()
