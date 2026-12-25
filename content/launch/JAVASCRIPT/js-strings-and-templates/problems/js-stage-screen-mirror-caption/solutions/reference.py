import sys

data = sys.stdin.buffer.read().decode("utf-8").split("\n")
for text in data[1:1 + int(data[0])]:
    units = len(text.encode("utf-16-le")) // 2
    mirrored = " ".join(word[::-1] for word in text.split(" "))
    sys.stdout.buffer.write(f"{units} {len(text)} {mirrored}\n".encode("utf-8"))
