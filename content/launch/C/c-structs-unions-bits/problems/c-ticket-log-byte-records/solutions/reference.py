def main():
    k = int(input())
    log = input()
    recs = []
    for n in range(k):
        b = bytes.fromhex(log[24 * n:24 * n + 24])
        recs.append([chr(b[0]), chr(b[7]), int.from_bytes(b[1:5], "big"), int.from_bytes(b[5:7], "big"),
                     int.from_bytes(b[8:], "big", signed=True)])
    print("tight")
    print(k, sum(r[4] for r in recs))
    for _ in range(int(input())):
        i, d = map(int, input().split())
        cls, quota, pnr, seat, fare = recs[i - 1]
        fare += d
        recs[i - 1][4] = fare
        raw = cls.encode() + pnr.to_bytes(4, "big") + seat.to_bytes(2, "big") + quota.encode() + fare.to_bytes(4, "big", signed=True)
        print(cls, quota, pnr, seat, fare, raw.hex())


main()
