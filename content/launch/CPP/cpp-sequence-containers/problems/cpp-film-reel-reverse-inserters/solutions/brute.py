def main():
    q = int(input())
    reel = []
    for _ in range(q):
        t = list(map(int, input().split()))
        if t[0] == 4:
            out = []
            i = len(reel) - 1
            while i >= 0 and len(out) < t[1]:
                out.append(reel[i])
                i -= 1
            print(*out) if out else print("-")
            continue
        clip = [t[1] + j for j in range(t[2])]
        if t[0] == 1:
            reel = clip + reel
        elif t[0] == 2:
            reel = reel + clip
        else:
            reel = reel[:1] + clip + reel[1:]
    h = 0
    for v in reel:
        h = (h * 131 + v) % 1000000007
    print(len(reel), h)


main()
