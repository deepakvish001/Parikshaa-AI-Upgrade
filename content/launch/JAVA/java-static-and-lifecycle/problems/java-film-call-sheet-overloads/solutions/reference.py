import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    out = []
    for _ in range(int(data[0])):
        kind = data[pos]
        pos += 1
        if kind in ("list", "array"):
            k = int(data[pos])
            nums = [int(x) for x in data[pos + 1:pos + 1 + k]]
            pos += 1 + k
            if kind == "list" and k == 1:
                out.append("int:%d" % nums[0])
            else:
                out.append("group:%d:%d" % (k, sum(nums)))
            continue
        v = data[pos]
        pos += 1
        if kind in ("byte", "short", "int"):
            out.append("int:" + v)
        elif kind == "char":
            out.append("int:%d" % ord(v))
        elif kind == "long":
            out.append("long:" + v)
        elif kind == "integer":
            out.append("box:" + v)
        else:
            out.append("obj:" + v)
    print("\n".join(out))


main()
