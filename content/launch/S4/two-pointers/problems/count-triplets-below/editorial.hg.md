## Samasya

**`n` sawaalon ke samay `t[1..n]` aur ek limit `x` diye hain. 3 alag sawaalon ke wo sets `i < j < k` gino jinka kul samay `t[i] + t[j] + t[k]` `x` se strictly kam hai.**

```
Input:
5 10
5 1 3 4 2

Output:
6
```

Sort karne par samay 1, 2, 3, 4, 5 hain. Chhah sets 10 seconds se neeche rehte hain: `1 + 2 + 3 = 6`, `1 + 2 + 4 = 7`, `1 + 2 + 5 = 8`, `1 + 3 + 4 = 8`, `1 + 3 + 5 = 9` aur `2 + 3 + 4 = 9`. Sets `1 + 4 + 5` aur `2 + 3 + 5` theek 10 seconds lete hain, aur theek 10 allowed nahi hai.

## Samasya samjho

Turant code par mat koodo. Ginti wale problem me galti ki 3 jagah hoti hain: **kya** gina ja raha hai, **kab** koi cheez ginti me aati hai, aur ginti **kitni badi** ho sakti hai. Chalo saare 3 pakke karte hain.

- **Kya gina ja raha hai:** 3 alag sawaalon ke sets. Set me order nahi hota: `{1, 4, 2}` aur `{2, 1, 4}` ek hi test hain, isliye use ek baar ginte hain. Har set ko positions `i < j < k` ki tarah likh sakte hain.
- **Kab ginti me aata hai:** total `x` se **strictly kam** ho. `x` ke barabar total nahi ginta. Ye ek shabd kai jawab tay karta hai, kyunki samay repeat hon to barabar totals aam hain.
- **Barabar samay wale alag sawaal phir bhi alag hain.** Sample 2 me 3 seconds ke teen sawaal hain. Sets "2, 3a, 3b", "2, 3a, 3c" aur "2, 3b, 3c" 3 alag tests hain, chahe unke samay ek jaise padhte hon. Hum **positions** ginte hain, **values** nahi.

> **Note:** Interview me kuch bhi design karne se pehle barabar values ke baare me poochho. "Triplets gino" ka matlab positions ke triplets bhi ho sakta hai aur alag values ke triplets bhi. Repeats wale lagbhag har input par dono jawab alag hote hain, aur ek ka code doosra nahi deta.

Hal ka dhaancha, hal jaane se pehle:

```
read n, x and t[1..n] -> count the sets i < j < k with t[i] + t[j] + t[k] < x -> print 1 number
```

### Input ke sawaal

- Kitne sawaal? **1 se 4000 tak.** 3 se kam hon to koi set hi nahi.
- Kya samay sorted hain? **Nahi.** Kisi bhi order me aate hain.
- Kya 2 samay barabar ho sakte hain? **Haan.** Bahut se barabar ho sakte hain, saare bhi.
- Ek samay kitna bada? **1 se 10^9 tak.** Kabhi 0 nahi, kabhi negative nahi.
- `x` kitna bada? **1 se 3 · 10^9 tak.** Ye `2,147,483,647` se zyada hai, jo sabse bada `int` hai. To `x` ko khud 64 bits chahiye.

### Output ke sawaal

