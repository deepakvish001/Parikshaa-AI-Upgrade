import sys


def main():
    data = iter(sys.stdin.read().split())
    total = {}
    nonzero = 0
    out = []
    for _ in range(int(next(data))):
        cmd = next(data)
        a = next(data)
        if cmd in ("eat", "pay"):
            money = int(next(data))
            old = total.get(a, 0)
            new = old + money if cmd == "eat" else old - money
            total[a] = new
            nonzero += (new != 0) - (old != 0)
            result = str(new)
        elif cmd == "due":
            result = str(total.get(a, 0))
        else:
            b = next(data)
            result = "true" if total.get(a, 0) == total.get(b, 0) else "false"
        out.append(f"{result} {nonzero}")
    print("\n".join(out))


main()
