## Samasya

**Ek row me `n` chooriyon ke rang `c[1..n]` aur ek number `k` diya hai. Lagaataar chooriyon ke wo blocks gino jinme koi rang `k` se zyada baar nahi aata.**

```
Input:
7 2
4 7 4 4 9 7 4

Output:
22
```

Rod ke `7 · 8 / 2 = 28` blocks hain. Unme se 6 me rang 4 teen baar hai, jo `k = 2` se zyada hai. Baaki 22 saaf hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki gina kya ja raha hai.

- **Block ek doosre ke bagal wali chooriyon ka hissa hai.** Chooriyan 2 se 5 ek block hai; chooriyan 2, 3 aur 5 nahi, kyunki choori 4 chhoot gayi.
- **Block saaf hai jab usme har rang zyada se zyada `k` baar aata hai.** Jo rang block me nahi hain, unse farak nahi padta. 1 choori ka block hamesha saaf hai, kyunki `k ≥ 1`.
- **Blocks position se gine jaate hain, content se nahi.** Rod `3 3` par block "choori 1" aur block "choori 2" 2 alag blocks hain, chahe dono rang 3 ki ek akeli choori hain.
- **Rang sirf labels hain.** Rang `10^9` jitna bada ho sakta hai, to hum rang se indexed array nahi bana sakte. Hume hash map chahiye, ya pehle rangon ko chhote numbers me badalna hoga.

Ye raha Sample 1, har choori ke number ke saath aur rang 4 wali chooriyan mark ki hui:

| choori | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| rang | 4 | 7 | 4 | 4 | 9 | 7 | 4 |
| rang 4? | haan | | haan | haan | | | haan |

`k = 2` ke saath block tabhi saaf nahi hai jab usme 4 mark ki hui chooriyon me se 3 hon. Chooriyan 1, 3 aur 4 har us block me hain jo choori 1 se shuru hokar choori 4 ya baad me khatam hota hai: 4 blocks. Chooriyan 3, 4 aur 7 har us block me hain jo choori 2 ya 3 se shuru hokar choori 7 par khatam hota hai: 2 aur blocks. Rang 7 poori rod me sirf do baar aata hai, to wo kabhi block nahi todta. `28 - 6 = 22`.

