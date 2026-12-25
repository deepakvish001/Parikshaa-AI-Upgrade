Bachche school bus mein chadhte hain. Har bachche ka ek naam hai aur kuch bags, aur wo sab **ek saath** chadhte hain.

**Async function `boardBus(name, bags, log)` likho.** Ye ye karta hai:

1. Call hote hi, usi waqt, `log(name + " steps in")` likhta hai.
2. 1 se `bags` tak har bag `i` ke liye: ek `await null` se rukta hai, phir `log(name + " bag " + i)` likhta hai.
3. String `name + " seated"` return karta hai. Aur koi `await` mat jodo, return par bhi nahi.

Iske aas paas ka program likha hua hai. Wo ek driver ko chalu karta hai jo `t` baar horn bajata hai, har horn se pehle ek `await null`. Phir wo input order mein har bachche ke liye `boardBus` call karta hai, kisi ka intezaar kiye bina, aur har returned string aate hi likhta hai. Aakhri call ke turant baad wo `doors shut` likhta hai.
