import sys


def lead_total(m):
    # Return the total number of once-only marks over the clocks a = 0 .. m-1.
    primes = []
    rest, p = m, 2
    while p * p <= rest:
        if rest % p == 0:
            e = 0
            while rest % p == 0:
                rest //= p
                e += 1
            primes.append((p, e))
        p += 1 if p == 2 else 2
    if rest > 1:
        primes.append((rest, 1))
    total = 0
    for t in range(41):
        good = 1
        for p, e in primes:
            power = p ** e
            units = power - power // p
            if t == 0:
                good *= units
            else:
                good *= units + power // p ** ((e + t - 1) // t)
        total += m - good  # viz: round
        if good == m:
            break
    return total


def main():
    data = sys.stdin.read().split()
    for value in data[1:1 + int(data[0])]:
        print(lead_total(int(value)))


main()