> **Note:** Interview me poochho ki rang ids kitni badi hain aur kitni chooriyan hain. `10^9` tak ki ids ka matlab hash map (ya sort karke naam badalna). `n` `2 · 10^5` tak ka matlab blocks ki ginti, `n · (n + 1) / 2`, `2 · 10^10` se aage ja sakti hai, jo 32-bit `int` me nahi aati.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and c[1..n] -> walk the rod once with a window and a colour count -> print 1 count
```

### Input ke sawaal

- Kitni chooriyan? **1 se 2 · 10^5 tak.**
- `k` kya hai? **1 se `n` tak.** `k = n` par har block saaf hai, kyunki koi rang `n` se zyada baar nahi aa sakta.
- Rang kitna bada? **1 se 10^9 tak.** Same number ka matlab hamesha same rang.
- Kya saari chooriyon ka rang same ho sakta hai? **Haan.** Tab saaf blocks theek wahi hain jinme zyada se zyada `k` chooriyan hain.

### Output ke sawaal

- Kya print karna hai? **1 integer: saaf blocks ki ginti.**
- Sabse chhota jawab kya hai? **`n`.** Har akeli choori ek saaf block hai.
- Sabse bada jawab kya hai? **`n · (n + 1) / 2`,** jab har block saaf ho. `n = 2 · 10^5` ke liye ye `20,000,100,000` hai, lagbhag `2 · 10^10`. Ek `int` sirf `2,147,483,647` tak rakhta hai. **Ginti ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch rods haath se ginte hain.

**Example 1:** Sample 1, `c = 4 7 4 4 9 7 4`, `k = 2` → `22`.

**Kyun ye example?** Window ko do baar shrink hona padta hai. Doosri baar, aakhri choori par, jaane wali pehli choori ka rang 7 hai, 4 nahi. Wahan shrink ka ek step kaafi nahi, aur left sire ka rang wo rang nahi jo `k` se upar hai. Dono baatein asli bugs pakadti hain.

**Example 2:** Sample 2, `c = 3 3 3 3 3`, `k = 1` → `5`.

**Kyun ye example?** 2 ya zyada chooriyon ke har block me rang 3 kam se kam do baar hai, to sirf 5 akeli chooriyan ginti hain. Ye sabse chhota mumkin jawab, `n`, hai, aur dikhata hai ki window har step par shrink ho sakti hai.

**Example 3:** Sample 3, `c = 1000000000 5 1000000000 1000000000`, `k = 2` → `9`.

**Kyun ye example?** Rang id allowed jitni badi hai, to "sabse bade rang" size ka array sawaal hi nahi. Sirf poori rod saaf nahi hai, to 10 me se 9 blocks ginte hain.

**Example 4:** `c = 1 2 3 4 1 1 1`, `k = 2` → `22`.

**Kyun ye example?** Jab aakhri choori aati hai, rang 1 3 baar aata hai, par left sire ki chooriyon ke rang 2, 3 aur 4 hain. Rang 1 wapas 2 par aane se pehle window ko 4 chooriyan hatani padti hain. Jo hal sirf 1 choori hatata hai wo 25 ginta hai.

Chalo choori 1 se shuru karte hain aur Example 1 haath se ginte hain, pehle slow tareeke se. Har shuruaati choori ke liye hum block ko right badhate hain aur us pehli choori par rukte hain jo kisi rang ko 3 baar la de:

- Choori 1 se shuru: 1, 2, 3 par khatam hone wale blocks saaf hain (rang 4 1, 1, 2 baar aata hai). Choori 4 par rang 4 3 baar aata hai. Ruko. 3 saaf blocks.
- Choori 2 se shuru: rang 7, 4, 4, 9, 7 choori 6 tak theek hain. Choori 7 par rang 4 3 baar aata hai. 5 saaf blocks.
- Choori 3 se shuru: choori 6 tak theek, choori 7 rang 4 ke 3 bana deti hai. 4 saaf blocks.
- Choori 4 se shuru: chooriyan 4 se 7 me rang 4 do baar hai. 4 saaf blocks.
- Choori 5 se shuru: 3 saaf blocks. Choori 6 se: 2. Choori 7 se: 1.

Total: `3 + 5 + 4 + 4 + 3 + 2 + 1 = 22`.

Observations:

- **Saaf block ke andar ka block saaf hai.** Chooriyan hatana har rang ki ginti sirf ghata sakta hai. To ek baar block saaf nahi raha, to use rakhne wala har lamba block bhi saaf nahi. Isiliye upar har walk pehli kharaab choori par ruk sakti thi.
- **Stops sirf right jaate hain.** Start 1 choori 4 se pehle ruka, start 2 choori 7 se pehle, aur baad ke starts kabhi ruke hi nahi. Jab start right jaata hai, pehli kharaab choori sirf right ja sakti hai ya gaayab ho sakti hai.
- **Fixed end ke liye saaf blocks starts ki ek range hain.** Agar `l` se `r` tak ka block saaf hai, to `l + 1` se `r`, `l + 2` se `r`, aur aise hi `r` se `r` tak ke blocks bhi saaf hain. Ye `r - l + 1` blocks hain, sab `r` par khatam.
- **Jab nayi choori aati hai, sirf uska rang `k` se upar ja sakta hai.** Baaki har rang ki ginti nahi badli. To window sirf naye rang ki wajah se kharaab hoti hai, aur theek tab phir achhi hoti hai jab naya rang wapas `k` par aaye.

To plan: har end `r` ke liye sabse chhota `l` dhoondho jisse block `l..r` saaf ho, aur `r - l + 1` jodo.

**Pehle ek galat raasta.** Window ek baar me 1 choori badhti hai, to lagta hai wo sirf "1 zyada" ho sakti hai, aur 1 removal use theek kar dega. Chalo `if (cnt[c[r]] > k)` likhte hain, left se 1 choori hatate hain, aur ginte hain. Example 4 par aakhri choori ka rang 1 hai, aur uski ginti 3 ho jaati hai. Hum left se 1 choori hatate hain, par us choori ka rang 2 hai: rang 1 ab bhi 3 par hai, aur hum `r - l + 1 = 5` blocks ginte hain, jinme se kuch me rang 1 teen baar hai. Jawab 25 aata hai. **Lekin ye galat jawab hai!** Jawab 22 hai. **Seekh: window sirf naye rang ki ginti me 1 zyada hai. Chooriyon me wo kai zyada ho sakti hai. Naye rang ko check karne wale `while` se shrink karo, aur use jitna chahiye utna chalne do.**

**Doosra galat raasta.** Koi loop ko `while (cnt[c[l]] > k)` likhta hai: "jab tak left sire ki choori dikkat hai, hatate raho". Sample 1 par, aakhri choori par, rang 4 3 par pahunchta hai, par left sire ki choori (choori 2) ka rang 7 hai, jo sirf do baar aata hai. Loop condition false hai, kuch nahi hat-ta, aur code choori 7 par khatam hone wale 6 blocks ginta hai, jinme rang 4 teen baar wale blocks bhi hain. **Lekin ye galat jawab hai!** Ye 24 print karta hai, 22 nahi. **Seekh: us rang ko test karo jo toot sakta hai, jo abhi aaya. Left sire ka rang sirf wo hai jise hum hatate hain.**

**Teesra galat raasta, type me.** Loop sahi hai, ginti ek `int` hai. 2 · 10^5 chooriyon ki rod par `k = n` ke saath har block saaf hai aur ginti lagbhag `2 · 10^10` hai. Java me overflow hone wala `int` bina kisi error ke ghoom jaata hai, aur program aisa number print karta hai jo `2^32` ke kisi multiple se galat hai. **Seekh: counter ka type chunne se pehle likho ki wo sabse badi kaunsi value tak pahunch sakta hai.**

### Brute force

Seedha tareeka slow haath wali ginti hai: har choori se ek block shuru karo, rangon ki nayi ginti rakho, right badhao, aur `k` se aage jaane wale pehle rang par ruko.

```
total = 0
for i = 1 .. n:
    cnt = empty map
    for j = i .. n:
        cnt[c[j]] += 1
        if cnt[c[j]] > k: break
        total += 1
