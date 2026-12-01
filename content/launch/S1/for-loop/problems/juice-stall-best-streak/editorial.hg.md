## Samasya

**Dimpy ke paas apne juice stall ke `n` dinon ka profit ya loss hai (1 ≤ n ≤ 10^5, har ek −10^9 se 10^9 tak). Lagatar dinon ke ek non-empty block ka sabse bada sum chhapo. Ek loop use karo jo "aaj khatam hone wale block ka best sum" rakhe, 64 bits me.**

```text
Input:  7
        -3 5 -2 6 -10 4 3
Output: 9
```

Ye is chapter ka sabse mushkil problem hai, aur ek mashhoor problem bhi. Lagbhag `n × n / 2` blocks hain, try karne ke liye bahut zyada. Trick ye hai ki har din ke liye ek chhota sawaal poochho, aur aaj ka jawab kal ke jawab se banao.

## Samasya samjho

**Input.** Pehli line me `n` hai, aur starter ne use pehle hi padh liya hai. Doosri line me `n` results hain, din 1 pehle. Positive number profit hai aur negative number loss. Unhe tum khud, ek ek karke, loop ke andar padhte ho.

- Kya `n` 1 ho sakta hai? **Haan.** Tab akela block wahi ek din hai, aur jawab uski value hai, chahe wo negative ho.
- Kya har din loss ho sakta hai? **Haan.** Block me phir bhi kam se kam 1 din hona chahiye, to jawab sabse chhota loss hai, jaise −2. Ye 0 **nahi** hai.
- Sum kitna bada ho sakta hai? 10^5 × 10^9 = 10^14 tak. Iske liye `long long` (ya Java me `long`) chahiye.

**Output.** Ek poora number: sabse bada block sum.

> **Note:** "Non-empty" hi wo niyam hai jo all-loss case tay karta hai. Khaali block ka sum 0 hota, par wo allowed nahi hai, isliye jawab negative ho sakta hai.

## Hal tak pahuncho

Har din ke liye poochho: **jo block aaj khatam hota hai uska best sum kya hai?** Ise `cur` kaho. Aaj khatam hone wala block ya to aaj shuru hota hai (sum `x`), ya wo kal khatam hua block hai, plus aaj (sum `cur + x`). Kal ke blocks me sabse achhe ka sum `cur` hai. To:

- agar kal ka `cur` positive hai, to aaj ko usme jodna faayde ka hai: `cur = cur + x`;
- warna kal sirf neeche kheenchta hai, to naye se shuru karo: `cur = x`.

Jawab saare dinon ka sabse bada `cur` hai. Use `best` me rakho. `cur` ko 0 se shuru karo (taaki din 1 naye se shuru ho) aur `best` ko kisi bhi ek din ki value se neeche, −1000000001 par.

**Udaharan 1:** `-3 5 -2 6 -10 4 3` → `9`

Kyun ye example? Ye pehla sample hai. Sabse achha block `5 -2 6` hai. Isme andar ek loss hai, kyunki uske aas paas ke 2 profits zyada keemti hain. Bas profit wale din jodna (5 + 6 + 4 + 3 = 18) galat hai: −10, 6 aur 4 ke beech baitha hai, to koi block use chhode bina saare 4 profits nahi rakh sakta.

**Udaharan 2:** `-7 -2 -9 -4` → `-2`

Kyun ye example? Ye doosra sample hai, aur har din loss hai. Sabse achha block akela din −2 hai. Jo code khaali block allow kare wo 0 chhaapta hai, aur jo code "negative blocks ko 0 kar de" wo bhi wahi galti karta hai.

**Udaharan 3:** `2 -1 2` → `3`

Kyun ye example? Beech ka loss chhota hai. Din 2 ke baad `cur` 2 − 1 = 1 hai, abhi bhi positive, to din 3 use 3 tak badhata hai. Block `2 -1 2` har akele din ko haraata hai.

**Udaharan 4:** `1000000000 1000000000 1000000000` → `3000000000`

Kyun ye example? Sum 3000000000, `int` ki limit 2147483647 ke paar hai. `int` `cur` ghoom kar negative ban jaata hai, aur code 2000000000 ya usse kam chhaapta hai. `long long` ke saath sab theek hai.

| Din | x | cur > 0? | cur | best |
|---|---|---|---|---|
| 1 | −3 | nahi (0) | −3 | −3 |
| 2 | 5 | nahi | 5 | 5 |
| 3 | −2 | haan | 3 | 5 |
| 4 | 6 | haan | 9 | 9 |
| 5 | −10 | haan | −1 | 9 |
| 6 | 4 | nahi | 4 | 9 |
| 7 | 3 | haan | 7 | 9 |

**Observations.**

- `cur` ko kabhi poora beeta waqt nahi chahiye. Aaj ka banane ke liye kal ka best block kaafi hai.
- Jo block negative sum (ya 0) par khatam hua, wo rakhne layak kabhi nahi hota. Isiliye `cur ≤ 0` ka matlab hai "naye se shuru".
- `best` har round me update hota hai, to beech ka block baad ke bure dinon se khota nahi.

