import sys


def main():
    d = sys.stdin.read().split()
    cap, q = int(d[0]), int(d[1])
    s = []
    i = 2
    for _ in range(q):
        op = d[i]
        i += 1
        if op == "1":
            x = d[i]
            i += 1
            if len(s) < cap:
                s.append(x)
                print("ok")
            else:
                print("full")
        elif not s:
            print("empty")
        elif op == "2":
            print(s.pop())
        else:
            print(s[-1])
    print(" ".join(reversed(s)) if s else "empty")
    print(len(s))


main()