print total
```

Ye saaf taur par sahi hai: har start ke liye ye theek wahi ends ginta hai jo pehli kharaab choori se pehle hain, aur pehle observation se har baad wala end bhi kharaab hai. `break` sirf usi observation ki wajah se allowed hai.

Ye kitna slow hai? Jab `k` chhota ho, har walk jaldi rukti hai aur brute force tez hai. Jab `k` bada ho, walks lambi hain. `k = n` par koi walk jaldi nahi rukti, aur kul kaam `n · (n + 1) / 2` hai, `n = 2 · 10^5` ke liye lagbhag `2 · 10^10` map operations. C++ version hamare sabse bade tests par 20 seconds se zyada chalta hai, 1 second ki limit ke saamne. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Start `i + 1` ki walk chooriyon `i + 1, i + 2, ...` ki ginti phir se banati hai jo start `i` ki walk pehle hi gin chuki. 2 windows me sirf choori `i` ka farak hai. To naya map banane ki jagah hum purane map se choori `i` nikaal sakte hain.

### Optimal

**1 window** `c[l..r]` aur ek hash map `cnt` rakho jisme andar ke har rang ki ginti ho. `r` ko pehli choori se aakhri tak chalao. Har naye `r` ke liye:

1. **Badhao:** `x = c[r]`, phir `cnt[x] += 1`.
2. **Jab tak tooti hai shrink karo:** jab tak `cnt[x] > k`, `cnt[c[l]] -= 1` karo aur `l` ko 1 right le jao.
3. **Gino:** window `l..r` ab `r` par khatam hone wala sabse lamba saaf block hai, to `r - l + 1` jodo.

Chalo Example 1 ko 0-based indexes ke saath chalate hain, jaise code me. `k = 2`.

| r | x = c[r] | jodne ke baad cnt[x] | hataaye | window | jodta hai | total |
|---|---|---|---|---|---|---|
| 0 | 4 | 1 | kuch nahi | 0..0 | 1 | 1 |
| 1 | 7 | 1 | kuch nahi | 0..1 | 2 | 3 |
| 2 | 4 | 2 | kuch nahi | 0..2 | 3 | 6 |
| 3 | 4 | 3 | index 0 (rang 4) | 1..3 | 3 | 9 |
| 4 | 9 | 1 | kuch nahi | 1..4 | 4 | 13 |
| 5 | 7 | 2 | kuch nahi | 1..5 | 5 | 18 |
| 6 | 4 | 3 | indexes 1 (rang 7) aur 2 (rang 4) | 3..6 | 4 | 22 |

Jawab 22 hai, slow ginti jaisa hi. Row 6 dekho: jaane wali pehli choori ka rang 7 hai, aur uske jaane ke baad bhi rang 4 3 par hai. Sirf doosra removal rang 4 ko wapas 2 par laata hai. Yahi `while` ka kaam hai.

Dhyan do ki column "jodta hai" theek har choori par khatam hone wale saaf blocks ki ginti hai, aur starts se slow ginti ne `3 + 5 + 4 + 4 + 3 + 2 + 1` diya tha. 2 lists alag hain, kyunki ek end se ginti hai aur doosri start se, par dono ka jod 22 hai. Har saaf block ek hi baar gina jaata hai, kisi bhi tarah.

> **Note:** Window ki ginti `r - l + 1` **har** step par judti hai, sirf tab nahi jab window sabse lambi ho. Har step `r` par khatam hone wale saaf blocks ginta hai, aur har saaf block kahin na kahin khatam hota hai, to saare `r` par jod har saaf block ko theek ek baar ginta hai.

**Ye tez kyun hai?** Har choori window me ek baar aati hai, jab `r` us tak pahunchta hai, aur zyada se zyada ek baar jaati hai, jab `l` use paar karta hai. Poore run me `r` `n` baar chalta hai aur `l` zyada se zyada `n` baar. `for` loop ke andar ka `while` loop kul milakar zyada se zyada `n` steps karta hai, har choori par nahi. Hash map ke saath har step average `O(1)` hai, to poora run `O(n)` hai.

**C++.**

```cpp
unordered_map<int, int> cnt;
cnt.reserve(2 * n);
int l = 0;
long long total = 0;
for (int r = 0; r < n; r++) {
    int x = c[r];
    cnt[x]++;
    while (cnt[x] > k) {
        cnt[c[l]]--;
        l++;
    }
    total += r - l + 1;
}
```

`cnt.reserve(2 * n)` har rang ke liye pehle se jagah bana deta hai, taaki badhte waqt map baar baar khud ko dobara na banaye. `cnt[x]++` pehli baar dikhe rang ki entry 0 ke saath banata hai. Bound check `cnt[x] > k` `while` me baitha hai, theek wahan jahan `l` chalta hai, jaise lesson me. `total` `long long` hai, aur `r - l + 1` ek `int` hai jo jodte waqt chauda ho jaata hai.

**Java.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
int l = 0;
long total = 0;
for (int r = 0; r < n; r++) {
    int x = c[r];
    cnt.merge(x, 1, Integer::sum);
    while (cnt.get(x) > k) {
        cnt.merge(c[l], -1, Integer::sum);
        l++;
    }
    total += r - l + 1;
}
```

