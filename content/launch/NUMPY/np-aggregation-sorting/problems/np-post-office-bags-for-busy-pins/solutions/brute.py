import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        n, k = next(data), next(data)
        pins = [next(data) for _ in range(n)]
        busy = []
        for pin in sorted(set(pins)):
            if pins.count(pin) >= k:
                busy.append(pin)
        number = {}
        for i in range(len(busy)):
            number[busy[i]] = i + 1
        print(*busy) if busy else print("-")
        print(*[number.get(pin, 0) for pin in pins])


main()
