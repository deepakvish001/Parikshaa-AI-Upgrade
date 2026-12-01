## Samasya

**3 poore numbers `a b c`, har ek -10^9 se 10^9 tak, aur kuch barabar bhi ho sakte hain. Unhe badhte order me chhapo, sirf `if` aur swaps se: na sort function, na loops.**

```text
Input:  42 -7 15
Output: -7 15 42
```

Har language me sort function hai, aur course me aage tum use hamesha use karoge. Par yahan hum dekhna chahte hain ki sorting asal me kya hai, apne sabse chhote roop me: 2 boxes compare karo, aur agar wo galat order me hain to unhe swap karo. 3 numbers ke liye bilkul 3 aise compare-swaps kaafi hain. Sawaal ye hai ki kaunse 3, aur kis order me. Ek chhod do, aur 6 mumkin orders me se 2 galat nikalte hain.

## Samasya samjho

**Input.** Ek line me 3 poore numbers `a b c`. Starter ne unhe pehle se 3 `int` boxes me padh liya hai.

- Kya numbers negative ho sakte hain? **Haan.** -7 15 se chhota hai, aur -1000000000 sabse chhota hai.
- Kya 2 ya saare 3 numbers barabar ho sakte hain? **Haan.** `5 5 -3` `-3 5 5` chhapta hai, aur `7 7 7` `7 7 7` chhapta hai.
- Kya humein `long long` chahiye? **Nahi.** Hum sirf compare karte hain aur numbers ko idhar udhar karte hain. Kuch joda nahi jaata, isliye koi value kabhi 10^9 se aage nahi jaati.
- Kya output ko yaad rakhna hai ki kaunsa box kaunsa tha? **Nahi.** Sirf values maayne rakhti hain.

**Output.** Ek line: 3 numbers sabse chhote se sabse bade tak, beech me single space ke saath.

**Process.** Values ko boxes `a`, `b` aur `c` ke beech tab tak khiskao jab tak `a <= b` aur `b <= c` na ho jaaye. Phir `a b c` chhapo.

> **Note:** Swap ko ek khaali box chahiye. `a` aur `b` swap karne ke liye likho `t = a; a = b; b = t;`. `a = b; b = a;` likhne se `b` dono boxes me copy ho jaata hai aur purana `a` hamesha ke liye kho jaata hai.

## Hal tak pahuncho

Socho 3 students photo ke liye ek line me khade hain, jinhe height ke hisaab se lagana hai. Tum ek baar me sirf 2 padosiyon ko dekh sakte ho aur unhe jagah badalne ko keh sakte ho.

**Udaharan 1:** `42 -7 15` → `-7 15 42`

Kyun ye example? Ye pehla sample hai. Pehla jodha compare karo: 42 > -7, to swap, aur line hai `-7 42 15`. Doosra jodha compare karo: 42 > 15, to swap: `-7 15 42`. Pehla jodha phir se compare karo: -7 > 15 false hai, to kuch nahi hilta. Ho gaya.

**Udaharan 2:** `5 5 -3` → `-3 5 5`

Kyun ye example? Ye doosra sample hai, ek tie ke saath. Pehla jodha: 5 > 5 false hai, koi swap nahi. Doosra jodha: 5 > -3, swap: `5 -3 5`. Pehla jodha phir se: 5 > -3, swap: `-3 5 5`. Dhyan do ki teesre compare-swap ne yahan asli kaam kiya.

**Udaharan 3:** `3 2 1` → `1 2 3`

Kyun ye example? Sabse chhota number aakhir me shuru hota hai. Aage tak pahunchne ke liye use 2 swaps chahiye, ek step 2 me aur ek step 3 me. Step 3 ke bina code use beech me chhod deta hai: `2 1 3`.

**Udaharan 4:** `7 7 7` → `7 7 7`

Kyun ye example? Sab barabar. Koi comparison true nahi, kuch nahi hilta, aur output sahi hai. Sirf `<` use karne wala 6 cases ka ladder iske liye koi case nahi paata aur kuch nahi chhapta.

**Observations.**

- 1st compare-swap ke baad `a <= b`.
- 2nd ke baad `c` me 3 me se sabse bada hai. Sabse bada number aakhir tak "le jaaya" jaata hai, jaise upar uthta bulbula.
- 2nd swap `b` me ek chhoti value daal sakta hai, isliye `a <= b` shayad ab sach na rahe. 3rd compare-swap pehle jodhe ko ek baar aur theek karta hai.
- `>` ki jagah `>=` use karne se 2 barabar values swap hoti hain. Isse dikhne me kuch nahi badalta, isliye dono chalte hain. Hum `>` use karte hain, jo bekaar swap chhod deta hai.

### Brute force

3 numbers ke sirf 6 orders hain. Har ek try karo, aur pehla order chhapo jo kabhi neeche nahi jaata:

```text
orders ← (a,b,c), (a,c,b), (b,a,c), (b,c,a), (c,a,b), (c,b,a)
FOR each order (x, y, z):
    IF x <= y AND y <= z:
        PRINT x y z
        STOP
```

Is par bharosa karna aasaan hai, kyunki ye aakhri shakal seedhe check karta hai. Par ise ek loop aur orders ki list chahiye, aur 4 numbers ke saath 24 orders hote. Ye hamara checker hai, hamara hal nahi.

