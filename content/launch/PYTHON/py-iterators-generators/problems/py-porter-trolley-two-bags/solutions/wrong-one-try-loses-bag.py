import sys


def trips(bags):
    done = []
    while True:
        try:
            first = next(bags)
            second = next(bags)
        except StopIteration:
            return done
        done.append((2, first + second))


def main():
    data = sys.stdin.read().split()
    bags = iter([int(x) for x in data[1:]])
    result = trips(bags)
    for count, weight in result:
        print(count, weight)
    print(len(result))


main()
