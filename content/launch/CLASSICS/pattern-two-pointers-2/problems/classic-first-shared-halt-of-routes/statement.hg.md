`n` halts hain, `1` se `n` tak number kiye hue. Har halt par ek board hai jo batata hai ki bus aage kis ek halt par jaati hai, ya `0` agar sadak wahin khatam hoti hai. Bus route kisi halt se shuru hota hai aur boards follow karta hai. Wo khatam ho sakta hai, ya hamesha ke liye gol chakkar laga sakta hai.

Route A halt `a` se aur route B halt `b` se shuru hota hai. Koi halt **shared** hai agar dono routes us par aate hain. **Route A par, jis order me A halts visit karta hai, pehla shared halt batao.** Agar routes me koi halt shared nahi to `0` print karo.

Function `firstShared(nxt, a, b)` likho (Python aur C me: `first_shared`), jahan `nxt[h]` halt `h` ke baad wala halt hai aur `nxt[0]` use nahi hota. Wo halt number lautaye. Koshish karo ki sirf constant extra memory lage.
