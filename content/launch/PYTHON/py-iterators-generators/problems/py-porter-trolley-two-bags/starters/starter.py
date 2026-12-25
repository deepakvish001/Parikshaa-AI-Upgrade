import sys


def trips(bags):
    # TODO: your code here
    return []


def main():
    data = sys.stdin.read().split()
    bags = iter([int(x) for x in data[1:]])
    result = trips(bags)
    for count, weight in result:
        print(count, weight)
    print(len(result))


main()
