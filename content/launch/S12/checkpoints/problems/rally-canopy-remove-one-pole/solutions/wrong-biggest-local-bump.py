import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    x, h = data[1::2], data[2::2]
    n = len(x)

    def bump(i):
        p, q = i - 1, i + 1
        return (x[q] - x[p]) * (h[i] - h[p]) - (h[q] - h[p]) * (x[i] - x[p])

    gone = max(range(1, n - 1), key=lambda i: (bump(i), -i))
    st = []
    for i in range(n):
        if i == gone:
            continue
        while len(st) > 1:
            p, q = st[-2], st[-1]
            if (x[q] - x[p]) * (h[i] - h[p]) - (h[q] - h[p]) * (x[i] - x[p]) < 0:
                break
            st.pop()
        st.append(i)
    print(gone + 1, sum((x[q] - x[p]) * (h[p] + h[q]) for p, q in zip(st, st[1:])))


main()
