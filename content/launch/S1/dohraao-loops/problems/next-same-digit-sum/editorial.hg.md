## Samasya

**Hitesh Junagadh me bus pass counter chalata hai. Bhanuben ke paas pass number `n` hai (1 ≤ n ≤ 10^5) aur use same digit sum wala agla pass chahiye. Wo sabse chhota number `m` chhaapo jo `n` se bada ho aur jiska digit sum `n` jaisa ho.**

```text
Input:  19
Output: 28

Input:  999
Output: 1899
```

Ye problem 2 loop ideas jodta hai. Bahar wala loop ek **search** hai: `m = n + 1`, `n + 2`, aur aise hi try karo, aur pehle chalne wale `m` par ruko. Andar wala loop wahi digit loop hai jo `m` ke digits jodta hai. Naye hunar ye hain ki 2 loops ek doosre ke variables ko nuksaan na pahunchayein, aur chalane se pehle pakka karo ki search hamesha rukti hai aur bahut der nahi leti.

## Samasya samjho

**Input.** 1 line jisme 1 number `n` hai. Starter me ye pehle se padha hua hai.

**Output.** 1 line jisme 1 number: jawab `m`.

Chalo pehle dhyaan wale sawaal poochhte hain.

- Digit sum kya hai? Saare digits jodo: 2023 ke liye ye 2 + 0 + 2 + 3 = 7 hai. 0 kuch nahi jodta.
- Kya `m` ko `n` se sach me bada hona chahiye? **Haan.** `n` ka apna digit sum to hamesha uska hi hai, isliye agar `m = n` allowed hota, to har jawab `n` hota.
- Kya jawab hamesha hota hai? **Haan.** `n` ke aakhir me ek 0 likho: wo `10 × n` hai. Usme wahi digits aur ek 0 hai, yaani same digit sum, aur wo `n` se bada hai.
- Jawab kitna door ho sakta hai? `10 × n` tak. `n = 10` ke liye digit sum 1 hai, aur digit sum 1 wala agla number 100 hai. Sabse bade `n`, 10^5, ke liye jawab 10^6 hai.
- Kya jawab me `n` jitne hi digits hote hain? **Hamesha nahi.** 999 ke liye jawab 1899 me 4 digits hain.

> **Note:** "`n` se bada" ka matlab hai ki search `n + 1` se shuru hoti hai. `n` se shuru karna search problems ka sabse aam bug hai: shuru wala number khud se match kar jaata hai.

## Hal tak pahuncho

Chalo chhote numbers par haath se search karte hain aur tries tables me likhte hain.

**Udaharan 1:** `n = 19` → `28`

Kyun ye example? Ye pehla sample hai, aur iski search itni chhoti hai ki har try dikh sake.

19 ka digit sum 1 + 9 = 10 hai. Ab hum 19 ke baad ke numbers try karte hain.

| m | m ka digit sum | 10 ke barabar? |
|---|---|---|
| 20 | 2 | nahi |
| 21 | 3 | nahi |
| 22 | 4 | nahi |
| 23 | 5 | nahi |
| 24 | 6 | nahi |
| 25 | 7 | nahi |
| 26 | 8 | nahi |
| 27 | 9 | nahi |
| 28 | 10 | haan |

9th try match karta hai, isliye jawab 28 hai.

**Udaharan 2:** `n = 10` → `100`

Kyun ye example? Iska digit sum sabse chhota, 1, hai, aur search lambi hai. Ye dikhata hai ki jawab bahut door ho sakta hai, aur humse poochhwata hai ki kitna door.

2-digit number kam se kam 1 wale digit se shuru hota hai. To digit sum 1 ka matlab hai pehla digit 1 aur doosra 0, aur wo khud 10 hai. Isliye 11 se 99 me se koi nahi chalta. Phir 100 ka digit sum 1 + 0 + 0 = 1 hai. Search 90 tries karti hai.

| m ki range | Usme sabse chhota digit sum | Kya ye 1 ho sakta hai? |
|---|---|---|
| 11 se 19 | 2 | nahi |
| 20 se 99 | 2 | nahi |
| 100 | 1 | haan |

**Udaharan 3:** `n = 999` → `1899`

