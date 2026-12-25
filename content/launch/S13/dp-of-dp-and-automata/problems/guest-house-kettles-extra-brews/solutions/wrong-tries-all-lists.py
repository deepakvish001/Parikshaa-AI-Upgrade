import sys


def main():
    k, c, n, d = [int(x) for x in sys.stdin.read().split()]

    def serve(table, wish):
        after = {}
        for held, brews in table.items():
            if wish in held:
                after[held] = min(brews, after.get(held, 10**9))
            else:
                for out in held:
                    changed = held - {out} | {wish}
                    after[changed] = min(brews + 1, after.get(changed, 10**9))
        return after

    def play(guests, kettles, brews, table):
        # kettles: the kinds Kaveri has, the one served last comes first
        if guests == n:
            return int(brews - min(table.values()) == d)
        lists = 0
        for wish in range(1, k + 1):
            if wish in kettles:
                now = [wish] + [x for x in kettles if x != wish]
                lists += play(guests + 1, now, brews, serve(table, wish))
            else:
                lists += play(guests + 1, [wish] + kettles[:-1], brews + 1, serve(table, wish))
        return lists

    start = list(range(1, c + 1))
    print(play(0, start, 0, {frozenset(start): 0}) % 998244353)


main()
