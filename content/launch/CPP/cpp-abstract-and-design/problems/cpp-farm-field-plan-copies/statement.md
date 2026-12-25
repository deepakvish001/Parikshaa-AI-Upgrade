A farmer draws plans. A plan is a rectangle, a right triangle, or a **group** of plans, and a group may hold other groups.

**Write the abstract class `Shape` and the classes `Rect(w, h)`, `RightTriangle(a, b)` and `Group()`.** `Shape` has these virtual functions:

- `long long area2() const`: twice the area. For a group, the sum over its members.
- `int pieces() const`: the number of rectangles and triangles inside, at any depth.
- `void widen(long long d)`: add `d` to every side given to every rectangle and triangle inside.
- `unique_ptr<Shape> clone() const`: a full copy that shares nothing with the original.

`Group` also has `void add(const Shape& s)`, which puts a **copy** of `s`, as it is now, into the group. `s` may be the group itself. An empty group has area 0 and 0 pieces.

The program holds the plans. It refuses an `add` of a plan with 0 pieces, and does not let a group pass 200 pieces.