Kyun ye example? Ye doosra sample hai. Digit sum 27 hai, jo 3-digit number ka sabse bada ho sakta hai, isliye koi 3-digit jawab nahi hai aur jawab me 1 digit badh jaata hai.

1000 se aage, baaki 3 digits ka sum 26 hona chahiye, kyunki pehla digit 1 hai. Sabse chhota aisa number sabse bade digits aakhir me rakhta hai: 1 8 9 9. Isliye jawab 1899 hai, 900 tries ke baad.

**Udaharan 4:** `n = 909` → `918`

Kyun ye example? Iske beech me ek 0 hai. Digit sum 18 hai. Tries 910, 911, …, 917 ke digit sums 10 se 17 hain, aur 918 ka 18. 0 digit koi khaas case nahi banata: wo bas kuch nahi jodta.

**Humne kya seekha?**

1. Humein `n` ka digit sum ek baar, search se pehle, chahiye. Ise `target` kaho.
2. Search `m` ko `n + 1` se upar try karti hai aur pehle aise `m` par rukti hai jiska digit sum `target` ke barabar ho.
3. Har `m` ke digit sum ko apna digit loop chahiye, ek sum ke saath jo 0 se shuru ho.

**Search hamesha kyun rukti hai, aur kitni jaldi?** Upar humne dikhaya ki `10 × n` ka digit sum hamesha `n` jaisa hai aur wo bada hai. Isliye search zyada se zyada `10 × n` par ruk jaati hai. Matlab zyada se zyada `10 × n − n = 9 × n` tries. 10^5 tak ke `n` ke liye ye zyada se zyada 9 × 10^5 tries hain. Har try zyada se zyada 7 rounds ka digit loop chalata hai, kyunki har `m` zyada se zyada 10^6 hai, jisme 7 digits hain. To poori search zyada se zyada lagbhag 6.3 × 10^6 chhote steps hai, jo Python me bhi tez hai.

| n | Jawab | Tries |
|---|---|---|
| 19 | 28 | 9 |
| 10 | 100 | 90 |
| 999 | 1899 | 900 |
| 100000 | 1000000 | 900000 |

Aakhri row hamare bounds ke liye sabse bura case hai: search sach me `10 × n` tak jaati hai.

> **Note:** `while (true)` jaisa search loop likhne se pehle ek wajah dhoondho ki use rukna hi hai. Yahan wajah `10 × n` hai. Sochne ki wahi ek line tumhe sabse bada jawab bhi batati hai, isliye tum jaante ho ki 32-bit `int` kaafi hai.

**Observations.**

- Fark dekho: 28 − 19 = 9, 100 − 10 = 90, 1899 − 999 = 900 aur 918 − 909 = 9. Ye sab 9 ke multiples hain. Ye sanyog nahi hai: ek number aur uska digit sum 9 se divide karne par hamesha same remainder chhodte hain. Isliye same digit sum wale 2 numbers me 9 ke multiple ka fark hota hai.
- Jab `n` ka aakhri digit 0 nahi hai aur dahaai ka digit 9 nahi hai, to jawab bas `n + 9` hai. 9 jodna 10 jodne aur 1 ghatane jaisa hai: dahaai ka digit 1 badhta hai aur aakhri digit 1 ghatta hai, isliye sum same rehta hai. 19 → 28 aur 909 → 918 iske udaharan hain.
- Gol numbers, jaise 10, 50000 ya 100000, ki search sabse lambi hoti hai.

### Brute force

Ek pehli, bilkul seedhi yojana: `n + 1` se `10 × n` tak har number dekho, poori range jahan jawab hona hi hai, aur pehla match yaad rakho.

```text
READ n
target ← digit sum of n
answer ← -1
FOR m FROM n + 1 TO 10 × n:
    IF answer = -1 AND digit sum of m = target THEN answer ← m
PRINT answer
```

Ye sahi hai, kyunki range me jawab pakka hai aur hum pehla match rakhte hain. Par ye hamesha poori range, `9 × n` numbers, chalta hai, tab bhi jab jawab pehla hi try ho, jaise 19 ke liye. Ilaaj bas pehle match par rukna hai.

