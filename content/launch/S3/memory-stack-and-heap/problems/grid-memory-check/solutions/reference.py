import sys

SIZE = {b"char": 1, b"int": 4, b"long": 8, b"double": 8}
LIMIT = 256 * 1024 * 1024      # 256 MB, with 1 MB = 2^20 bytes
out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for q in range(t):
        r, c, size = int(data[1 + 3 * q]), int(data[2 + 3 * q]), SIZE[data[3 + 3 * q]]   # viz: read
        need = r * c * size                                  # viz: need
        verdict = "FITS" if need <= LIMIT else "TOO-BIG"     # viz: verdict
        out.append(f"{need} {verdict}")
    sys.stdout.write("\n".join(out) + "\n")


main()
