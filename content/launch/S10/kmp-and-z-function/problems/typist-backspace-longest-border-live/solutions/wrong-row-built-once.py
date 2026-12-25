import sys


def meter_readings(keys):
    # Return one reading for every key.
    q = len(keys)
    pi = [0] * (q + 1)
    rows = [None] * (q + 1)
    size = 0
    out = []
    for ch in keys:
        if ch == "<":
            if size > 0:
                size -= 1
        else:
            c = ord(ch) - 97
            if rows[size] is not None:
                row = rows[size]
            else:
                row = rows[pi[size]][:] if size > 0 else [0] * 26
            pi[size + 1] = row[c]
            row[c] = size + 1
            rows[size] = row
            size += 1
        out.append(pi[size])  # viz: key
    return out


def main():
    keys = sys.stdin.read().split()[0]
    print(*meter_readings(keys))


main()