### Optimal

```text
READ a, b, c
IF a > b: swap a, b
IF b > c: swap b, c
IF a > b: swap a, b
PRINT a, b, c
```

Zyada se zyada 3 comparisons, zyada se zyada 3 swaps, aur 6 me se har order sahi nikalta hai, ties ke saath bhi.

**Ek galat mod: sirf 2 compare-swaps.** Step 2 ke baad ruk jaana natural lagta hai, kyunki har jodha ek baar check ho gaya. Chalo ise `1 2 3` ke saare 6 orders par test karte hain. Orders `1 2 3`, `1 3 2`, `2 1 3` aur `3 1 2` sahi nikalte hain. Orders `2 3 1` aur `3 2 1` dono `2 1 3` nikalte hain. Isliye bug bilkul un 2 orders par lagta hai jahan sabse chhota number aakhir me shuru hota hai.

> **Note:** Jab tumhe lage ki `if`s ka ek chhota set kaafi hai, to 3 alag numbers ka har order test karo. Sirf 6 hain, aur wo ek minute me gayab step dhoondh lete hain.

**Ek aur galat mod: khaali box ke bina swap.** `if (a > b) { a = b; b = a; }` swap nahi karta. `a = b` ke baad dono boxes me purana `b` hai. `8 2 5` ke liye output me 2 do baar hai, aur 8 kho gaya.

**Teesra galat mod: sirf `<` wale 6 cases.** 6 orders me se har ek ke liye ek `else if`, jaise `a < b && b < c`, likhna poora lagta hai. Par strict `<` ke saath `9 9 4` jaisa input kisi case se match nahi karta, aur aakhri `else` na ho to kuch nahi chhapta. `<=` use karo, ya behtar, 3 swaps use karo.

## Code likho

Submit se pehle ye check karo:

- Kya bilkul 3 compare-swaps hain, jodhon (a, b), (b, c), (a, b) par?
- Kya har swap ek khaali box use karta hai?
- Kya har swap braces ke saath apne `if` block ke andar hai?
- Kya output single spaces ke saath ek line me hai?
- Kya tumne `3 2 1`, `2 3 1` aur `7 7 7` test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `42 -7 15`, par dry-run karte hain.

[[visual:sort-dry-run]]

| Step | a | b | c | kya hua |
|---|---|---|---|---|
| read | 42 | -7 | 15 | – |
| swap1 | -7 | 42 | 15 | 42 > -7, swap hua |
| swap2 | -7 | 15 | 42 | 42 > 15, swap hua |
| swap3 | -7 | 15 | 42 | -7 > 15 false hai, swap nahi |

Sabse badi value, 42, 2 swaps me `c` tak pahunchi. 3rd check ne pehla jodha pehle se order me paaya.

**Time complexity (samay) kya hai?** O(1): bilkul 3 comparisons aur zyada se zyada 3 swaps, numbers kuch bhi hon. Brute force 6 tak orders check karta hai, jo bhi O(1) hai, par zyada kaam karta hai.

**Space complexity kya hai?** O(1): 3 boxes aur 1 khaali box.

**Dilchasp observations.**

- Ye 3 compare-swaps 3 numbers ke liye bubble sort hain. `n` numbers par bubble sort yahi idea loops ke saath dohrata hai.
- Ek aur tareeka: `if`s se sabse chhota aur sabse bada dhoondo, aur beech wala hai `a + b + c - min - max`. 10^9 tak ki values ke saath sum `int` ki limit paar kar sakta hai, isliye us sum ke liye `long long` chahiye hota. Swap wala tareeka kabhi kuch jodta hi nahi.
- Jodhe (a, b), (a, c), (b, c) is order me bhi chalte hain. Sochne ki koshish karo kyun.

**Aam galtiyan.**

- 3rd compare-swap chhod dena.
- Khaali box ke bina swap karna.
- Strict `<` aur bina `else` wala 6 cases ka ladder.
- Step 2 me galat jodha compare karna, jaise (a, c), aur `b` ko kabhi na hilana.
- Steps 2 aur 3 ke liye `else if` likhna, jisse kabhi sirf 1 swap ho paata hai.

> **Note:** Yahan ties hi edge hain. 3 alag numbers ke 6 orders ke alawa `5 5 -3`, `9 9 4`, `1 3 1` aur `7 7 7` test karo.

**Related problems.** `bank-interest-tiers` ek ordered ladder hai jahan rungs ka order maayne rakhta hai, jaise yahan swaps ka order maayne rakhta hai. `time-gap-minutes` 2 times ko minutes me badalta hai aur tay karta hai ki end agle din hai ya nahi.

**Interview follow-up.** 4 numbers ko, bina loops ke, kitne compare-swaps chahiye? Agar jodhe acche se chuno to 5 kaafi hain: (a, b), (c, d), (a, c), (b, d), (b, c). Ise kuch orders par check karo. Compare-swaps ki aisi fixed lists ko sorting networks kehte hain.

**Sirf `if`s se 3 values sort karne ke liye (a, b), phir (b, c), phir dobara (a, b) ko compare-swap karo, hamesha khaali box se swap karo, aur har order aur har tie test karo.**
