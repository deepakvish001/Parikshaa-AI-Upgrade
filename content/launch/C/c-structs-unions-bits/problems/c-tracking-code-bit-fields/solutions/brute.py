import sys

def main():
    t = sys.stdin.read().split()
    q = int(t[0])
    ty, ex, ins, g, z = map(int, t[1:6])

    def code():
        return ty + 8 * ex + 16 * ins + 32 * g + 33554432 * z

    print(code())
    for i in range(q):
        op, v = t[6 + 2 * i], int(t[7 + 2 * i])
        if op == "T":
            ty = v % 8
        elif op == "Z":
            z = v % 128
        elif op == "I":
            ins = v % 2
        elif op == "G":
            g = (g + v) % 1048576
        else:
            ex = 1 - ex
        print(code(), ty, ex, ins, g, z)

main()
