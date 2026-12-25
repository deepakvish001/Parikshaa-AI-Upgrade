import sys


def least_minutes(a, t, b, s):
    # jar i holds a[i] grams and has width t[i]; powder j has b[j] grams and fineness s[j].
    powder = sum(b)
    spare = sum(a) - powder  # room left when all powder is in the jars
    if spare < 0:
        return -1
    jars = sorted(range(len(a)), key=lambda i: a[i] / t[i], reverse=True)
    order = sorted(range(len(b)), key=lambda j: b[j] / s[j])
    k = 1
    held = width = 0  # the chosen jars: total size and total width
    done, fine = 0, sum(s)  # powders before j are taken fully; fine = sum of s from j on
    j = 0
    for i in jars:
        held += a[i]
        need = held - spare  # the chosen jars must take at least this much
        width += t[i]  # viz: jar
        if need > 0:
            x = order[j]
            while (need - done) * s[x] > fine * b[x]:
                done += b[x]
                fine -= s[x]
                j += 1
                x = order[j]
            least = -(-(need - done) // (fine * width))
            if least > k:
                k = least
    return k


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[0], data[1]
    cut = 2 + 2 * n
    print(least_minutes(data[2:cut:2], data[3:cut:2], data[cut::2], data[cut + 1::2]))


main()
