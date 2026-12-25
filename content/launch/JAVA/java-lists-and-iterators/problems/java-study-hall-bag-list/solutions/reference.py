import sys


def main():
    it = iter(sys.stdin.read().split())
    bags = []
    for _ in range(int(next(it))):
        op = next(it)
        x = int(next(it))
        if op == "A":
            bags.append(x)
        elif op == "D":
            if x in bags:
                bags.remove(x)
                print("yes")
            else:
                print("no")
        else:
            print(bags.pop(x - 1) if x <= len(bags) else -1)
    print(" ".join(str(v) for v in bags) or "empty")


main()