- Kya print karna hai? **1 number, ginti.** Koi set fit na ho to 0.
- Ginti kitni badi ho sakti hai? Zyada se zyada 3 ke saare sets jitni, yaani `n(n - 1)(n - 2) / 6`. `n = 4000` ke liye ye `10,662,668,000` hai, lagbhag `10^10`. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`.
- Ek total kitna bada ho sakta hai? `3 · 10^9` tak. Ye bhi `int` se zyada hai. To 3 samay ka jod bhi 64 bits me nikalna hai, sirf ginti nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

**Example 1:** Sample 1, `t = 5 1 3 4 2` aur `x = 10` → `6`.

**Kyun ye example?** Ye itna chhota hai ki har set haath se likh sakte hain (sirf 10 hain), samay unsorted aate hain, aur 2 sets theek 10 par aate hain. To ye strict `<` check karta hai aur dikhata hai ki input ka order sorted order nahi hai.

**Example 2:** Sample 2, `t = 3 3 2 4 3 4` aur `x = 10` → `10`.

**Kyun ye example?** Isme barabar samay bhare pade hain. Sirf 3 alag value-sets fit hote hain (`2 3 3`, `2 3 4` aur `3 3 3`), par wo sawaalon ke 10 alag sets se aate hain. Jo hal value-sets ginta hai wo 3 print karta hai, aur jo hal barabar samay skip karta hai wo bhi kam number print karta hai.

**Example 3:** Sample 3, `t = 4 4 4 4` aur `x = 12` → `0`.

**Kyun ye example?** Har set theek `x` leta hai. `<` ki jagah `<=` ho to jawab 4 hota, saare sets ki ginti. Strict sign ka ye sabse saaf test hai.

**Example 4:** `t = 1000000000 999999999 1000000000 1000000000` aur `x = 3000000000` → `3`.

**Kyun ye example?** Totals `3 · 10^9` ke paas hain. 999999999 wale 3 sets ka total `2999999999` hai, jo fit hota hai, aur baaki 3 ka set theek `3000000000` banta hai, jo fit nahi hota. 32-bit `int` hisaab me in sab totals ka wrap hokar negative number banta hai, aur negative number `x` se chhota lagta hai, isliye 32-bit program 4 bolta hai.

Chalo index 0 se shuru karte hain aur Example 1 haath se, seedhe tareeke se, hal karte hain: har set order me.

- `5 + 1 + 3 = 9 < 10`, ginta hai. `5 + 1 + 4 = 10`, kam nahi. `5 + 1 + 2 = 8`, ginta hai.
- `5 + 3 + 4 = 12`, nahi. `5 + 3 + 2 = 10`, nahi. `5 + 4 + 2 = 11`, nahi.
- `1 + 3 + 4 = 8`, ginta hai. `1 + 3 + 2 = 6`, ginta hai. `1 + 4 + 2 = 7`, ginta hai.
- `3 + 4 + 2 = 9`, ginta hai.

Ye 6 sets hain, aur humne saare `5 · 4 · 3 / 6 = 10` check kiye.

Observations:

- **`i < j < k` ke saath har set ek baar check hota hai.** Ye brute force hai, aur saaf taur par sahi hai.
- **Set ke andar 3 samay ka order maayne nahi rakhta**, isliye poori list ka order bhi maayne nahi rakhta. Hum use sort kar sakte hain. Sort sawaalon ko idhar-udhar karta hai, par kaunse sets hain aur unke totals kya hain, ye nahi badalta.
- **Sort ke baad "bahut bada" ki ek disha hoti hai.** Agar `t[l] + t[r]` pehle hi bahut bada hai, to `l' > l` wala koi bhi `t[l'] + t[r]` kam se kam utna hi bada hai. Agar ye kaafi chhota hai, to `r' < r` wala koi bhi `t[l] + t[r']` kam se kam utna hi chhota hai.
- **1 sawaal fix karne se problem pair problem ban jaata hai.** `t[i]` fix ho to `i` ke baad wo pairs chahiye jinka jod `need = x - t[i]` se kam ho. Sorted array me bound se neeche ke pairs ginna theek wahi hai jo 2 pointers O(n) me karte hain.

### Brute force

Haath wali run ko code me likho:

```
count = 0
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        for k = j+1 .. n-1:
            if t[i] + t[j] + t[k] < x: count += 1
