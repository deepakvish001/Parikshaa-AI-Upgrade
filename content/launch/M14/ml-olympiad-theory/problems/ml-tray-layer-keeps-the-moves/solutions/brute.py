import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, a, b, g = data[at:at + 4]
        at += 4
        moves = []
        for _ in range(g):
            moves.append(tuple(data[at:at + n]))
            at += n
        W = []
        for _ in range(n * a):
            W.append(data[at:at + n * b])
            at += n * b
        x = data[at:at + n * b]
        at += n * b
        whole = {tuple(range(n))}
        todo = list(whole)
        while todo:
            s = todo.pop()
            for m in moves:
                r = tuple(m[s[i]] for i in range(n))
                if r not in whole:
                    whole.add(r)
                    todo.append(r)
        A = [[0.0] * (n * b) for _ in range(n * a)]
        fixed = 0
        for s in whole:
            fixed += sum(1 for i in range(n) if s[i] == i) ** 2
            for i in range(n):
                for j in range(n):
                    for r in range(a):
                        for c in range(b):
                            A[s[i] * a + r][s[j] * b + c] += W[i * a + r][j * b + c] / len(whole)
        free = fixed // len(whole) * a * b
        far = sum((p - q) ** 2 for u, v in zip(A, W) for p, q in zip(u, v))
        print(free, "%.8f" % far)
        for i in range(n):
            print(" ".join("%.8f" % sum(p * q for p, q in zip(A[i * a + r], x)) for r in range(a)))


main()
