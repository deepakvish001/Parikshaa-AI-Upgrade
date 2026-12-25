def main():
    n, q = map(int, input().split())
    pins = list(map(int, input().split()))
    closed = list(map(int, input().split()))
    left = [(p, i + 1) for i, p in enumerate(pins)]
    for c in closed:
        keep = [x for x in left if x[0] != c]
        print(len(left) - len(keep), len(keep))
        left = keep
    print(" ".join(str(t) for _, t in left) if left else "empty")


main()
