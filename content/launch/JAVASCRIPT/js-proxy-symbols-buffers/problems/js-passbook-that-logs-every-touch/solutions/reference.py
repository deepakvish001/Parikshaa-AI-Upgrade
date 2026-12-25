import sys


def main():
    it = iter(sys.stdin.read().split())
    ident = int(next(it))
    balance = int(next(it))
    visits = int(next(it))
    account = {"balance": balance, "visits": visits, "deposit": None, "id": ident}
    q = int(next(it))
    out = []
    for _ in range(q):
        op, arg = next(it), next(it)
        if op == "get":
            result = str(account.get(arg, "-"))
            log = [f"get {arg}"]
        elif op == "set":
            value = int(next(it))
            result = "no" if arg == "id" else "ok"
            if result == "ok":
                account[arg] = value
            log = [f"set {arg} {value} {result}"]
        elif op == "del":
            result = "no" if arg in ("id", "balance", "visits") else "ok"
            if result == "ok":
                account.pop(arg, None)
            log = [f"del {arg} {result}"]
        elif op == "has":
            result = "yes" if arg in account else "no"
            log = [f"has {arg} {result}"]
        else:
            x = int(arg)
            log = ["get deposit", "get balance"]
            account["balance"] += x
            log.append(f"set balance {account['balance']} ok")
            log.append("get visits")
            account["visits"] += 1
            log.append(f"set visits {account['visits']} ok")
            log.append("get balance")
            result = str(account["balance"])
        out.append(result + " | " + "; ".join(log))
    out.append(" ".join(f"{k}={v}" for k, v in account.items() if k != "deposit"))
    print("\n".join(out))


main()
