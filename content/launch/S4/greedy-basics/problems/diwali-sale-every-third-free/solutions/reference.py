import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # Dearest first. Then bills are taken 3 at a time from the top: in every full bill of 3 the
    # third item, the cheapest of the 3, is free. The last bill may have 1 or 2 items, all paid.
    p = [int(x) for x in data[1:1 + n]]
    p.sort(reverse=True)  # viz: sorted
    pay = 0
    free = 0
    for i in range(n):
        if i % 3 == 2:
            free += p[i]  # viz: free
        else:
            pay += p[i]  # viz: pay
    sys.stdout.write(f"{pay}\n")


main()
