## Samasya

**`a` rupees (0 ≤ a ≤ 10^9) ko 1, 2, 5, 10, 20, 50, 100, 200, 500 aur 2000 ke sabse kam coins aur notes se do. Wo sabse kam ginti chhapo. Is set ke liye, sabse badi value ke jitne fit hon utne lena, phir agli, aur aise hi aage, hamesha sabse kam deta hai.**

```text
Input:  3888
Output: 12
```

Ye problem module ke 2 ideas milati hai. Ek hai counting loop jo fixed steps chalta hai, andar ek `switch` ke saath jo har step ke liye value chunta hai. Doosra hai digit loops ka `/` aur `%` ka joda: kitne fit hote hain, aur kya bachta hai.

## Samasya samjho

**Input.** Ek amount `a`, aapke liye pehle se padhi hui.

- "Piece" kya hai? Ek coin ya ek note. 2000 ka note 1 piece hai, aur 1 rupee ka coin bhi.
- "Sabse bada pehle" rule yahan kyun chalta hai? Values ke is set ke liye ye hamesha sabse kam pieces deta hai. Humne ise 20000 tak ki har amount ke liye check kiya, aur uske upar extra bas aur 2000 ke notes hain. Statement bhi iska vaada karta hai, isliye aapko ise prove nahi karna.
- Kya ye rule har set ke liye sahi hai? Nahi. 1, 3 aur 4 ke coins ke saath, amount 6 sabse achha 3 + 3 (2 pieces) hai, par sabse bada pehle 4 + 1 + 1 (3 pieces) deta hai. Isliye kisi naye set par bina wajah ye rule kabhi mat lagao.
- `a = 0` ka kya? Kuch nahi diya jaata. `0` chhapo.
- Jawab kitna bada hai? Zyada se zyada 500010, `a = 999999999` ke liye. `int` kaafi hai.

**Output.** Ek number.

> **Note:** Values ki ginti 10 par fixed hai. Isliye main loop hamesha 10 steps chalta hai, `a` kuch bhi ho. Sirf steps ke andar ke numbers `a` ke saath badhte hain.

## Hal tak pahuncho

Ek baar me ek value `d` lo, sabse badi se.

1. `a / d` batata hai ki abhi dene wali amount me `d` ke kitne pieces fit hote hain. Use `count` me jodo.
2. `a % d` un pieces ke baad bachi amount hai. `a` ko wo set karo.
3. Agli chhoti value par jao.

Aakhri value, 1, ke baad bachi amount 0 hai.

Bina list ke 10 values par kaise jaoge? Aapke paas abhi arrays nahi hain. Isliye `k` ko 1 se 10 tak chalao, aur andar ek `switch` (Python: `if`/`elif` ki seedhi) se step `k` ke liye `d` set karo: step 1 ke liye 2000, step 2 ke liye 500, aur aise hi aage.

**Udaharan 1:** `a = 3888` → `12`

Kyun ye example? Ye pehla sample hai, aur ye saari 10 values use karta hai. 2000 ek baar fit hota hai (bacha 1888). 500 3 baar fit hota hai (bacha 388). Phir 200, 100, 50, 20, 10, 5, 2 aur 1 har ek ek baar fit hote hain. To ye 1 + 3 + 8 = 12 hai. Koi bhi value chhodo aur jawab badal jaata hai.

| d | a / d | bachi a | count |
|---|---|---|---|
| 2000 | 1 | 1888 | 1 |
| 500 | 3 | 388 | 4 |
| 200 | 1 | 188 | 5 |
| 100 | 1 | 88 | 6 |
| 50 | 1 | 38 | 7 |
| 20 | 1 | 18 | 8 |
| 10 | 1 | 8 | 9 |
| 5 | 1 | 3 | 10 |
| 2 | 1 | 1 | 11 |
| 1 | 1 | 0 | 12 |

**Udaharan 2:** `a = 1000000000` → `500000`

Kyun ye example? Ye doosra sample hai. 2000 ise bilkul divide karta hai, isliye pehla step saara kaam karta hai aur baaki 9 steps 0 jodte hain. 0 jodne wala step theek hai; wo skip nahi hota.

**Udaharan 3:** `a = 40` → `2`

Kyun ye example? Isme 20 ke 2 notes chahiye. Jo program apni list me 20 bhool gaya, wo iski jagah 10 ke 4 notes dega.

**Udaharan 4:** `a = 0` → `0`

Kyun ye example? Har `a / d` 0 hai, isliye count 0 rehta hai. Kuch special nahi chahiye, par 0 phir bhi chhapna hai.

**Observations.**

- `a % d` hamesha `d` se chhota hota hai. Isliye 2000 wale step ke baad 2000 se kam bachta hai, 500 wale step ke baad 500 se kam, aur aise hi aage.
- Zyada tar values 0, 1 ya 2 baar use hoti hain. Sirf 2000 kai baar use ho sakta hai, kyunki usse bada kuch pehle nahi aata.
- Ye dukaan ka change wala rule hai, notes ek ek gin kar nahi, `/` aur `%` se kiya hua.

