Mysuru ke Dussehra mela me har ride ticket par **chaar numbers** ka ek code hota hai, har ek `0` se `255` tak, beech me dots ke saath, jaise `12.0.255.7`. Ek shaam printer dots chhodne laga, aur tickets saade digit strings ki tarah nikle: `12.0.255.7` ban gaya `1202557`.

Help desk par Arjun jaanna chahta hai ki ticket ke kaun-kaun se code ho sakte the. **Har digit string `s` ke liye, usme 3 dots lagane ka har wo tareeka print karo jisse wo ek sahi code ban jaaye, aur phir ye ki kitne hain.**

Sahi code me theek 4 numbers hote hain, har digit kram me use hota hai, aur har number:

- `0` se `255` tak hai;
- me leading zero nahi hai: `0` theek hai, par `00`, `01` ya `007` nahi.

Codes ko is tay kram me print karo: numbers ki **lambaiyan** baayen se daayen milao, aur pehli jagah jahan wo alag hain, wahan jis code ka number **chhota** hai wo pehle aata hai. (To `1.0.20.3` `10.2.0.3` se pehle aata hai: pehle number ki lambai 1 hai, doosre ki 2.) Agar koi sahi code nahi hai, to sirf `0` print karo.

Ise ek recursive function `place(part, pos, ...)` se likho: `part` numbers pehle hi rakhe ja chuke hain, aur agla number position `pos` se shuru hota hai. Ye agle number ke liye lambaiyan 1, 2 aur 3 isi kram me try karta hai. Jaldi prune karo: agar bache digits abhi chahiye numbers se kam hain, ya unke 3 guna se zyada, to is branch se koi code nahi nikal sakta. `findCodes(s)` likho (Python aur C me: `find_codes`) jo search shuru karta hai.
