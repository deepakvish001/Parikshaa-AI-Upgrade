Festival ground par tents lagte hain, aur manager ko ek log chahiye ki Java asal mein kya karta hai. **Classes `Tent` aur `LightTent extends Tent` likho**, jaisa neeche likha hai. Har line `System.out.println` se tabhi print hoti hai jab code chalta hai.

**`Tent`**
- `static int made = 0;` dono kism ke saare tents ginta hai.
- Ek static block `load Tent` print karta hai.
- `final int id;` aur ek instance block jo `block Tent` print karta hai.
- Constructor `Tent()` `id = ++made` set karta hai, phir `show()` call karta hai, phir `end Tent <id>` print karta hai.
- `void show()` `show <id>` print karta hai.

**`LightTent`**, members isi order mein:
- `static final int ROWS = 12;`
- `static int lit = 0;` light tents ginta hai.
- Ek static block jo `load LightTent` print karta hai.
- `final int bulbs;`
- `final int hooks = 4;`
- `final int ropes = tie();` jahan static method `int tie()` `tie` print karta hai aur `6` return karta hai.
- Ek instance block jo `block LightTent <hooks> <ropes>` print karta hai.
- Constructor `LightTent(int bulbs)` `bulbs` rakhta hai, `lit` mein 1 jodta hai aur `end LightTent <id> <bulbs> <hooks> <ropes>` print karta hai.
- Wo `show()` ko **override** karke `show <id> <bulbs> <hooks> <ropes>` print karta hai.

`show()` ko sirf `Tent` ka constructor call karta hai. Commands padhne wala program likha hua hai.