### Brute force

Aise cashier ki tarah karo jo ek baar me 1 piece deta hai. Jab tak current value fit hoti hai, 1 piece do aur ghatao. Jab fit na ho, agli chhoti value par jao.

```text
READ a
count ← 0
d ← 2000
WHILE d > 0:
    WHILE a ≥ d:
        a ← a − d
        count ← count + 1
    d ← the next smaller value (0 after 1)
PRINT count
```

Ye sahi hai. Par iska andar wala loop har piece ke liye ek baar chalta hai, isliye `a = 10^9` ke liye ye 1 ki jagah 500000 baar chalta hai. Yahan ye ab bhi fast hai, kyunki 10^9 / 2000 chhota hai. Agar sabse badi value 1 hoti, ya 10^18 rupees hote, to ye bahut slow hota.

### Optimal

```text
READ a
count ← 0
FOR k FROM 1 TO 10:
    d ← the k-th value of 2000, 500, 200, 100, 50, 20, 10, 5, 2, 1
    count ← count + a / d
    a ← a % d
PRINT count
```

**Ek galat mod: ek value chhoot gayi.** 10 cases type karte waqt ek skip karna aasaan hai, maan lo 20. Code phir bhi compile hota hai aur kai amounts ab bhi sahi aati hain. Par tab 40 2 ki jagah 4 (10 ke chaar) chhaapta hai, aur pehla sample 13 chhaapta hai.

**Ek aur galat mod: sabse chhoti pehle.** Agar cases 1, 2, 5, ... chalte hain, to 1 rupee ka coin pehle aata hai aur sab kuch de deta hai. Program hamesha `a` chhaapta hai. Values ka order rule ka hissa hai.

**Teesra galat mod: `a = a % d` nahi.** Agar aap sirf `a / d` jodte ho, to amount kabhi kam nahi hoti. Har value poori amount phir se ginti hai, aur `3888` `7333` chhaapta hai.

> **Note:** Har step ko lines ka ek joda chahiye: `count += a / d;` aur phir `a = a % d;`. Agar aap pehli line likhte ho, to doosri turant likho. Ek ke bina doosri hamesha bug hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya loop bilkul 10 steps chalta hai, har value ke liye ek?
- Kya saari 10 values hain, 2000 se 1 tak, usi order me?
- Kya aap har step me `a / d` jodte ho aur phir `a = a % d` set karte ho?
- Kya print loop ke baad hai, ek baar?
- Kya `a = 0` `0` chhaapta hai?
- Kya samples `12` aur `500000` chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `a = 3888`, par code ka dry run karte hain.

[[visual:coins-dry-run]]

| k | d | count | bachi a |
|---|---|---|---|
| 1 | 2000 | 1 | 1888 |
| 2 | 500 | 4 | 388 |
| 3 | 200 | 5 | 188 |
| 10 | 1 | 12 | 0 |

`k` 4 se 9 tak ki rows Udaharan 1 ki table me hain. End me `a` 0 hai, jo saabit karta hai ki har rupee diya gaya.

**Time complexity (samay) kya hai?** Loop hamesha 10 steps chalta hai, isliye ye O(1) hai: `a = 1` aur `a = 10^9` ke liye same kaam. Brute force O(a / 2000 + answer) hai, kyunki wo har piece ke liye ek baar loop chalata hai.

**Space complexity kya hai?** O(1): `a`, `d`, `k` aur `count`.

**Interesting observations.**

- Sabse bada jawab `a = 10^9` ke liye nahi balki `a = 999999999` ke liye hai: 2000 ke 499999 notes aur phir 1999 ke liye 11 aur pieces, jo 500010 banata hai.
- Agar 1000 ka note set me wapas jod diya jaaye, to rule tab bhi chalega. 3 jaisi ajeeb value jodne se ye toot sakta hai, jaisa 1, 3, 4 wala example dikhata hai.

**Common mistakes.**

- `switch` se ek value chhod dena.
- Sabse chhoti value se upar jaana.
- `a = a % d` bhool jaana.
- Ek baar me 1 note ghatane wala loop likhna, jo chhoti top values ke saath badi amounts ke liye slow hai.

> **Note:** Is type ki problem ke liye achha test wo amount hai jisme har value ek baar lage, jaise 3888. Agar koi value missing ya galat order me hai, to wo ek test hi dikha deta hai.

**Related problems.** `notes-change-breakdown` bina loop ke 3 notes ke liye wahi `/` aur `%` steps karti hai. `count-multiples-range` `/` se ginti hai ki ek number kitni baar fit hota hai. `digits-last-to-first` loop me `% 10` aur `/ 10` dohraati hai, tools ka wahi joda.

**Interview follow-up.** Agar set 1, 3 aur 4 hota, jahan rule fail hota hai, to? Tab aapko ek se zyada choice try karni hogi, jaise 0 se `a` tak har amount ke best jawab ki table se. Ye dynamic programming hai, aur iske liye arrays chahiye, jo baad me aate hain.

**Sabse badi value se neeche jao, aur har step me `a / d` count me jodo aur `a % d` rakho.**