`cnt.merge(x, 1, Integer::sum)` 1 jodta hai, ya rang naya ho to 1 rakhta hai. `cnt.merge(c[l], -1, Integer::sum)` 1 ghatata hai. `cnt.get(x)` ek `Integer` deta hai, aur use `k` se milana use `int` me unbox karta hai, jo yahan safe hai. 2 `Integer` objects ko `==` se milana safe nahi hota, to ek taraf `int` rakho. `total` ek `long` hai.

**Ye sahi kyun hai?** Ek end `r` fix karo aur maan lo `L(r)` sabse chhota start hai jiske liye `c[L(r)..r]` saaf hai. Pehle observation se, `L(r)` se `r` tak ka har start saaf block deta hai aur `L(r)` se pehle ka har start aisa block jo saaf nahi, to `r` par theek `r - L(r) + 1` saaf blocks khatam hote hain. Saath hi `r` badhne par `L(r)` kabhi left nahi jaata: saaf block `c[x..r + 1]` me `c[x..r]` hai, jo bhi saaf hona chahiye, to `L(r + 1) ≥ L(r)`. Loop step `r` ko `l = L(r - 1)` se shuru karta hai. Block `c[l..r - 1]` saaf tha, to `c[r]` jodne ke baad sirf rang `x` `k` se upar ho sakta hai. `while` left se chooriyan theek tab tak hatata hai jab tak `x` wapas `k` par na aa jaaye, aur us pal har rang zyada se zyada `k` hai, to block saaf hai, aur ek step pehle saaf nahi tha. To loop ke baad `l = L(r)`, aur code `r - L(r) + 1` jodta hai. Saare `r` par jod har saaf block ek baar ginta hai.

**Ye `atMost` aur `exactly` se kaise juda hai?** Ye problem khud ek `atMost` ginti hai: "har rang zyada se zyada `k`". Lesson ne dikhaya ki "theek `k`" wali gintiyan 2 `atMost` gintiyon se aati hain: `atMost(k) - atMost(k - 1)`. Yahan wo un blocks ko ginega jinka sabse zyada aane wala rang theek `k` baar aata hai. Wahi function, do baar bulaya, iska jawab dega.

