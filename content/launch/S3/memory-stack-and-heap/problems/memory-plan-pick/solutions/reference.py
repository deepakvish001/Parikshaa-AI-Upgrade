import sys

MB = 1 << 20            # 1 MB = 2^20 bytes
out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for q in range(t):
        n, m = int(data[1 + 2 * q]), int(data[2 + 2 * q])
        limit = m * MB                                                    # viz: limit
        int_bytes, byte_bytes, bit_bytes = 4 * n, n, (n + 7) // 8         # viz: sizes
        if int_bytes <= limit:
            plan = "INT"
        elif byte_bytes <= limit:
            plan = "BYTE"
        elif bit_bytes <= limit:
            plan = "BIT"
        else:
            plan = "NONE"
        out.append(plan)                                                  # viz: plan
    sys.stdout.write("\n".join(out) + "\n")


main()
