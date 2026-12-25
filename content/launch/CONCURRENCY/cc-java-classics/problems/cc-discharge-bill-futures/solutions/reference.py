import sys


def main():
    data = sys.stdin.read().split()
    p, e = int(data[0]), int(data[1])
    print("asked record", p, "insurance", p, "bill 0")
    chain, cover, shown = {}, {}, set()
    paid = failed = total = 0
    for i in range(e):
        what, who, how, value = data[2 + 4 * i: 6 + 4 * i]
        who = int(who)
        if what == "ins":
            cover[who] = int(value) if how == "ok" else 0
        elif what == "record":
            if how == "fail":
                chain[who] = (0, "no record: " + value)
        elif how == "ok":
            chain[who] = (int(value), None)
        else:
            chain[who] = (0, "bill failed: " + value)
        if who in chain and who in cover and who not in shown:
            shown.add(who)
            bill, problem = chain[who]
            if problem is None:
                pay = max(0, bill - cover[who])
                paid += 1
                total += pay
                problem = "pay " + str(pay)
            else:
                failed += 1
            print(f"patient {who}: {problem}")
            if len(shown) == p:
                print("paid", paid, "failed", failed, "total", total)
        else:
            print("wait")


main()
