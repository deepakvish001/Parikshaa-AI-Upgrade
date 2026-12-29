Rooms `1` se `200` ke liye class `Room` likho; ek room ke do objects kabhi nahi.

- **private** constructor.
- `static Room of(int number)`: room ka object. Number ki pehli call use banati hai, baad wali **wahi object** deti hain. `1..200` ke bahar `null`, kuch nahi banta.
- `int knock()`: ek knock aur gino aur is room ke total knocks do.
- `int serial()`: pehle bane room object ka `1`, doosre ka `2`, waise hi.
- `static int made()`: kitne room objects hain.

Program `q` commands chalata hai:
- `knock R` room `R` ka `SERIAL KNOCKS`, ya `no room`;
- `same A B` `Room.of(A) == Room.of(B)` ho aur dono `null` na hon to `yes`, warna `no`; pehle `of(A)`, phir `of(B)` call hota hai;
- `made` `Room.made()` print karta hai.
