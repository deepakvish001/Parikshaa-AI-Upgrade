import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    q = data[0]
    bill = []
    for i in range(q):
        kind, x = data[1 + 2 * i], data[2 + 2 * i]
        if kind == 1:
            bill.append(x)
            continue
        kept = [v for v in bill if (v != x if kind == 2 else v >= x)]
        gone = len(bill) - len(kept)
        bill = kept
        print(gone, len(bill), sum(bill), bill[-1] if bill else -1)
    print(*(["bill"] + bill))


main()
