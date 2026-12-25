import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = data[1:n + 1]
    b = data[n + 1:2 * n + 1]
    count = longest = 0
    for left in range(n):
        diff = {}
        wrong = 0
        for right in range(left, n):
            for star, step in ((a[right], 1), (b[right], -1)):
                before = diff.get(star, 0)
                diff[star] = before + step
                if before == 0:
                    wrong += 1
                elif before + step == 0:
                    wrong -= 1
            if wrong == 0:
                count += 1
                longest = max(longest, right - left + 1)
    print(count, longest)


main()
