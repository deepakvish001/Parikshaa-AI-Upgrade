import sys


def main():
    data = sys.stdin.read().split()
    p, n = int(data[0]), int(data[1])
    keys = [int(x) for x in data[2:2 + n]]
    many = {}
    for k in keys:
        many[k] = many.get(k, 0) + 1
    total = 0
    cache = {}
    for k in keys:
        if k not in cache:
            seen = set()
            code = 1
            for _ in range(60):
                seen.add(code)
                code = code * k % p
            cache[k] = sum(many.get(v, 0) for v in seen) - 1
        total += cache[k]
    print(total)


main()
