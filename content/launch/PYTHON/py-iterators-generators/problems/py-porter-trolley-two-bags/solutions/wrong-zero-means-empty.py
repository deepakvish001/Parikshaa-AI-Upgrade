import sys


def trips(bags):
    done = []
    while True:
        first = next(bags, 0)
        if not first:
            return done
        second = next(bags, None)
        if second is None:
            done.append((1, first))
            return done
        done.append((2, first + second))
    while True:
        try:
            first = next(bags)
        except StopIteration:
            return done
        try:
            second = next(bags)
        except StopIteration:
            done.append((1, first))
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
