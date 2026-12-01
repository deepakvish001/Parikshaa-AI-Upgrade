import sys

# Tries every pair a <= b with 2 nested loops. Correct, but for x near 10^12 that is
# about 5 * 10^7 pairs per number, and there can be 100 numbers.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for i in range(1, t + 1):
    x = int(data[i])
    c = 0
    a = 1
    while 2 * a * a * a <= x:
        a3 = a * a * a
        b = a
        while a3 + b * b * b <= x:
            if a3 + b * b * b == x:
                c += 1
            b += 1
        a += 1
    out.append(str(c))
sys.stdout.write("\n".join(out) + "\n")
