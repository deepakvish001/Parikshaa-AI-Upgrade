Ek hostel mein rooms `1` se `200` tak number hain. Warden kisi room ka register tabhi banata hai jab pehli baar koi uska darwaza khatkhatata hai, aur ek room ke do register kabhi nahi hone chahiye.

**Class `Room` likho** jisme:

- ek **private** constructor;
- `static Room of(int number)`: us room ka object deta hai. Kisi number ki pehli call object banati hai, baad ki har call **wahi object** deti hai. `1..200` se bahar ke number par `null` deta hai aur kuch nahi banata;
- `int knock()`: is room par ek aur knock ginta hai aur batata hai ki is room par kitne knock ho chuke;
- `int serial()`: sabse pehle bane room object ka `1`, doosre ka `2`, aur aise hi;
- `static int made()`: kitne room objects bane hain.

Class ke aas paas ka program likha hua hai. Wo `q` commands chalata hai:

- `knock R` room `R` ke liye `SERIAL KNOCKS` print karta hai, ya `no room`;
- `same A B` `yes` print karta hai agar `Room.of(A) == Room.of(B)` aur dono `null` nahi, warna `no`. Pehle `of(A)` call hota hai, phir `of(B)`;
- `made` `Room.made()` print karta hai.
