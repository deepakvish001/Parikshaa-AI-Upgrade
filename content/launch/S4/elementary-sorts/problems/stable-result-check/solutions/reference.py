import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    key = [0] * (n + 1)  # key[r] = key of record r (1-based); the names do not matter for the check
    for r in range(1, n + 1):
        key[r] = int(data[2 * r - 1])
    p = [int(x) for x in data[2 * n + 1:3 * n + 1]]  # the claimed order, record numbers
    ks = [key[r] for r in p]  # the keys in the claimed order
    answer = "YES"
    # Check 1, sorted: every neighbour pair must have ks[x - 1] <= ks[x]. NOT_SORTED wins, so it goes first.
    for x in range(1, n):
        if ks[x - 1] > ks[x]:  # viz: pair
            answer = "NO NOT_SORTED"
            break
    # Check 2, stable: equal keys are now next to each other, so only neighbours with equal keys
    # need their record numbers in increasing (input) order.
    if answer == "YES":
        for x in range(1, n):
            if ks[x - 1] == ks[x]:
                if p[x - 1] > p[x]:  # viz: tie
                    answer = "NO NOT_STABLE"  # viz: unstable
                    break
    sys.stdout.write(answer + "\n")  # viz: verdict


main()
