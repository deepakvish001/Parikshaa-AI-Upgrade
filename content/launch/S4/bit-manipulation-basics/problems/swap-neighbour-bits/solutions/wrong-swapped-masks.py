import sys

# Mistake: pairs each mask with the wrong shift. It moves the even bits (0x55555555) down and the
# odd bits (0xAAAAAAAA) up, so bit 0 falls off the end and bit 31 goes past 32 bits.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for t in range(1, q + 1):
    x = int(data[t])
    out.append(str(((x & 0x55555555) >> 1) | ((x & 0xAAAAAAAA) << 1)))
sys.stdout.write("\n".join(out) + "\n")
