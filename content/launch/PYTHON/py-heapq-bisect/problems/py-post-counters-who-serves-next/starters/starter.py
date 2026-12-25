import heapq
import sys


# Return a list with (counter, finish_minute) for every customer.
def serve(k, customers):
    return []


def main():
    data = iter(map(int, sys.stdin.read().split()))
    k, n = next(data), next(data)
    customers = [(next(data), next(data)) for _ in range(n)]
    out = [f"{counter} {end}" for counter, end in serve(k, customers)]
    print("\n".join(out))


main()