print count
```

Ye har set theek ek baar check karta hai, isliye sahi hai, aur isko 64-bit sums aur 64-bit ginti chahiye.

Ye kitna dheema hai? Ye `n(n - 1)(n - 2) / 6` checks karta hai. `n = 4000` ke liye ye lagbhag `10^10` hai. Lagbhag 10^9 simple steps per second par ye kareeb 10 seconds hain; hamare tests me C++ version 1 second ki limit ke saamne 5 seconds se zyada chalta hai. To ye chhote tests ka achha checker hai, isse zyada kuch nahi.

Barbaadi kahan hai? Ek fixed pair `(i, j)` ke liye andar ka loop har `k` par chalta hai aur poochhta hai "kya `t[k] < x - t[i] - t[j]`?". Sorted array par wo `k` range ki shuruaat me ek block banate hain, isliye unhe ek-ek karke test nahi karna chahiye. Usse bhi behtar, pairs ko bhi ek-ek karke test nahi karna chahiye.

**Complexity ke dabbe.** Hum O(n^3) par hain. Isse behtar kya ho sakta hai?

- O(n^2 log n): sort karo, `i` aur `j` fix karo, aur kaafi chhote samay wale aakhri `k` ke liye binary search karo. Ye chalta hai aur yahan kaafi tez hai, par phir bhi saare `n^2 / 2` pairs par jaata hai.
- O(n^2): sort karo, `i` fix karo, aur uske baad ke saare pairs `(j, k)` 2 pointers se O(n) me gino. Yahi target hai.
- O(n^2) se neeche kuch? Ginti lagbhag `10^10` ho sakti hai, isliye groups me ginna padega, kabhi 1-1 karke nahi. 2 pointers me har step ek poora group jodta hai. O(n^2) se neeche jaane ke liye alag idea chahiye, jaise samay chhote hon to pair totals ko tez polynomial product se ginna, jo is chapter se bahut aage hai. `n = 4000` par O(n^2) lagbhag `8 · 10^6` steps hai, pehle hi tez.

Beech wala dabba dhyaan se dekhne laayak hai, kyunki ye pehla natural sudhaar hai. Sort ke baad `i` aur `j` fix karo; teesra sawaal `j` ke baad hona chahiye, `t[k] < x - t[i] - t[j]` ke saath. Sorted array par wo `k` ek block hain, `j + 1` se us aakhri position tak jiska samay kaafi chhota hai, aur binary search uska ant O(log n) me dhoondh leta hai. Pair ki ginti us block ki lambai hai. Ye sahi hai aur `n = 4000` ke liye lagbhag `8 · 10^6 · 12` steps me chalta hai, C++ me theek. Par dekho lagataar `j` ke liye binary search kya dhoondhta hai: jaise `j` right jaata hai, `t[j]` badhta hai, to bound `x - t[i] - t[j]` ghatta hai aur block ka ant left khisakta hai. Agle `j` ka jawab wahan se shuru hota hai jahan pichhla khatam hua. Sirf left chalne wala ek pointer binary search ki jagah le sakta hai, aur theek wahi 2-pointer step hai. **Jab baar-baar ke binary searches ke bounds ek hi disha me khisakte hon, to pointer aazmao.**

### Optimal

**Step 1: samay sort karo.** Jaisa kaha, isse kaunse sets hain ismein kuch nahi badalta.

**Step 2: set ka sabse chhota sawaal fix karo.** `i` ko set ke sabse chhote samay ki position maano (sorted array me 3 positions me se pehli). Tab baaki 2 sawaal positions `l < r` par hain, `l > i` ke saath, aur hume `t[l] + t[r] < need` chahiye, jahan `need = x - t[i]`.

**Step 3: un pairs ko 2 pointers se gino.** `l = i + 1` (bacha hua sabse chhota samay) aur `r = n - 1` (sabse bada) se shuru karo. `t[l] + t[r]` dekho:

- **Agar `t[l] + t[r] < need`:** to `t[l]` `t[r]` ke saath fit hota hai, aur unke beech ke har samay ke saath bhi, kyunki unme se har ek zyada se zyada `t[r]` hai. To pairs `(l, l + 1), (l, l + 2), ..., (l, r)` sab fit hote hain: ek saath `r - l` pairs. `l` se shuru hone wala har pair gin liya, isliye `l` ko ek step right le jao.
- **Warna, `t[l] + t[r] >= need`:** to `t[r]` bache hue sabse chhote samay `t[l]` ke saath bhi bahut bada hai. Har agle `l` ka samay kam se kam utna hi bada hai, to `t[r]` kisi ke saath fit nahi hota. Use chhod do: `r` ko ek step left le jao.

Jab `l` `r` se mile, ruk jao. Pseudocode me:

```
sort t
for i = 0 .. n-3:
    need = x - t[i]
    l = i + 1, r = n - 1
    while l < r:
        if t[l] + t[r] < need:
            count += r - l      # t[l] with t[l+1], ..., t[r]: all fit
            l += 1
        else:
            r -= 1              # t[r] is too big for t[l], so for every later l too
