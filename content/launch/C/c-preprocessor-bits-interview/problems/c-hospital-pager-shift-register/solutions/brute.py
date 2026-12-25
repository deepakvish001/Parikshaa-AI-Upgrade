def main():
    reg = 0
    count = 0
    alarms = 0
    for _ in range(int(input())):
        b, k = map(int, input().split())
        for _ in range(k):
            count += 1
            reg = (reg * 256 + b) % 4294967296
            if count % 3 == 0 and ((reg >> 24) ^ (reg & 255 & 1)) != 0:
                alarms += 1
        print("".join("%02X" % x for x in reg.to_bytes(4, "little")), alarms)


main()
