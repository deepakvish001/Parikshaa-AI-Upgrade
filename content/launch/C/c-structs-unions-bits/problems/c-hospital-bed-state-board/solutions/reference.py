def main():
    n, q = map(int, input().split())
    rules = {"a": (["FREE"], "TAKEN"), "d": (["TAKEN"], "CLEANING"), "c": (["CLEANING"], "FREE"),
             "r": (["FREE", "CLEANING"], "CLOSED"), "o": (["CLOSED"], "CLEANING")}
    beds = ["FREE"] * n
    for _ in range(q):
        e, b = input().split()
        i = int(b) - 1
        allowed, new = rules[e]
        if beds[i] in allowed:
            beds[i] = new
            print(new)
        else:
            print(beds[i], "refused")
    for name in ["FREE", "TAKEN", "CLEANING", "CLOSED"]:
        print(name, beds.count(name))


main()
