import sys

# Wrong: when the loads are equal, only the east cart goes into the field;
# the west cart keeps going. Equal loads should remove both.
data = sys.stdin.buffer.read().split()
n = int(data[0])
st = []
for x in data[1:1 + n]:
    v = int(x)
    alive = True
    while alive and v < 0 and st and st[-1] > 0:
        if st[-1] <= -v:
            st.pop()
        else:
            alive = False
    if alive:
        st.append(v)
print(len(st))
if st:
    print(" ".join(map(str, st)))
