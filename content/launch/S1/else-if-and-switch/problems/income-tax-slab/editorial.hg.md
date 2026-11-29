## Samasya

**Rupees me ek saal ki income `x`, 0 se 10^12 tak. Ise ek banayi hui slab table se tax karo: pehle 300000 rupaye free hain, agle 400000 par 5% lagta hai, agle 300000 par 10%, aur 1000000 ke upar ke har rupaye par 20%. Har slab sirf apne hisse par tax lagata hai. Poore rupayon tak neeche round karo aur total tax chhapo.**

```text
Input:  850000
Output: 35000
```

Ye table practice ke liye banayi gayi hai. Ye India ya kisi aur desh ka tax kanoon nahi hai. Par iske peeche ka idea asli hai: slab table zyada rate sirf un rupayon par lagati hai jo har line ke paar jaate hain, poori income par nahi.

## Samasya samjho

**Input.** Ek line me 1 poora number `x`. Starter ne ise pehle se ek 64-bit variable me padh liya hai (C aur C++ me `long long`, Java me `long`).

Ye rahi table, apne edges ke saath:

| Slab | Income ke rupaye | Rate | Slab poora bharne par tax |
|---|---|---|---|
| 1 | 1 se 300000 | 0% | 0 |
| 2 | 300001 se 700000 | 5% | 20000 |
| 3 | 700001 se 1000000 | 10% | 30000 |
| 4 | 1000000 se upar | 20% | koi limit nahi |

- Kya rupaya number 700000 slab 3 me hai? **Nahi.** Ye slab 2 ka aakhri rupaya hai. Slab 3 rupaya 700001 se shuru hota hai.
- Jab `x` 850000 hai, to `x` ke kitne rupaye slab 2 me aate hain? Poore 400000, kyunki `x` 700000 ke paar hai.
- Rounding kab chahiye? Sirf us sabse upar wale slab me jahan tak `x` pahunchta hai. Poora bhara slab hamesha poore rupaye deta hai (20000 ya 30000), isliye zyada se zyada 1 hissa neeche round hota hai.

**Output.** Ek poora number, total tax. Na commas, na rupaye ka nishaan.

**Process.** Sabse upar wala slab dhoondho jahan tak `x` pahunchta hai. Uske neeche ke saare bhare slabs ka tax lo, phir us slab ke andar wale `x` ke hisse ka tax jodo.

> **Note:** 10^12 ki income ka tax lagbhag 2 × 10^11 hai, 2^31 - 1 se bahut aage, jo 32-bit `int` ki chhat hai. Income khud bhi `int` me fit nahi hoti. `x` aur tax ke liye C aur C++ me `long long` aur Java me `long` use karo.

## Hal tak pahuncho

**Udaharan 1:** `850000` → `35000`

Kyun ye example? Ye pehla sample hai. Slab 1 free hai. Slab 2 poora bhara hai aur 20000 deta hai. Slab 3 ko 850000 - 700000 = 150000 rupaye milte hain, aur uska 10% 15000 hai. Total 20000 + 15000 = 35000 hai. Jo code poori income par 10% lagata hai, wo iske badle 85000 chhapta hai.

**Udaharan 2:** `1234567` → `96913`

Kyun ye example? Ye doosra sample hai, aur ye rounding dikhata hai. Slab 4 ke neeche ke bhare slabs 20000 + 30000 = 50000 dete hain. Slab 4 ko 1234567 - 1000000 = 234567 rupaye milte hain. Uska 20% 46913.4 hai, jo neeche round hokar 46913 ban jaata hai. Total 96913 hai.

**Udaharan 3:** `300020` → `1`

Kyun ye example? Ye ek edge ke thoda sa paar hai. Slab 2 ko 300020 - 300000 = 20 rupaye milte hain, aur 20 ka 5% bilkul 1 hai. Agar tum socho "slab 2 300001 se shuru hota hai, to 300001 ghatao", to tum sirf 19 rupaye ginte ho. 19 ka 5% 0.95 hai, jo neeche round hokar 0 ban jaata hai. Yahi off-by-one ka jaal hai.

**Udaharan 4:** `700000` → `20000`

Kyun ye example? Income bilkul ek edge par hai. Test `x > 700000` false hai, isliye ladder slab 3 nahi chunti. Slab 2 bas poora bhara hai, isliye tax 20000 hai. Yahan `>` aur `>=` same jawab dete hain, kyunki slab 3 0 rupayon ka 10% jodta. Darna subtraction se hai, comparison se nahi.

**Observations.**

- Kisi slab ke neeche ke bhare slabs ka tax ek fixed number hai: slab 2 ke neeche 0, slab 3 ke neeche 20000, aur slab 4 ke neeche 20000 + 30000 = 50000.
- Isliye har slab ko 3 numbers chahiye: `start` (neeche wale slab ka aakhri rupaya), `base` (uske neeche ka fixed tax) aur `rate`. Tax hai `base + (x - start) * rate / 100`.
- Pehle multiply karo, phir divide. `(x - start) * rate / 100` ek hi baar, aakhir me, neeche round karta hai. `(x - start) / 100 * rate` likhna bahut jaldi round kar deta hai: 1234567 ke liye ye slab 4 ka 46913 ki jagah 46900 deta hai.

### Brute force

Waise karo jaise kaagaz par karte: har slab ka hissa alag se nikalo, uska tax lagao, aur jod do.

```text
READ x
part2 ← min(x, 700000) - 300000, but not below 0
part3 ← min(x, 1000000) - 700000, but not below 0
part4 ← x - 1000000, but not below 0
tax ← part2 * 5 / 100 + part3 * 10 / 100 + part4 * 20 / 100   (each rounded down)
PRINT tax
```

