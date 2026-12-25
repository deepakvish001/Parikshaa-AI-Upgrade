import sys


def main():
    data = sys.stdin.read().split()
    pos = 0

    def take():
        nonlocal pos
        pos += 1
        return data[pos - 1]

    def numbers(k):
        return [int(take()) for _ in range(k)]

    for _ in range(int(take())):
        op = take()
        if op == "1":
            print("num", int(take()))
        elif op == "2":
            print("title", len(take()))
        elif op == "3":
            print("shelf(num)", sum(numbers(int(take()))))
        elif op == "4":
            print("shelf(ptr(num))", sum(v for v in numbers(int(take())) if v >= 0))
        elif op == "5":
            total = 0
            for _ in range(int(take())):
                for _ in range(int(take())):
                    total += len(take())
            print("shelf(shelf(title))", total)
        elif op == "6":
            total = sum(numbers(int(take())))
            s = take()
            print("pair(shelf(num),ptr(title))", total + (0 if s == "-" else len(s)))
        elif op == "7":
            total = 0
            for _ in range(int(take())):
                total += len(take())
                total += int(take())
            print("shelf(pair(title,num))", total)
        else:
            k = int(take())
            print("ptr(shelf(num))", 0 if k < 0 else sum(numbers(k)))


main()
