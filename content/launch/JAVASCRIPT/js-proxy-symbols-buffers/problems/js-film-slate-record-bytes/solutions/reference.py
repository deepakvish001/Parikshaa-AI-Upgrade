import sys
import json

FIELDS = {"scene": (0, 2, "big", False), "take": (2, 1, "big", False), "mood": (3, 1, "big", True), "frames": (4, 4, "little", False)}


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    data = bytearray(8 * n)
    held = 0

    def read(i, name):
        off, size, order, signed = FIELDS[name]
        return int.from_bytes(data[8 * i + off:8 * i + off + size], order, signed=signed)

    def show(i):
        return json.dumps({k: read(i, k) for k in FIELDS}, separators=(",", ":"))

    out = []
    for c in range(1, q + 1):
        p = lines[c].split()
        op = p[0]
        if op == "SET":
            i, name, v = int(p[1]), p[2], int(p[3])
            if name not in FIELDS:
                out.append("NO FIELD")
                continue
            off, size, order, _ = FIELDS[name]
            data[8 * i + off:8 * i + off + size] = (v % (256 ** size)).to_bytes(size, order)
            out.append(str(read(i, name)))
        elif op == "POKE":
            data[int(p[1])] = int(p[2])
            out.append("OK")
        elif op == "HOLD":
            held = int(p[1])
            out.append("OK")
        elif op == "HELD":
            out.append(show(held))
        elif op == "SHOW":
            out.append(show(int(p[1])))
        elif op == "BYTES":
            i = int(p[1])
            out.append(" ".join(str(b) for b in data[8 * i:8 * i + 8]))
        else:
            items = [f"{read(i, 'scene')}:{read(i, 'take')}" for i in range(n) if read(i, "take")]
            out.append(" ".join(items) if items else "EMPTY")
    print("\n".join(out))


main()
