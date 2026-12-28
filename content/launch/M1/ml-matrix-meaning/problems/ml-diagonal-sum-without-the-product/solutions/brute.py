import sys


def total_pay(A, B):
    p, q = len(A), len(B)
    total = 0.0
    used = 0
    for singer in range(p):
        pay = 0.0
        for song in range(q):
            pay += A[singer][song] * B[song][singer]
            used += 1
        total += pay
    return total, p * p * q - used


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q = int(data[at]), int(data[at + 1])
        at += 2
        A, B = [], []
        for _ in range(p):
            A.append([float(x) for x in data[at:at + q]])
            at += q
        for _ in range(q):
            B.append([float(x) for x in data[at:at + p]])
            at += p
        total, saved = total_pay(A, B)
        print("%.4f %d" % (total, saved))


main()
