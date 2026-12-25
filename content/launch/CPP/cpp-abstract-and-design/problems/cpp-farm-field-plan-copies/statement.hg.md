Ek kisan plan banata hai. Plan ya to rectangle hai, ya right triangle, ya plans ka **group**, aur group ke andar aur groups ho sakte hain.

**Abstract class `Shape` aur classes `Rect(w, h)`, `RightTriangle(a, b)` aur `Group()` likho.** `Shape` mein ye virtual functions hain:

- `long long area2() const`: area ka do guna. Group ke liye uske members ka jod.
- `int pieces() const`: andar kitne rectangles aur triangles hain, kisi bhi depth par.
- `void widen(long long d)`: andar ke har rectangle aur triangle ki di hui har side mein `d` jodo.
- `unique_ptr<Shape> clone() const`: poori copy jo original se kuch share nahi karti.

`Group` mein `void add(const Shape& s)` bhi hai, jo `s` ki **copy**, jaisa wo abhi hai, group mein rakhta hai. `s` khud wahi group bhi ho sakta hai. Khaali group ka area 0 aur pieces 0 hain.

Program plans ko rakhta hai. Wo 0 pieces wale plan ka `add` mana karta hai, aur group ko 200 pieces se aage nahi jaane deta.
