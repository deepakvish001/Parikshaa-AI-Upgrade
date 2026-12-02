import sys

# The simplest idea: write the code in base 2 by repeated division, lowest digit first.
data = sys.stdin.read().split()
n = int(data[0])
dishes = [(data[1 + 2 * i], int(data[2 + 2 * i])) for i in range(n)]
q = int(data[1 + 2 * n])
for j in range(q):
    m = int(data[2 + 2 * n + j])
    digits = []
    for _ in range(n):
        digits.append(m % 2)
        m //= 2
    chosen = [dishes[i] for i in range(n) if digits[i] == 1]
    words = [d[0] for d in chosen] or ["none"]
    print(" ".join(words), sum(d[1] for d in chosen))
