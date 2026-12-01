import sys

MOD = 10 ** 9 + 7
out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    ns = [int(x) for x in data[1:1 + t]]
    top = max(ns)
    fact = [1] * (top + 1)          # fact[0] = 0! = 1
    for i in range(1, top + 1):
        fact[i] = fact[i - 1] * i % MOD          # viz: grow
    for n in ns:
        out.append(fact[n])                      # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
