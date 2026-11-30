import sys

SIZE = {b"char": 1, b"int": 4, b"long": 8, b"double": 8}
MB = 1024 * 1024            # 1 MB = 2^20 bytes
out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for q in range(t):
        m, size = int(data[1 + 2 * q]), SIZE[data[2 + 2 * q]]   # viz: read
        total = m * MB                                           # viz: bytes
        count = total // size                                    # viz: count
        out.append(count)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
