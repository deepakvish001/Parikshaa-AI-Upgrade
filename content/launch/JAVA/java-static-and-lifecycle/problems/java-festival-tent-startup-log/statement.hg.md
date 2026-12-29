`Tent` aur `LightTent extends Tent` aise likho ki log bilkul wahi dikhaye jo Java karta hai. Har line code chalte waqt `System.out.println` se print hoti hai.

**`Tent`**
- `static int made = 0;` dono kisam ke tents ginta hai.
- Static block `load Tent` print karta hai.
- `final int id;` aur instance block jo `block Tent` print kare.
- `Tent()` `id = ++made` karta hai, `show()` call karta hai, phir `end Tent <id>` print.
- `void show()` `show <id>` print karta hai.

**`LightTent`**, members isi order mein:
- `static final int ROWS = 12;`
- `static int lit = 0;` light tents ginta hai.
- Static block `load LightTent` print kare.
- `final int bulbs;`
- `final int hooks = 4;`
- `final int ropes = tie();` jahan `static` `int tie()` `tie` print karke `6` deta hai.
- Instance block `block LightTent <hooks> <ropes>` print kare.
- `LightTent(int bulbs)` `bulbs` rakhta hai, `lit` mein 1 jodta hai, `end LightTent <id> <bulbs> <hooks> <ropes>` print karta hai.
- Ye `show()` **override** karke `show <id> <bulbs> <hooks> <ropes>` print karta hai.

`show()` sirf `Tent` ka constructor call karta hai. Command program likha hua hai.