```

Chalo Example 1 chalate hain. Sorted `t = 1 2 3 4 5` (positions 0 se 4), `x = 10`.

- `i = 0`, `t[i] = 1`, `need = 9`. `l = 1, r = 4`: `2 + 5 = 7 < 9`, to `t[1] = 2` 3, 4 aur 5 ke saath fit hota hai: count += 3, ab 3. `l = 2`: `3 + 5 = 8 < 9`, to 3 4 aur 5 ke saath fit hota hai: count += 2, ab 5. `l = 3`: `4 + 5 = 9`, 9 se kam nahi, to `r = 3`, aur `l = r` par ruk jaata hai.
- `i = 1`, `t[i] = 2`, `need = 8`. `l = 2, r = 4`: `3 + 5 = 8`, kam nahi, to `r = 3`. `3 + 4 = 7 < 8`: count += 1, ab 6. `l = 3` par ruk jaata hai.
- `i = 2`, `t[i] = 3`, `need = 7`. `l = 3, r = 4`: `4 + 5 = 9`, kam nahi, to `r = 3` par ruk jaata hai.

Count 6 hai, haath wali run jaisa. Aur humne 10 checks ki jagah 6 pointer moves kiye; `n = 4000` par bachat `8 · 10^6` aur `10^10` ka fark hai.

**Koi pair chhoot kyun nahi sakta?** Ye lesson wala proof hai, ab ginti ke saath. Kisi bhi pal har pair `(a, b)` jisme `i < a < b`, 3 groups me se ek me hai: pehle hi gina hua (`a < l`), pehle hi bahut bada saabit (`b > r`), ya abhi pointers ke beech (`l <= a < b <= r`). Shuru me sab beech me hai. Har step beech se 1 pair-row ya 1 pair-column bahar nikalta hai: `r - l` pairs ginne ke baad `l` ko right le jaana theek `l` se shuru hone wale pairs hatata hai, aur wo sab gine ja chuke. `r` ko left le jaana `r` par khatam hone wale pairs hatata hai, aur wo sab bahut bade hain, kyunki unka doosra samay kam se kam `t[l]` hai. Jab `l = r`, beech khaali hai, to har pair ya to gina gaya ya bahut bada saabit hua. Kuch do baar nahi ginta, kyunki ek row beech se sirf ek baar nikalti hai.

**3 me se sabse chhota kyun fix karein?** Kyunki tab baaki 2 uske right me hote hain, to har set theek ek baar dikhta hai: apni pehli position par. Agar `i` fix karke pair poore array me dhoondhte, to ek set 3 baar ginta, har member ke `i` banne par ek baar, aur pairs ko `i` khud ko skip karna padta.

> **Note:** "`r - l` jodo" wala step is problem ka dil hai. Sorted array par two pointers sirf 1 pair nahi dhoondhte: jab jod kaafi chhota ho, to wo pairs ka poora block ek saath saabit karte hain. Ginti wale problems ko wo block size chahiye, 1 nahi.

**Barabar samay ko kisi khaas dhyaan ki zaroorat nahi.** 2 pointers positions par chalte hain. Sample 2 me sorted samay `2 3 3 3 4 4` hain. `i = 0` (`need = 8`) ke saath, `l = 1, r = 5`: `3 + 4 = 7 < 8`, to position 1 positions 2, 3, 4, 5 ke saath pair banati hai: count += 4. `l = 2`: `3 + 4 = 7 < 8`: count += 3, ab 7. `l = 3`: `3 + 4 = 7 < 8`: count += 2, ab 9. `l = 4`: `4 + 4 = 8`, kam nahi, `r = 4`, ruko. Phir `i = 1` (`need = 7`): `l = 2, r = 5`: `3 + 4 = 7`, kam nahi, `r = 4`; phir `r = 3`; `3 + 3 = 6 < 7`: count += 1, ab 10. `i = 2`, `need = 7`: `l = 3, r = 5`: `3 + 4 = 7`, kam nahi; `r = 4`: `3 + 4 = 7`, kam nahi; `r = 3` par ruk jaata hai. `i = 3`, `need = 7`: `4 + 4 = 8`, kam nahi, ruko. Jawab 10 hai, aur humne kabhi nahi dekha ki 2 samay barabar the ya nahi.

**C++.**

```cpp
sort(t.begin(), t.end());
long long count = 0;
for (int i = 0; i + 2 < n; i++) {
    long long need = x - t[i];
    int l = i + 1, r = n - 1;
    while (l < r) {
        if (t[l] + t[r] < need) {
            count += r - l;
            l++;
        } else {
            r--;
        }
    }
}
```

`t` ek `vector<long long>` hai, to `t[l] + t[r]` aur `x - t[i]` 64-bit hain. `i + 2 < n` tab rukta hai jab `i` ke baad 2 se kam sawaal bachein; isse `n < 3` bhi bina `if` ke 0 print karta hai.

**Java.**

```java
Arrays.sort(t);                 // t is a long[]
long count = 0;
for (int i = 0; i + 2 < n; i++) {
    long need = x - t[i];
    int l = i + 1, r = n - 1;
    while (l < r) {
        if (t[l] + t[r] < need) {
            count += r - l;
            l++;
        } else {
            r--;
        }
    }
}
```

`long[]` par `Arrays.sort` value se sort karta hai. `int[]` samay ke saath jod `t[i] + t[l] + t[r]` pehle 32 bits me judta aur comparison se pehle wrap ho jaata; samay shuru se `long` me rakhne se wo jaal hat jaata hai.

**Pehle ek galat raasta.** Jo learner abhi "kya `need` se neeche jod wala pair hai?" hal karke aaya hai, wo aksar loop ke andar ye likhta hai:

```cpp
if (t[l] + t[r] < need) {
    count += 1;      // only the pair (l, r)
    l++;
}
```

Example 1 me `i = 0` par ye pair `(2, 5)` ginta hai aur aage badh jaata hai, par `(2, 3)` aur `(2, 4)` bhi fit hote hain aur dobara kabhi nahi dekhe jaate, kyunki `l` 2 ke aage nikal chuka hai. Ye 6 ki jagah 3 print karta hai. **Lekin ye galat jawab hai!** **Seekh: jab kisi element ke aage pointer badhate ho, to wo element jo pairs bana sakta tha wo hamesha ke liye gaye. Badhne se pehle un sabko gino.**

**Doosra galat raasta.** Jo problems unique triplets ki list banate hain wo pichhle ke barabar fixed element skip karte hain: `if (i > 0 && t[i] == t[i - 1]) continue;`. Yahan copy karne par ye asli sets phenk deta hai. Sample 2 me `i = 1` pehla 3 hai aur `i = 2` doosra 3; wahan `i = 2` skip karne se kuch nahi khota, par `t = 2 2 2 2` aur `x = 100` ke saath sirf `i = 0` use hota hai aur jawab 4 ki jagah 3 ban jaata hai. **Seekh: duplicates tabhi skip karo jab sawaal alag values poochhe. Yahan barabar samay wale alag sawaal alag sets hain.**

**Teesra galat raasta: `<=`.** `<=` ke saath code wo sets bhi ginta hai jo theek `x` lete hain. Sample 3 ise sabse achha dikhata hai: `<=` 4 print karta hai, sahi jawab 0 hai. **Seekh: comparison statement se shabd-ba-shabd copy karo, aur ek aisa case test karo jo theek limit par baitha ho.**

## Code likho

Agar haath wali run aur proof saaf hain, to code chhota hai. Pehle sanity checks:

- Kya loop se pehle array sorted hai?
- Kya `i` `n - 3` par rukta hai (`i + 2 < n`), taaki `l < r` ke liye jagah ho?
- Kya har `i` naya `l = i + 1` aur `r = n - 1` shuru karta hai?
- Kya test strict hai, `t[l] + t[r] < need`?
- Fit hone par kya ginti `r - l` se badhti hai, 1 se nahi?
- Kya `x`, samay, `need`, sums aur ginti sab 64-bit hain?
- Kya `n < 3` sambhla hai? (Loop chalta hi nahi, aur 0 print hota hai.)

**Input aur speed ke baare me.** Input chhota hai, zyada se zyada 4000 numbers, to seedha fast I/O kaafi hai. Kaam lagbhag `n^2 / 2 = 8 · 10^6` pointer moves hai, jo C++ aur Java me kuch milliseconds aur Python me ek second se kam leta hai. Python me loop tight rakho: local variables, har step par function call nahi.

**Brute force ke saath test karo.** Ek chhota stress test jaldi bharosa banata hai: `n` 8 tak aur samay 5 tak wali random lists banao (taaki barabar samay aur `x` ke barabar totals aksar aayein), har ek par ye hal aur brute force chalao, aur pehle fark par ruk jao. Chhote samay yahan zaroori hain: 10^9 tak ke samay me do totals lagbhag kabhi barabar nahi hote, aur `<=` aur duplicate-skip wale bugs chhup jaate. Aisa loop "`r - l` ki jagah 1 jodna" pehli koshish me pakadta hai, `<=` kuch koshishon me, aur duplicate skip uske thodi der baad. Ye 32-bit overflow nahi pakdega, kyunki chhote inputs ke totals chhote hain; uske liye 10^9 ke paas samay wale haath se bane tests chahiye, isiliye hidden tests me wo hain.

**Overflow kaisa dikhta hai.** `10^9` ke 4 samay aur `x = 3 · 10^9` ke saath sahi jawab 0 hai. Jo Java hal 3 `int` samay jodta hai use `3,000,000,000 - 2^32 = -1,294,967,296` milta hai, ek negative total, jo `x` se kam hai, to wo saare 4 sets gin leta hai. Kuch crash nahi hota. Sabse bade tests par ginti khud, `10,662,668,000`, `int` me wrap hokar bematlab number ban jaati hai.

[[code-tabs]]

C++, Java aur Python code line-ba-line milte hain: sort, `i` fix, `need` set, 2 pointers chalao, fit par `r - l` jodo. C version `qsort` ko aisi comparison ke saath use karta hai jo kabhi 2 bade numbers ghatati nahi (`x - y` jaisa ghatana `int` result ko overflow kar sakta hai), aur JavaScript `Float64Array` sort karta hai, jo value se sort karta hai, saade array ke default `sort()` ke ulat jo numbers ko text ki tarah compare karta hai. JavaScript me yahan ka har number, 10^9 tak ke samay, `3 · 10^9` tak ke sums aur lagbhag `10^10` tak ki ginti, 2^53 se neeche ka poora number hai, to saada `Number` use theek rakhta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum `i`, 2 pointers aur ginti dekhte hain, aur dekhte hain ki har fit pairs ka poora block jodta hai.

[[visual:count-triplets-below-dry-run]]

`1` fix hone par pointers 3 aur phir 2 jodte hain, phir `4 + 5` zyada ho jaata hai. `2` fix hone par `3 + 5` zyada hai, phir `3 + 4` 1 jodta hai. `3` fix hone par kuch fit nahi hota. Ginti 6 hai.

**Time complexity:** sort O(n log n) hai. `n - 2` fixed sawaalon me se har ek ke liye, har step `l` ko right ya `r` ko left le jaata hai, aur wo zyada se zyada `n` steps me milte hain, to ginti O(n^2) hai. Kul O(n^2): `n = 4000` ke liye lagbhag `8 · 10^6` steps, brute force ke `10^10` ke saamne.

**Space complexity:** sorted array ke alaava O(1) (sort O(log n) stack le sakta hai).

Dilchasp observations:

- **Jab sirf set maayne rakhe, positions nahi, tab sort allowed hai.** Yahan jawab sets ki ginti hai, to input ke order me koi jaankari nahi.
- **1 fix karo, phir baaki par 2 pointers** O(n^3) triplet problem ko O(n) ke n pair problems me badal deta hai. Ye lesson ke triplet problems wala hi kadam hai, bas pair step dhoondhne ki jagah ginta hai.
- **Ek fit ek block saabit karta hai.** Jod bound se neeche ho to left element `r` tak sabke saath fit hota hai, to 1 step `r - l` pairs ginta hai.
- **Positions ginne me barabar values khaas nahi hain.** Wo tabhi maayne rakhti hain jab sawaal alag values ke baare me ho.
- **Jod ki har nayi parat ko chauda type chahiye.** Akele samay 32 bits me aate hain; unme se 3 jode hue nahi; sets ki ginti bhi nahi.

Humne kaise test kiya:

- Brute force ne, har set aazmakar, saare chhote tests check kiye.
- `n = 1`, `n = 2` aur `n = 3` khaali aur akele set wale cases check karte hain.
- Theek `x` par baithe sets (saare barabar samay, sabse chhote 3 samay ka jod `x`) `<=` pakadte hain.
- 1 ya 2 alag values se bani lists barabar samay skip karna aur value-sets ginna pakadti hain.
- 10^9 ke paas samay, `3 · 10^9` ke paas `x`, aur `10^10` se upar ki ginti 32-bit sums aur ginti pakadte hain.
- Ghatte order me diye samay check karte hain ki hal sort karta hai.
- Kai tests me 4000 sawaal O(n^3) loops pakadte hain.

Aam galtiyan:

- Fit hone wale har pair par `r - l` ki jagah 1 jodna.
- Jahan statement "strictly kam" kehta hai wahan `<=` lagana.
- Pichhle ke barabar fixed samay skip karna.
- `x`, 3 samay ka jod, ya ginti 32 bits me rakhna.
- Sort bhool jaana, jisse "bahut bada" ki koi disha nahi rehti aur pointers asli pairs chhod dete hain.

Is chapter ke related problems: `budget-pair-count-sorted` (3 ki jagah 2 items ke saath wahi ginti wala step), `three-sum-zero-unique` (1 fix plus 2 pointers, par alag value-triplets ki list, jahan duplicates skip karna sahi hai) aur `four-sum-count-small` (ek aur fixed element, aur exact jod).

Interview follow-ups:

- **Agar total zyada se zyada `x` hona chahiye?** `<` ko `<=` karo, aur kuch nahi.
- **Agar total `lo` aur `hi` ke beech hona chahiye?** `hi + 1` se neeche ke sets gino aur `lo` se neeche ke sets ghatao. Har ginti yahi algorithm hai.
- **Agar sirf alag values ke sets chahiye?** Alag values ki list par gino, ya `i`, `l` aur `r` ke liye barabar padosi skip karo, aur har fit pair ko phir bhi sahi gino.
- **Agar `n` 10^5 hota?** Tab O(n^2) bahut dheema hai. Chhote samay ke liye, har samay ke kitne sawaal hain uski ginti aur "har total ke kitne pairs" ke 2 round ek tareeka hai; wo aage ke chapters ka topic hai.
- **4 ke sets?** 2 fix karo aur wahi pair ginti use karo: O(n^3).

**Revision card:** sort; sabse chhota `i` fix; `l = i + 1`, `r = n - 1`; `t[l] + t[r] < x - t[i]` par `r - l` jodo aur `l` badhao, warna `r` ghatao; O(n^2); 64-bit sums aur ginti; strict `<`; barabar samay skip mat karo.

**Jab two pointers dhoondhne ki jagah ginte hain, to har step ko pairs ke poore block ka hisaab dena chahiye: fit `r` tak sab ginta hai, miss `r` ko hamesha ke liye phenk deta hai.**
