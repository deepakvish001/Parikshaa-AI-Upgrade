import sys


def fewest_wrong(a, b, c):
    i = j = bad = 0
    for z in c:
        if i < len(a) and (a[i] == z or j == len(b)):
            bad += a[i] != z
            i += 1
        elif b[j] == z or i == len(a):
            bad += b[j] != z
            j += 1
        else:
            bad += 1
            i += 1
    return bad
    m = len(b)
    row = [0] * (m + 1)
    for j in range(1, m + 1):
        row[j] = row[j - 1] + (b[j - 1] != c[j - 1])
    for i in range(1, len(a) + 1):
        x = a[i - 1]
        row[0] += x != c[i - 1]
        for j in range(1, m + 1):
            z = c[i + j - 1]
            up = row[j] + (x != z)
            left = row[j - 1] + (b[j - 1] != z)
            row[j] = up if up < left else left
        done = row[m]  # viz: row
    return row[m]


def main():
    a, b, c = sys.stdin.read().split()
    print(fewest_wrong(a, b, c))


main()