### Brute force

Har block try karo: har start din ke liye, end din ko ek ek karke aage badhao aur saath me jodte jao.

```text
READ n and the n results
best ← none
FOR s FROM 1 TO n:
    total ← 0
    FOR e FROM s TO n:
        total ← total + value[e]
        IF best is none OR total > best THEN best ← total
PRINT best
```

Ye koi block nahi chhodta, isliye achha check hai. Par ye lagbhag `n × n / 2` additions karta hai, `n = 10^5` ke liye 5 × 10^9. Isme list aur loop ke andar loop bhi hai, agle chapters se.

### Optimal

```text
READ n
cur ← 0, best ← −1000000001
FOR i FROM 1 TO n:
    READ x
    IF cur > 0 THEN cur ← cur + x
    ELSE cur ← x
    IF cur > best THEN best ← cur
PRINT best
```

**Ek galat mod: khaali block allow karna.** Ek jaana-maana chhota version `cur = cur + x` likhta hai, phir `if cur < 0: cur = 0`, aur `best` 0 se shuru. Ye tab chalta hai jab koi din positive ho. Par `-7 -2 -9 -4` par ye 0 chhaapta hai, yaani kisi bhi din ka sum nahi. Hamara version `cur` ko kabhi 0 par set nahi karta; use ek asli din `x` par set karta hai.

**Ek aur galat mod: `int` sums.** Har din `int` me aata hai, to `cur` aur `best` ke liye bhi `int` lene ka mann karta hai. Par 10^9 ke 3 din hi limit paar kar dete hain. Jo bhi box sum rakhe, wo 64-bit hona chahiye.

> **Note:** "Agar kal ka block positive hai to use badhao; warna aaj naye se shuru karo" hi poora idea hai. Ye `cur = max(x, cur + x)` jaisa hi hai, bas `if` se likha hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `cur`, `best` aur values 64-bit hain (`long long`, ya Java me `long`)?
- Kya `cur` 0 se aur `best` −10^9 se neeche shuru hota hai?
- Kya sirf `cur > 0` par badhate ho, aur warna `cur = x` set karte ho?
- Kya har round me `best` update karte ho?
- Kya `-7 -2 -9 -4` par −2 chhapta hai, 0 nahi?
- Kya pehle sample par 9 chhapta hai, 18 nahi?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `-3 5 -2 6 -10 4 3` par code ka dry run karte hain.

[[visual:streak-sum-dry-run]]

| Step | x | Kaam | cur | best |
|---|---|---|---|---|
| din 1 | −3 | naya | −3 | −3 |
| din 2 | 5 | naya | 5 | 5 |
| din 4 | 6 | badhao | 9 | 9 |
| din 5 | −10 | badhao | −1 | 9 |
| din 6 | 4 | naya | 4 | 9 |
| din 7 | 3 | badhao | 7 | 9 |

Loop ke baad `best` 9 hai, aur 9 chhapta hai.

**Time complexity (samay) kya hai?** O(n): ek loop, har din 2 checks. Brute force O(n²) hai.

**Space complexity kya hai?** O(1): bas `cur`, `best` aur `x`.

**Dilchasp observations.**

- Din 5 par block `5 -2 6 -10` ka sum −1 hai. Wo ek round aur rakha jaata hai, par kyunki wo positive nahi, din 6 naye se shuru hota hai. Negative beeta waqt agle hi step par chhod diya jaata hai.
- Is loop ko aksar Kadane ka idea kehte hain. Iska shape tum `longest-rising-run` me use kar chuke ho: "aaj khatam hone wale best" ki ek value, aur saare dinon par ek `best`.

**Aam galtiyan.**

- Khaali block allow karna, to all-loss list par 0 chhapta hai.
- `int` sums, jo bade profits par overflow hote hain.
- Har profit wala din jodna, jo beech ke losses ko ignore karta hai.
- `best` ko −10^9 se neeche ki jagah 0 se shuru karna.
- `best` ko sirf end me update karna, to beech ka achha block kho jaata hai.

> **Note:** Ek all-negative list aur badi values ki ek list test karo. Pehli khaali block pakadti hai, aur doosri `int` sums.

**Related problems.** `longest-rising-run` isi tarah "aaj khatam hone wala best run" rakhta hai, sums ki jagah lengths ke liye. `smallest-and-largest-of-n` loop me 2 chalti values rakhta hai, is pattern ka aasaan bhai.

**Interview follow-up.** Best block ka pehla aur aakhri din bhi kaise chhapoge? Ek box `start` rakho jo har baar `cur` naye se shuru hone par `i` ban jaaye. Jab `cur`, `best` ko haraaye, to `bestStart = start` aur `bestEnd = i` save karo. Loop ek hi pass rehta hai.

**Aaj ka best block kal ke se banao: `cur` positive ho to use badhao, warna `x` se naye se shuru karo; sabse bada `cur` ek 64-bit `best` me rakho jo har value se neeche shuru ho, kabhi 0 se nahi.**
