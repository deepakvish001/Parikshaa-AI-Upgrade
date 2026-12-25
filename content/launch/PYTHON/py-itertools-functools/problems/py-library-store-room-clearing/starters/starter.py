from functools import lru_cache, partial
~ def make_teller(one, add, half, third):
    # TODO: your code here
    return lambda n: 0


def main():
    q = int(input())
    tellers = [make_teller(*map(int, input().split())) for _ in range(2)]
    for _ in range(q):
        b, n = map(int, input().split())
        print(tellers[b - 1](n))


main()
