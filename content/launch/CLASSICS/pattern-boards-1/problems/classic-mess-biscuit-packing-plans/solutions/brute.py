def main():
    n = int(input())
    small = [d for d in range(1, int(n ** 0.5) + 2) if n % d == 0]
    divisors = sorted(set(small + [n // d for d in small]))
    found = []

    def build(plan, product):
        if product == n and len(plan) >= 2:
            found.append(plan)
            return
        for d in divisors:
            if d >= 2 and (not plan or d >= plan[-1]) and n % (product * d) == 0:
                build(plan + [d], product * d)

    build([], 1)
    found.sort()
    print(len(found))
    for plan in found:
        print(*plan)


main()
