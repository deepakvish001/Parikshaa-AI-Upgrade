import sys

def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    stalls = {}
    for _ in range(q):
        op = next(it)
        if op == "open":
            p = int(next(it))
            stalls[p] = next(it)
        elif op == "close":
            stalls.pop(int(next(it)), None)
        else:
            x, r = int(next(it)), int(next(it))
            near = [(abs(p - x), p) for p in stalls if abs(p - x) <= r]
            print(stalls[min(near)[1]] if near else "none")

main()