**Complexity boxes.** Brute force `O(n^2)` hai. Kya sorting madad kar sakti hai? Nahi: blocks ko asli order chahiye. Kya binary search madad kar sakti hai? Har end ke liye hum sabse chhota saaf start binary search kar sakte hain, par bina extra structure ke block saaf hai ya nahi check karna `O(length)` leta hai, to ye behtar nahi. Hash map ke saath `O(n)` sabse achha hai jiski hum ummeed kar sakte hain, kyunki hume har rang padhna hai, aur window wahan pahunchti hai kyunki starts sirf aage badhte hain.

## Code likho

Agar table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `while` abhi aaye rang ko test karta hai, `cnt[c[r]] > k`?
- Kya ye `while` hai, `if` nahi?
- Kya ginti `r - l + 1` har step par, shrink ke baad, judti hai?
- Kya `total` 64-bit hai?
- Kya map khaali shuru hota hai, aur kya har rang ki ginti pehli baar dikhne par 0 se banti hai?
- Kya input tez padha ja raha hai? 2 · 10^5 numbers ke liye C++ me `ios::sync_with_stdio(false)` aur Java me `In` class chahiye.

**Input size ke baare me.** 10 digits wale 2 · 10^5 rangon ki rod lagbhag 2.2 MB hoti, jo hamare tests ki allowed size se upar hai. To sabse lambe tests chhoti rang ids use karte hain (1 se 3, 1 se 50, ya same rang ke runs), aur 10^9 ke paas wali ids ke tests 8 · 10^4 chooriyon par rukte hain. Chhoti ids bhi `2^31 - 1` se kaafi aage ke jawab deti hain.

**Contests me hash maps ke baare me.** Jaan boojh kar takraane ke liye chuni gayi ids wala `unordered_map` bahut slow kiya ja sakta hai. Hamare tests random ids use karte hain. Agar iski chinta ho, to rangon ki copy sort karo, har rang ko alag rangon ki sorted list me uski position se badlo, aur counts ka seedha array use karo. C hal theek yahi karta hai, kyunki C me hash map nahi hai: `qsort`, duplicates hatao, har rang binary search karo. Ye ek baar `O(n log n)` leta hai aur phir window array par chalti hai.

**Brute force ke saamne test karo.** Window par bharosa karne ka sabse jaldi tareeka stress test hai: `n` 10 tak wali random rods, rang 1 se 3, `k` 1 se 3, aur judge ki tarah brute force. Ye `while` ki jagah `if` kuch hi tries me pakad leta hai, kyunki rang aksar doosre rangon ke peeche jama hote hain. Left rang wala check bhi utni hi jaldi pakadta hai. `int` overflow ye nahi pakdega; uske liye jaan boojh kar bada test chahiye, isiliye hidden tests me bade `k` ke saath 2 · 10^5 chooriyon ki rods hain.

**Overflow kaisa dikhta hai.** 2 · 10^5 chooriyon ki rod par jahan har block saaf hai, jawab 20000100000 hai. `int total` wala Java hal -1474736480 print karta hai: asli value minus 5 · `2^32`. Program ant tak chalta hai, blocks ki negative ginti print karta hai, aur koi warning nahi deta.

[[code-tabs]]

C++ aur Java code step by step milte hain: `n`, `k` aur rang padho, hash map ke saath window chalao, total print karo. Python version `dict` aur wahi loop use karta hai; Python integers kabhi overflow nahi hote. C version pehle rangon ke naam badalta hai aur phir counts ke array par wahi window chalata hai. JavaScript ek `Map` use karta hai, aur uske numbers lagbhag `9 · 10^15` tak har poora number theek rakhte hain, to lagbhag `2 · 10^10` ki ginti safe hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum window ko badhte, kisi rang ke `k` se aage jaane par shrink hote, aur har choori par khatam hone wale saaf blocks ki ginti judte dekhte hain.

[[visual:bangle-rod-dry-run]]

Jod 1, 2, 3, 3, 4, 5, 4 hain, aur total 22 hai. Index 6 par window 2 chooriyan hatati hai: pehli ka rang 7 hai, aur sirf doosri rang 4 ko wapas 2 par laati hai.

