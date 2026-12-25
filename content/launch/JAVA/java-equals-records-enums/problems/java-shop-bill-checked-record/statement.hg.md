Ek sports shop har sale ki line likhti hai: item, quantity aur ek piece ka price. Galat line object ke roop mein **kabhi bani hi nahi rehni chahiye**.

**Record `Sale(String item, int qty, int price)` aur class `Till` likho.** Compact constructor mein isi order mein check karo aur pehli galti par exactly is message ke saath `IllegalArgumentException` throw karo:

1. `bad item` agar `item` mein koi aisa character hai jo letter nahi;
2. `bad qty` agar `qty` `1` se `100` tak nahi;
3. `bad price` agar `price` `1` se `100000` tak nahi.

Phir item ko **lowercase** mein store karo, taaki `Bat` aur `bat` ek hi item hon. `Sale` mein `int amount()` (quantity guna price) aur `Sale withQty(int q)` bhi hain, jo doosri quantity wali nayi sale deta hai, usi tarah check ho kar.

`Till.add(Sale s)` sale record karta hai. `long total()` saare add kiye amounts ka sum hai. `int distinct()` alag alag add hui sales ki ginti hai, jahan barabar item, quantity aur price wali sales ek baar ginti jaati hain.
