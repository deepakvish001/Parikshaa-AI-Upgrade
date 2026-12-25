import sys


def main():
    data = sys.stdin.read().split()
    strand = "".join(ch * int(c) for ch, c in zip(data[1], data[2:]))
    n = len(strand)
    seen = {strand[i:j] for i in range(n) for j in range(i + 1, n + 1)}
    print(sum(1 for w in seen if w != w[0] * len(w)))


main()
