import sys


def main():
    t = sys.stdin.read().split()
    out = []
    for i in range(int(t[0])):
        k, a, b = t[1 + 3 * i:4 + 3 * i]
        if k == "1":
            out.append(f"double {int(a) + float(b):.2f}")
        elif k == "2":
            out.append(f"int {int(a) + int(b)}")
        elif k in ("3", "7"):
            out.append(f"text {a}{b}")
        elif k == "4":
            out.append(f"int {int(float(a)) + int(float(b))}")
        elif k == "5":
            out.append(f"long {int(float(a)) + int(float(b))}")
        else:
            out.append(f"double {int(a) + int(b):.2f}")
    print("\n".join(out))


main()
