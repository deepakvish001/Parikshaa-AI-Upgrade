def main():
    n, w, m = map(int, input().split())
    ward = list(map(int, input().split()))
    here = list(range(n))
    called, rung = set(), set()
    for _ in range(m):
        a = list(map(int, input().split()))[1:]
        for kind, x in zip(a[::2], a[1::2]):
            (called if kind == 1 else rung).add(x)
        gone = []
        for p in here[:]:
            if p + 1 in called:
                gone.append(f"{p + 1}:seen")
                here.remove(p)
            elif ward[p] in rung:
                gone.append(f"{p + 1}:home")
                here.remove(p)
        print(" ".join(gone) or "-")
    print("forgotten 0")
    print("waiting", len(here))


main()
