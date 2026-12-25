import sys


def main():
    data = iter(sys.stdin.read().split())
    folders, bills = {""}, {}
    for _ in range(int(next(data))):
        op = next(data)
        path = next(data).rstrip("/")
        if op == "S":
            amount = int(next(data))
            parts = path.split("/")
            above = ["/".join(parts[:i]) for i in range(1, len(parts))]
            if path in folders or any(a in bills for a in above):
                print(0)
            else:
                folders.update(above)
                bills[path] = amount
                print(1)
        elif op == "T":
            total = 0
            for bill, amount in bills.items():
                if bill == path or bill.startswith(path + "/"):
                    total += amount
            print(total)
        else:
            dst = next(data)
            exists = lambda p: p in folders or p in bills
            if not exists(path) or exists(dst) or dst.rsplit("/", 1)[0] not in folders or dst.startswith(path + "/"):
                print(0)
                continue
            for old in [p for p in folders if p == path or p.startswith(path + "/")]:
                folders.remove(old)
                folders.add(dst + old[len(path):])
            for old in [p for p in bills if p == path or p.startswith(path + "/")]:
                bills[dst + old[len(path):]] = bills.pop(old)
            print(1)


main()
