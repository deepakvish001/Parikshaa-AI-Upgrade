Ek dukaan me saare clerks ke liye ek hi price board hai. Clerk item par price lagata hai ya use hata deta hai; aisa har successful kaam us clerk ka us item par ek **change** hai. Har clerk **sirf apne** changes undo aur redo kar sakta hai.

Jo changes undo nahi hue wo **active** hain. Board har item ke liye uske latest active change ka result dikhata hai. Change undo karne par item wahi dikhata hai jo us change se theek pehle dikhata tha.

**Class `PriceBoard` likho aur commands ka ek-ek karke jawab do.** Har command tez honi chahiye, tab bhi jab bahut saare changes active hon.

- `SET c i p`: clerk `c` item `i` ka price `p` karta hai. `OK` print karo.
- `REMOVE c i`: clerk `c` item `i` hatata hai. Item par abhi koi price nahi to `NO_ITEM`, kuch nahi badalta. Warna `OK`.
- `UNDO c`: clerk `c` ka latest active change undo karo. Koi na ho to `NOTHING_TO_UNDO`. Wo apne item ka latest active change nahi hai to `BLOCKED`, kuch nahi badalta. Warna `OK`.
- `REDO c`: wo change lo jo clerk `c` ne sabse haal me undo kiya aur redo nahi kiya. Koi na ho to `NOTHING_TO_REDO`. Wo tabhi wapas lagta hai jab uske item ka latest active change wahi ho jo use pehli baar banate waqt theek pehle tha (ya item par phir koi active change na ho, agar tab bhi nahi tha). Warna `BLOCKED`, kuch nahi badalta. Success par wo phir active; `OK` print karo.
- `PRICE i`: item `i` ka price, ya `NONE`.
- `WHO i`: item `i` ke latest active change wale clerk ko print karo (hatana bhi change hai), ya `NONE`.

**Naye** successful `SET` ya `REMOVE` ke baad wo clerk pehle undo ki hui cheez redo nahi kar sakta. Fail command kuch nahi badalti. Wahi price dobara set karna bhi naya change hai.
