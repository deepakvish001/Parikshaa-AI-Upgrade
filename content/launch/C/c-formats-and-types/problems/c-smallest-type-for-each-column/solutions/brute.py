import sys
d = iter(sys.stdin.read().split())
names = ["u8", "i8", "u16", "i16", "u32", "i32", "i64"]
bits = [8, 8, 16, 16, 32, 32, 64]
total = 0
for _ in range(int(next(d))):
    k = int(next(d))
    col = [int(next(d)) for _ in range(k)]
    for name, b in zip(names, bits):
        if name[0] == "u":
            low, high = 0, 2 ** b - 1
        else:
            low, high = -(2 ** (b - 1)), 2 ** (b - 1) - 1
        if all(low <= x <= high for x in col):
            break
    used = k * (b // 8)
    total += used
    print(name, used)
print(total)
