Ek wholesale dukaan me saare clerks ke liye ek hi rate board hai. Har **item** ka ek number hai, aur har **clerk** ka bhi. Clerk kisi item par price lagata hai ya use hata deta hai. Aisa har successful kaam us clerk ka us item par ek **change** hai. Galti sabse hoti hai, isliye har clerk **sirf apne** changes ko undo aur redo kar sakta hai.

Jo changes undo nahi hue wo **active** hain. Board har item ke liye uske latest active change ka result dikhata hai. Change undo karne par item wahi dikhata hai jo us change se theek pehle dikhata tha.

**Class `PriceBoard` likho aur commands ka ek-ek karke jawab do.** Har command tez honi chahiye, tab bhi jab bahut saare changes active hon.

- `SET c i p`: clerk `c` item `i` ka price `p` karta hai. `OK` print karo.
- `REMOVE c i`: clerk `c` item `i` hatata hai. Agar item par abhi koi price nahi, to `NO_ITEM` print karo aur kuch mat badlo. Warna `OK`.
- `UNDO c`: clerk `c` ka latest active change undo karo. Clerk ka koi active change na ho to `NOTHING_TO_UNDO`. Agar wo apne item ka latest active change nahi hai, to `BLOCKED` aur kuch nahi badalta. Warna `OK`.
- `REDO c`: wo change lo jo clerk `c` ne sabse haal me undo kiya aur abhi redo nahi kiya. Aisa koi na ho to `NOTHING_TO_REDO`. Wo wapas tabhi lagega jab uske item ka latest active change wahi ho jo use pehli baar banate waqt theek pehle tha (ya item par phir se koi active change na ho, agar tab bhi nahi tha). Warna `BLOCKED` aur kuch nahi badalta. Success par wo phir active ho jaata hai, aur `OK` print karo.
- `PRICE i`: item `i` ka price print karo, ya `NONE` agar koi price nahi.
- `WHO i`: item `i` ke latest active change wale clerk ko print karo (hatana bhi ek change hai), ya `NONE` agar koi active change nahi.

Jab clerk koi **naya** successful `SET` ya `REMOVE` karta hai, to wo pehle undo ki hui koi cheez ab redo nahi kar sakta. Fail hui command kuch nahi badalti. Wahi price dobara set karna bhi naya change hai.
