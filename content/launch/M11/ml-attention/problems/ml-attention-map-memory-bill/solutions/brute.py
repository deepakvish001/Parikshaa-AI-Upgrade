import sys


def attention_bill(batch, heads, layers, n, d, dtype):
    size = {"float16": 2, "float32": 4, "float64": 8}[dtype]
    part = d // heads
    layer_work = 0
    layer_cells = 0
    for _ in range(4):
        layer_work += n * d * d
    for _ in range(heads):
        layer_work += n * part * n
        layer_work += n * n * part
        layer_cells += n * n
    text_work = text_cells = 0
    for _ in range(layers):
        text_work += layer_work
        text_cells += layer_cells
    work = cells = 0
    for _ in range(batch):
        work += text_work
        cells += text_cells
    return work, cells * size


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        row = data[1 + 6 * c:7 + 6 * c]
        work, room = attention_bill(*[int(x) for x in row[:5]], row[5])
        print("%d %d" % (work, room))


main()
