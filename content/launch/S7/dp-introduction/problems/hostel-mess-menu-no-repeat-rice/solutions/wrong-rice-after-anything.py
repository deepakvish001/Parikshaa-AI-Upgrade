import sys


def menu_plans(n):
    rice = [0] * (n + 1)
    other = [0] * (n + 1)
    rice[1], other[1] = 1, 2
    for day in range(2, n + 1):
        rice[day] = (rice[day - 1] + other[day - 1]) % 1000000007
        other[day] = 2 * (rice[day - 1] + other[day - 1]) % 1000000007  # viz: day
    return (rice[n] + other[n]) % 1000000007


def main():
    print(menu_plans(int(sys.stdin.read())))


main()