**Ek galat mod: `n` se shuru karna.** Agar search `m ← n` se shuru ho, to pehla try khud `n` hai, aur uska digit sum to `target` hi hai. Program har input ke liye `n` chhaapta hai: 19 ke liye 28 ki jagah 19.

### Optimal

Upar ki taraf search karo aur pehle match par ruko.

```text
READ n
target ← 0
x ← n
WHILE x > 0:
    target ← target + (x mod 10)
    x ← x div 10
m ← n + 1
LOOP FOREVER:
    s ← 0
    x ← m
    WHILE x > 0:
        s ← s + (x mod 10)
        x ← x div 10
    IF s = target THEN STOP THE LOOP
    m ← m + 1
PRINT m
```

Isme 3 chhote faisle maayne rakhte hain.

1. **Dono digit loops ek copy `x` par chalte hain.** Pehla `n` ko surakshit rakhta hai, doosra `m` ko. Digit loop hamesha apne variable ko 0 karke khatam hota hai, isliye wo kabhi wo variable nahi hona chahiye jiski humein abhi zaroorat hai.
2. **`s ← 0` aur `x ← m` har try ke liye phir se aate hain.** Har `m` ko apne digits ka naya sum chahiye.
3. **`m ← m + 1` jaanch ke baad aata hai.** Jab jaanch match karti hai, hum `m` badalne se pehle ruk jaate hain, isliye `m` hi jawab hai.

**Ek aur galat mod: khud `m` ke digits lena.** Agar andar wala loop copy ki jagah `m` ko divide kare, to uske baad `m` 0 hai. `m++` use 1 banata hai, agla try 1 jaanchta hai, jo phir 0 banta hai, phir 1. Jab tak digit sum 1 na ho, search aage nahi badhti, aur judge kehta hai **Time limit exceeded**.

**Teesra galat mod: khud `n` ke digits lena.** Agar target `n` ko divide karke nikaala jaaye, to baad me `n` 0 hai aur search `m = 1` se shuru hoti hai. Ye us digit sum wala sabse chhota number dhoondhti hai, jo `n` ya usse bhi chhota ho sakta hai: 19 ke liye ye 19 chhaapti hai, aur 1000 ke liye 1.

> **Note:** Saare 3 galat mod ek hi sawaal se aate hain: "ye variable abhi kahan khada hai?" Digit loop ke baad, jis number par loop chala wo 0 hai. Hamesha poochho ki loop kaunse variables badalta hai, aur agar value abhi chahiye to use ek copy do.

## Code likho

Submit karne se pehle ye list dekho.

- Kya `target`, `n` ki ek copy ka digit sum hai?
- Kya search `n + 1` se shuru hoti hai?
- Kya `s = 0` aur `x = m` search loop ke andar, digit loop se pehle, set hain?
- Kya digit loop sirf copy `x` badalta hai?
- Kya jaanch `s == target`, `m++` se pehle aati hai?
- Kya tum pehle match par `break` (ya flag) se search rokte ho?
- Kya `1` 10 chhaapta hai, aur `100000` 1000000?

**Kya `int` kaafi hai?** Haan. Jawab zyada se zyada `10 × n` hai, jo zyada se zyada 10^6 hai, 2147483647 se bahut neeche. Digit sums zyada se zyada 9 × 7 = 63 hain.

