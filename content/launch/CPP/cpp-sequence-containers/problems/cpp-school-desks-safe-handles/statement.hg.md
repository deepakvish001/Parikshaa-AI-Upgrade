Class `Row` likho: students sirf front ya back se aate-jaate hain. Aane par ek **slip** milti hai, us student ke marks ka `int*`, jo tab tak **usi student ke asli marks** par point kare jab tak wo row mein hai, chahe kitne bhi aur aayein-jaayein.

- `int* joinFront(int m)`, `int* joinBack(int m)`: marks `m` wala naya student bithao aur slip lautaao.
- `void leaveFront()`, `void leaveBack()`: ek student hatao; row khaali na ho tabhi call hote hain.
- `int& seat(int i)`: position `i` (0 front) wale student ke marks.
- `int size() const`: students ki ginti.

Program gaye hue student ki slip kabhi use nahi karta.
