import sys

sys.setrecursionlimit(10000)


# Brute force: the recurrence exactly as written, with no memory. Every bundle is worked out
# again each time it appears, so the number of calls grows almost like n itself.
def work(n):
    if n == 0:
        return 0
    return n + work(n // 2) + work(n // 3) + work(n // 6)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(work(int(data[1 + q]))) for q in range(t)))
