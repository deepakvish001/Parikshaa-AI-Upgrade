import sys


def most_milk(t, litres, fat):
    # Return the most whole litres whose weighted average fat is at least t.
    spare = 0
    total = 0
    cans = sorted(zip(fat, litres), reverse=True)
    for f, amount in cans:
        if spare == 0 and f <= t:
            break
        if spare + amount * (f - t) >= 0:
            spare += amount * (f - t)
            total += amount  # viz: whole
        else:
            total += spare // (t - f)  # viz: part
            break
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(most_milk(data[1], data[2::2], data[3::2]))


main()
