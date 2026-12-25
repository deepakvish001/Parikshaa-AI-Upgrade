def main():
    k, q = map(int, input().split())
    shop = {}
    for _ in range(q):
        parts = input().split()
        op = parts[0]
        nums = [int(t) for t in parts[1:]]
        i = nums[0]
        if op == "new":
            p, s = nums[1], nums[2]
            if 0 < p < 10001 and -1 < s < 501:
                shop[i] = [p, s]
                print("ok")
            else:
                print("bad")
        elif i not in shop:
            print("none")
        elif op == "show":
            p, s = shop[i]
            print(p, s, p * s)
        elif op == "value":
            print("read only")
        else:
            x = nums[1]
            slot = 0 if op == "price" else 1
            new = shop[i][1] - x if op == "sell" else x
            low, high = (1, 10000) if slot == 0 else (0, 500)
            if low <= new <= high:
                shop[i][slot] = new
                print("ok")
            else:
                print("bad")


main()