**Time complexity:** average `O(n)`. `r` `n` baar chalta hai aur `l` zyada se zyada `n` baar, aur har step 1 hash map update hai. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` map steps hain, jab `k` bada ho to brute force ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** hash map ke liye `O(n)`, jisme har alag rang ki zyada se zyada 1 entry hai. Jin entries ki ginti 0 par aa jaaye wo reh sakti hain; unse koi nuksaan nahi.

Dilchasp observations:

- **"Achhe block ka har hissa achha hai" asli property hai.** Ye har end ke achhe starts ko ek range banati hai, aur left end ko sirf aage badhne deti hai. Iske bina window kaam nahi karti.
- **Naya element hi akela shak ke ghere me hai.** Jab window pehle achhi thi, to sirf abhi aaya rang use tod sakta hai. Ye "kya poori window achhi hai?" ko 1 comparison bana deta hai.
- **End se ginna standard trick hai.** Har `r` ke liye window `r` par khatam hone wale achhe blocks ki ginti `r - l + 1` deti hai. Iska jod saare achhe blocks ginta hai, bina kisi ko list kiye.
- **Removals chooriyon me hote hain, tootna rangon me.** Window 1 rang ki ginti me "1 upar" ho sakti hai aur phir bhi use kai removals chahiye. Isiliye loop `while` hai.
- **Jawab `n^2` ki tarah badhta hai.** In limits par blocks ki gintiyon ko lagbhag hamesha 64 bits chahiye.

Humne ise kaise test kiya:

- Brute force ne, har start ke liye naye map ke saath, har chhota test check kiya.
- Rods jahan `k` se aage jaane wala rang doosre rangon ki chooriyon ke peeche baitha hai, `if` aur left rang wala check pakadti hain.
- `k = 1` ke saath 1 rang ki rods sabse chhota jawab, `n`, deti hain; `k = n` wali rods sabse bada, `n · (n + 1) / 2`.
- Bade `k` ke saath 2 · 10^5 chooriyon ki rods ginti ko lagbhag `2 · 10^10` tak le jaati hain, jo `int` todta hai, aur brute force ko lagbhag `2 · 10^10` steps chalwati hain.
- `10^9` tak ki ids check karti hain ki hal rang se array index nahi karta.

Aam galtiyan:

- `while` ki jagah `if` se shrink karna.
- `cnt[c[r]] > k` ki jagah `cnt[c[l]] > k` test karna.
- `r - l + 1` sirf tab jodna jab window ab tak sabse lambi ho, jo saare saaf blocks ki jagah sabse lamba saaf block ginta hai.
- Total ko 32-bit `int` me rakhna.
- Counts ke liye size `10^9 + 1` ka array banana, jise lagbhag 4 GB chahiye.
- Java me 2 `Integer` objects ko `==` se milana.

Is chapter ki related problems: `exact-k-distinct-subarrays` (`atMost(k) - atMost(k - 1)` se gintiyan, isi counting step par bani), `longest-k-distinct-letters` (wahi window aur map, par ginne ki jagah sabse lambi window rakhti hai) aur `count-subarrays-product-below` (wahi "`r - l + 1` jodo" ginti, rangon ki gintiyon ki jagah product ke saath).

Interview follow-ups:

- **Agar wo blocks chahiye jinka sabse zyada aane wala rang theek `k` baar aata ho to?** Wo `atMost(k) - atMost(k - 1)` hai: wahi function do baar chalao aur ghatao.
- **Agar ginti ki jagah sabse lamba saaf block chahiye to?** Wahi loop rakho aur jodne ki jagah `max(best, r - l + 1)` record karo.
- **Agar alag rangon ki alag limits hon to?** Har rang ki limit store karo aur `cnt[x] > limit[x]` test karo. Sirf naya rang window tod sakta hai, to aur kuch nahi badalta.
- **Agar sawaalon ke beech rod update ho to?** Tab ek window pass kaafi nahi; har sawaal ke jawab ko naya pass chahiye, ya kaafi bhaari structure.
- **Agar ids `unordered_map` todne ke liye chuni gayi hon to?** Sort karke rangon ke naam badlo, ya random seed wala custom hash use karo.

**Revision card:** window `[l, r]` ke liye hash map `cnt`; `c[r]` jodo; `while (cnt[c[r]] > k)` `c[l]` hatao; 64-bit total me `r - l + 1` jodo; `O(n)`; jaal: `while` ki jagah `if`, left rang check karna, `int` total.

**Jis property ko har chhota block bhi rakhta hai, uske blocks ginne ke liye har position par khatam hone wale blocks gino: window unhe `r - l + 1` ke roop me deti hai.**