Ye table ko karke dikhana hai, isliye ye accha checker hai. Par har line ko apna `min` aur apna "0 se neeche nahi" rule chahiye, aur unme se ek galat kar dena aasaan hai.

### Optimal

```text
READ x
IF x > 1000000:      start ← 1000000, base ← 50000, rate ← 20
ELSE IF x > 700000:  start ← 700000,  base ← 20000, rate ← 10
ELSE IF x > 300000:  start ← 300000,  base ← 0,     rate ← 5
ELSE:                start ← 0,       base ← 0,     rate ← 0
tax ← base + (x - start) * rate / 100   (rounded down)
PRINT tax
```

Ladder sabse bada sawaal pehle poochhti hai. Jaise hi ek rung true hota hai, baaki chhod diye jaate hain, isliye har income bilkul 1 rung par utarti hai.

**Ek galat mod: poori income top rate par.** Pehli koshish aksar "1000000 se upar ki income 20% deti hai" padhti hai aur `tax = x * 20 / 100` likh deti hai. Ye pehle 300000 rupayon par bhi tax lagata hai, jo free hone chahiye. 850000 ke liye ye 35000 ki jagah 85000 chhapta hai. Slab ka rate sirf us slab ke andar ke rupayon ke liye hai.

**Ek aur galat mod: ulti ladder.** `x > 300000` ko pehla rung likhna natural lagta hai, kyunki table neeche se likhi hai. Par 850000 bhi 300000 se upar hai, isliye pehla rung use pakad leta hai aur slab 2 ka rule lagata hai: 550000 ka 5% 27500 hai. Slab 3 aur slab 4 ke rungs kabhi chal hi nahi sakte.

**Teesra galat mod: slab ka pehla rupaya ghatana.** Slab 2 "300001 se shuru hota hai", isliye `x - 300001` sahi lagta hai. Par 300001 se `x` tak ke rupayon ki ginti `x - 300000` hai. 300020 ke liye galat ginti 1 ki jagah 0 deti hai.

> **Note:** "Se zyada" wale rules me ladder sabse oonchi line se shuru karo aur neeche jao. Tab har rung bharosa kar sakta hai ki uske upar ke saare rungs false the.

## Code likho

Submit se pehle ye check karo:

- Kya `x` aur tax 64-bit hain (`long long` ya `long`)?
- Kya ladder `x > 1000000` se shuru hokar neeche jaati hai?
- Kya slab ke andar ka hissa `x - start` hai, jahan `start` neeche wale slab ka aakhri rupaya hai?
- Kya tum 100 se divide karne se pehle rate se multiply karte ho?
- Kya aakhri `else` 300000 tak ki har income ko tax 0 ke saath sambhalta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `850000`, par dry-run karte hain.

[[visual:tax-dry-run]]

| Step | x | start | base | rate | tax |
|---|---|---|---|---|---|
| read | 850000 | – | – | – | – |
| ladder | 850000 | 700000 | 20000 | 10 | – |
| tax | 850000 | 700000 | 20000 | 10 | 35000 |
| print | 850000 | 700000 | 20000 | 10 | 35000 |

Pehla rung poochhta hai kya 850000 > 1000000: false. Doosra poochhta hai kya 850000 > 700000: true. Ye slab 3 ke numbers set karta hai, aur aakhri 2 rungs chhod diye jaate hain. Phir 20000 + 150000 × 10 / 100 = 35000.

**Time complexity (samay) kya hai?** O(1): zyada se zyada 3 comparisons aur 1 formula, income kuch bhi ho. Brute force bhi O(1) hai, bas kuch zyada steps ke saath.

**Space complexity kya hai?** O(1): mutthi bhar number boxes.

**Dilchasp observations.**

- Tax kabhi uchhalta nahi. 700000 par ladder slab 2 ya slab 3 use kar sakti thi, aur dono 20000 dete hain. Slab table aise bani hoti hai ki 1 rupaya zyada income kabhi 1 rupaye se zyada tax nahi maangti.
- Aakhri rupaye ka rate average rate se zyada hota hai. 850000 ke liye aakhri rate 10% hai, par 35000 income ka sirf lagbhag 4% hai.
- `base` numbers table se aate hain: 400000 × 5 / 100 = 20000, aur 20000 + 300000 × 10 / 100 = 50000.

**Aam galtiyan.**

- Poori income par top slab ka rate lagana.
- Rungs galat order me rakhna, sabse neeche wala pehle.
- Neeche wale slab ke aakhri rupaye ki jagah slab ka pehla rupaya ghatana (`x - 300001`).
- Rate se multiply karne se pehle 100 se divide karna.
- `x` ya tax ko 32-bit `int` me rakhna.

> **Note:** Har slab ke tez kone test karo: edge khud (300000, 700000, 1000000), uske kuch rupaye paar (300020, 700010, 1000005), aur sabse badi income, 10^12.

**Related problems.** `calculator-switch` ek `switch` se 5 kaamon me se ek chunta hai aur use bhi 64-bit results chahiye. `month-days-switch` un cases ko group karta hai jinka ek hi jawab hai.

**Interview follow-up.** Agar table har saal badle aur usme zyada slabs hon to? Slabs ko (start, rate) pairs ki list me rakho aur upar se uspar chalo, har slab ka tax jodte hue. Ye tum course me aage loop aur array ke saath likhoge.

**Slab table ke liye upar wale slab se else-if ladder par neeche utro, neeche ke bhare slabs ka fixed tax jodo, sirf slab ke andar ke rupayon par tax lagao, aur har rakam 64 bits me rakho.**
