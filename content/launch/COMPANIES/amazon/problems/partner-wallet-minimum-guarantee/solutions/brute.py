import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    wallets = {key: int(data[key + 1]) for key in range(1, n + 1)}
    at = n + 2
    for _ in range(int(data[1])):
        op = data[at]
        at += 1
        if op == "TOTAL":
            print(sum(wallets.values()))
        elif op == "BONUS":
            v = int(data[at])
            at += 1
            for key in wallets:
                wallets[key] += v
            print(len(wallets))
        elif op == "FLOOR":
            f = int(data[at])
            at += 1
            low = [key for key in wallets if wallets[key] < f]
            added = 0
            for key in low:
                added += f - wallets[key]
                wallets[key] = f
            print(len(low), added)
        else:
            key = int(data[at])
            at += 1
            if op in ("OPEN", "PAY"):
                x = int(data[at])
                at += 1
            if op == "OPEN":
                if key in wallets:
                    print("EXISTS")
                else:
                    wallets[key] = x
                    print("OK")
            elif key not in wallets:
                print("UNKNOWN")
            elif op == "PAY":
                if wallets[key] + x < 0:
                    print("LOW")
                else:
                    wallets[key] += x
                    print(wallets[key])
            elif op == "CLOSE":
                print(wallets.pop(key))
            else:
                print(wallets[key])


main()
