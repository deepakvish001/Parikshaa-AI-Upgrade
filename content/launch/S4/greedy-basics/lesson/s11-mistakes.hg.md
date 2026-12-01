**"Samples pass ho gaye, to greedy sahi hai."** Samples problem samjhane ke liye chune jaate hain, tumhare idea ko todne ke liye nahi. Bahut se galat greedy rules har sample pass karte hain. Apna khud ka 1 counter-example likhne ki koshish karo, aur ho sake to chhote random inputs par compare karne ke liye ek brute force.

**Galat key se sort karna.** End time ki jagah start time classic galti hai. Ek jaldi test: poochho ki key kis cheez ki raksha karti hai. Earliest end future ki raksha karta hai, kyunki wo hall sabse jaldi khaali karta hai. Earliest start kisi ki raksha nahi karta.

**Galat greedy ko special cases se theek karna.** Jab koi counter-example tumhara rule tode, to man karta hai "jab tak ..." jodo aur phir try karo. Har patch agle case par fail hota hai. Agar exchange argument nahi chalta, to rule galat hai; doosri key ya doosra tareeka dhoondho.

**Ye sochna ki ek baar fail hua greedy hamesha bekaar hai.** Coin greedy `1 3 4` ke liye galat hai aur `1 2 5 10 20 50` ke liye sahi. Greedy ka sahi hona problem **aur** uske data par tika hai. Batao ki tumhare proof ko kaisa data chahiye.

**Chhoote ends.** `[8,10]` aur `[10,13]` clash karte hain ya nahi, ye problem ka rule hai. Use padho, aur milaane ke liye `>=` ya `>` use karo. Aisa input test karo jahan 2 talks chhooti hon.

**Galat cheez se check karna.** Activity selection me talk ke start ko `lastEnd` se compare karo, aakhri **li gayi** talk ka end, aakhri **dekhi gayi** talk ka end nahi. Chhodi gayi talk par `lastEnd` update kar dena ek aam chook hai.

**Ties bhool jaana.** Barabar keys ke saath, tie ke andar ka order badal sakta hai ki greedy kaunse items chunta hai. Agar output chune gaye items list karta hai, to statement aksar ek tie rule tay karta hai; use comparator me daalo. Agar sirf ginti print hoti hai, to check karo ki ties ginti nahi badal sakte.

**Total me overflow.** Greedy aksar bahut saari values jodta hai: total waiting, total weight, pair minimums ka jod. 10^9 ki 10^5 values pehle hi `int` ke paar chali jaati hain. Har jod ke liye C++ me `long long` aur Java me `long` use karo, aur comparator ke difference ke liye bhi agar tum use nikaalte ho.

**C++ me non-strict comparator.** `return a[1] <= b[1];` "less than" nahi hai. Ye `sort` ko crash kar sakta hai. Hamesha `<` use karo.
