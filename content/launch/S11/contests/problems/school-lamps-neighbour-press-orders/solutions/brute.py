def main():
    s = input().strip()
    n = len(s)
    level = {int(s, 2): 1}
    seen = set(level)
    presses = 0
    while level:
        if 0 in level:
            print(presses, level[0] % 1000000007)
            return
        following = {}
        for row, ways in level.items():
            for i in range(n - 1):
                if row >> i & 3:
                    new = row ^ (3 << i)
                    if new not in seen:
                        following[new] = following.get(new, 0) + ways
        seen.update(following)
        level = following
        presses += 1
    print(-1)


main()
