import sys


def main():
    it = iter(sys.stdin.read().split())
    n, q = int(next(it)), int(next(it))
    beds = [next(it) for _ in range(n)]
    printed = list(beds)
    rough = list(beds)
    for _ in range(q):
        op = next(it)
        if op == "S":
            print(" ".join(beds))
            print(" ".join(beds))
            print(" ".join(printed))
            print(" ".join(rough))
        elif op in "WBND":
            i = int(next(it)) - 1
            name = next(it)
            if op in "WB":
                beds[i] = name
            elif op == "D":
                rough[i] = name
            if op != "W":
                print("refused" if op == "N" else "ok")
        else:
            name = next(it)
            if op == "Z":
                rough.append(name)
                print("ok")
            else:
                print("refused")


main()
