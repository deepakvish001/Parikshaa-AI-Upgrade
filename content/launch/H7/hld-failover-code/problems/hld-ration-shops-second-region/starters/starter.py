class Router:
    def __init__(self, slow, bad_for, good_for, hold):
        # TODO: the settings, and what you know of each region
        pass

    def route(self, now, home, second):
        return "home"


# ---- The program around your class. ----
def main():
    q = int(input())
    router = Router(*[int(x) for x in input().split()])
    before = "home"
    for _ in range(q - 1):
        now, home, second = input().split()
        results = [None if word == "x" else int(word) for word in (home, second)]
        region = router.route(int(now), *results)
        print(now, region + (" moved" if region != before else ""))
        before = region


main()
