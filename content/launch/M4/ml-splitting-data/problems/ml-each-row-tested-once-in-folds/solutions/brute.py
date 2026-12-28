import sys


def fold_errors(sales, k):
    n = len(sales)
    sizes = [n // k] * k
    for j in range(n % k):
        sizes[j] += 1
    block = []
    for j in range(k):
        block += [j] * sizes[j]
    errors = []
    for j in range(k):
        seen = [y for y, b in zip(sales, block) if b != j]
        guess = sum(seen) / len(seen)
        off = [abs(y - guess) for y, b in zip(sales, block) if b == j]
        errors.append(sum(off) / len(off))
    return errors, sum(errors) / k


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        sales = [float(x) for x in data[at:at + n]]
        at += n
        errors, score = fold_errors(sales, k)
        print(" ".join("%.6f" % e for e in errors))
        print("%.6f" % score)


main()
