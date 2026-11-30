# If 2 stretches meet, the later of the 2 starts lies inside both.
# So check the 2 starts one by one: is c inside A, or is a inside B?
import sys

data = sys.stdin.read().split()
a, b, c, d = (int(x) for x in data[:4])
c_in_a = a <= c and c <= b
a_in_b = c <= a and a <= d
if c_in_a or a_in_b:
    print("YES")
else:
    print("NO")
