import sys
def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, w = data[0], data[1]
    d = data[2:]
    answer = 0
    for l in range(n):
        a, b = 0, w
        for r in range(l, n):
            a = min(w, max(0, a + d[r]))
            b = min(w, max(0, b + d[r]))
            if a == b:
                answer += n - r
                break
    print(answer)
main()