**`break` ya flag?** Dono theek hain. `break` ke saath loop `while (true)` hai aur match use khatam karta hai. Flag ke saath, loop se pehle `found = false` likho, `while (!found)` chalao, match par `found = true` set karo, aur `m++` sirf tab karo jab match na ho. `break` wala roop chhota hai, aur `10 × n` wala tark batata hai ki ye hamesha nahi chal sakta.

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 19`, par code ka dry run karte hain.

[[visual:next-sum-dry-run]]

| Try | m | s | s = target? |
|---|---|---|---|
| 1 | 20 | 2 | nahi |
| 2 | 21 | 3 | nahi |
| 3 | 22 | 4 | nahi |
| 4 | 23 | 5 | nahi |
| 5 | 24 | 6 | nahi |
| 6 | 25 | 7 | nahi |
| 7 | 26 | 8 | nahi |
| 8 | 27 | 9 | nahi |
| 9 | 28 | 10 | haan |

Search se pehle, pehla digit loop copy 19 ko 0 bana deta hai aur `target = 10` deta hai, jabki `n` abhi bhi 19 hai. Try 9 me sums milte hain, loop rukta hai, aur program 28 chhaapta hai.

Doosre sample, `999`, ke liye search 1000 se 1899 tak 900 tries karti hai, aur 1899 chhaapti hai.

**Haath se try karne ke liye aur tests.**

- `1` → 10 aur `2` → 11: sabse chhote inputs.
- `9` → 18: 1 digit se 2 tak.
- `10` → 100: 90 tries ki lambi search.
- `100000` → 1000000: sabse lambi search, 900000 tries.

**Humne kaise jaancha.** Hamara brute force digit sums numbers ke text se leta hai aur `n + 1` se `10 × n` tak poori range dekhta hai. Ye alag tareeke se kaam karta hai, isliye ye ek achhi alag jaanch hai. Humne dono ko bahut se random `n` par, gol numbers par, nines ki lines par aur sabse bade `n` par chalaya. Wo hamesha milte hain.

**Time complexity (samay) kya hai?** Search zyada se zyada `9 × n` tries karti hai, aur har try zyada se zyada 7 rounds ka digit loop chalata hai. To ye O(gap × digits) hai, jahan gap `n` se jawab tak ki doori hai. Sabse bure case, `n = 10^5`, me ye lagbhag 9 × 10^5 tries aur lagbhag 6.3 × 10^6 chhote steps hain. Zyaadatar inputs ke liye gap bahut chhota hai, aksar bas 9. Brute force hamesha `9 × n` tries karta hai.

**Space complexity kya hai?** O(1): sirf `n`, `target`, `m`, `x` aur `s`.

**Aam galtiyan.**

- Search `n` se shuru karna, jisse khud `n` chhapta hai.
- Khud `m` ke digits lena, jisse search atak jaati hai.
- Khud `n` ke digits lena, jisse search 1 se shuru hoti hai.
- `s = 0` sirf ek baar, search se pehle, set karna.
- Jaanch se pehle `m++` karna, jisse chhapa value 1 zyada hota hai.
- Pehle ye jaanche bina `while (true)` likhna ki loop ko khatam hona hi hai.

> **Note:** Jaldi self-test ke liye `19`, `10`, `999` aur `100000` chalao. Ye ek chhoti search, ek lambi, 1 zyada digit wala jawab, aur time ka sabse bura case cover karte hain.

**Dilchasp observations.**

- Kyunki gap hamesha 9 ka multiple hai, search sirf `n + 9`, `n + 18`, `n + 27`, aur aise hi try kar sakti thi, aur 9 guna kam kaam karti. Hamari seedhi search kaafi tez hai, isliye hum use rakhte hain, par ye yaad rakhne layak speed-up hai.
- Gol number ke liye, yaani ek digit `d` jiske baad `k` zeros hon, jawab hai ek 1, phir `k` zeros, phir digit `d − 1`. Isliye 50000 deta hai 100004, 90 deta hai 108, aur 10 deta hai 100.

**Related problems.** `sum-of-digits-big` ek bade number ke digits usi digit loop se jodta hai. `lucky-ticket-next` ek aur "agla match karne wala number dhoondho" search hai jiske andar digit loop hai. `happy-number-steps` ek aisa loop hai jo rukne wala value aane tak chalta hai, har round me naye digit sum ke saath.

**Interview follow-up.** Agar `n` 10^18 ho sakta, to? Tab har 9th number try karna bhi bahut dheema ho sakta tha. Tum jawab digits se banaoge: daayein se, pehla aisa digit dhoondho jo 1 badh sake jabki uske daayein ke digits baaki sum utha sakein, use badhao, aur uske daayein ke digits ko us baaki sum ke sabse chhote kram se bharo. Isme sirf lagbhag 20 chhote steps lagte hain, par ise sahi karne me dhyaan chahiye, aur hamari dheemi search iske liye perfect checker hai.

**Same digit sum wala agla number dhoondhne ke liye, `n` ki copy par target nikaalo, `m` ko `n + 1` se upar try karo, `m` ki copy ke digits naye sum me jodo, aur pehle match par ruko: `10 × n` hamesha match karta hai, isliye search hamesha khatam hoti hai.**
