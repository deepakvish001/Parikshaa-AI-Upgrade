def main():
    code, q = map(int, input().split())
    age, ward, icu, ox, drips = code % 128, code // 128 % 16, code // 2048 % 2, code // 4096 % 2, code // 8192 % 8

    def show():
        print(age, ward, icu, ox, drips, age + 128 * ward + 2048 * icu + 4096 * ox + 8192 * drips)

    show()
    for _ in range(q):
        t, v = input().split()
        v = int(v)
        if t == "A":
            age = (age + v) % 128
        elif t == "W":
            ward = v % 16
        elif t == "D":
            drips = (drips + v) % 8
        elif t == "I":
            icu = 1 - icu
        else:
            ox = 1 - ox
        show()


main()
