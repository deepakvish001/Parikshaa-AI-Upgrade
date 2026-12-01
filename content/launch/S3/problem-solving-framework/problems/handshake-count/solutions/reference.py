import sys

out = []


def handshakes(n):
    product = n * (n - 1)          # viz: product
    ans = product // 2             # viz: half
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        n = int(data[1 + i])       # viz: read
        out.append(handshakes(n))  # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
