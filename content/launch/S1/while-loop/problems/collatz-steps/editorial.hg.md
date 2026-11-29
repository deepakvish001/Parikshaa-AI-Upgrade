## Samasya

**1 se 1000000 tak ka ek poora number `n`. Jab tak `n` 1 nahi hai, even ho to use aadha karo, odd ho to `3 * n + 1` banao. Chhapo ki 1 tak pahunchne me kitne moves lagte hain.**

```text
Input:  6
Output: 8
```

Is chapter ka ye pehla problem hai jisme shuru karne se pehle rounds ki ginti pata nahi chal sakti. Koi pehle se nahi bata sakta ki 27 ki train kitni lambi hogi (wo 111 moves hai). Yahi `while` loop ka kaam hai: chalte raho jab tak koi condition rukne ko na kahe. Doosra sabak size ka hai. Raaste ke numbers `n` se bahut upar chale jaate hain, isliye `n` ka type tay karta hai ki program sahi hai ya nahi.

## Samasya samjho

**Input.** Ek poora number `n`. Starter ne use pehle se ek 64-bit variable me padh liya hai.

- Kya `n` 1 ho sakta hai? **Haan.** Tab kuch karna hi nahi, aur jawab 0 hai.
- Kya train hamesha 1 tak pahunchti hai? 1000000 tak ke har `n` ke liye **haan**. Ye computer se check kiya gaya hai, isliye humare inputs par loop hamesha khatam hota hai.
- Numbers kitne bade ho sakte hain? 56991483520 tak, `n = 704511` ke liye. Ye sabse bade `int` ka lagbhag 26 guna hai.

**Output.** Ek number: moves ki ginti. Ek move matlab `n` ka ek badlaav, isliye hum arrows ginte hain, numbers nahi.

**Process.** Counter 0 se shuru karo. Jab tak `n` 1 nahi, rule ek baar lagao aur counter me 1 jodo. Loop ruke to counter chhapo.

> **Note:** "Kitne moves" aur "kitne numbers" me theek 1 ka fark hai. 6 ki chain me 9 numbers hain par sirf 8 moves. Counter ki start value likhne se pehle tay karo ki tum kya gin rahe ho.

## Hal tak pahuncho

Chalo game kaagaz par khelte hain, jaise Rohini Ma'am ki class blackboard par khelti hai.

**Udaharan 1:** `6` → `8`

6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1.

Kyun ye example? Ye pehla sample hai. Isme dono rules mile hue hain, aur ye dikhata hai ki ginti arrows ki hai. Jo code numbers ginta hai wo 9 chhapta hai.

**Udaharan 2:** `1` → `0`

Kyun ye example? Condition `n != 1` shuru me hi false hai, isliye loop ki body zero baar chalti hai. 0 se shuru hone wala counter bina kisi khaas case ke sahi jawab deta hai.

**Udaharan 3:** `16` → `4`

16 → 8 → 4 → 2 → 1.

Kyun ye example? 2 ki power sirf aadhi hoti jaati hai. Ise haath se check karna aasaan hai, aur ye us code ko pakadta hai jo aadha karne wale moves ginna bhool jaata hai.

**Udaharan 4:** `113383` → `247`

Kyun ye example? Ye sabse chhota start hai jiski chain 2147483647 se aage jaati hai: ye 2482111348 tak chadhti hai. `int` ke saath wahan `3 * n + 1` ghoom kar negative number ban jaata hai. Uske baad chain aise numbers par chalti hai jo asli chain me hain hi nahi.

**Observations.**

- Loop kisi pata end tak nahi ginta. Ye ek condition par rukta hai. Aise loop ko apna alag counter chahiye.
- Har round theek 1 move karta hai, isliye `steps` har round theek 1 badhta hai, chahe koi bhi branch chali ho.
- `3 * n + 1` ke baad odd number hamesha even ban jaata hai, kyunki 3 guna odd, odd hota hai, aur odd plus 1 even hota hai. Isliye chain me kabhi lagaatar 2 odd moves nahi aate.

### Brute force

Poori chain likh lo, jaise blackboard par. Numbers ki ek list rakho. Jab tak aakhri number 1 nahi, agla number list me jodo. Aakhir me k numbers ki chain me k - 1 moves hote hain:

```text
READ n
chain ← [n]
WHILE last of chain ≠ 1:
    x ← last of chain
    IF x is even: add x / 2 to chain
    ELSE:         add 3 * x + 1 to chain
PRINT length of chain − 1
```

Is par bharosa karna aur check ke liye chhapna aasaan hai. Par ye har number memory me rakhta hai, 525 tak, aur list use karta hai, jo humne abhi seekhi nahi. Hum ise sirf checker ki tarah use karte hain.

### Optimal

Purane numbers ki zaroorat nahi. Humein sirf abhi ka `n` aur ek counter chahiye:

```text
READ n
steps ← 0
WHILE n ≠ 1:
    IF n % 2 == 0: n ← n / 2
    ELSE:          n ← 3 * n + 1
    steps ← steps + 1
PRINT steps
```

Loop ke 3 hisse yahan hain. Start hai `steps ← 0` (aur diya hua `n`). Condition hai `n ≠ 1`. Change khud rule hai, jo `n` ko chain par aage le jaata hai.

**Ek galat mod: `n` ke liye `int`.** Problem kehta hai `n` zyaada se zyaada 1000000 hai, jo aaraam se `int` me aata hai. Isliye ye safe lagta hai. Par input ki seema loop ke andar ki values ki seema nahi hai. `270271` par chain 24648077896 tak jaati hai. Java me `int` chupchaap ghoom kar negative number ban jaata hai. Wahan se program ek alag chain par chalta hai. Ye 406 ki jagah 347 chhapta hai. `113383` par ghoomi hui chain negative numbers ke ek loop me phans jaati hai aur kabhi 1 tak nahi pahunchti, isliye program time limit tak chalta rehta hai.

**Ek aur galat mod: start ko ginna.** "Pehla number bhi ginta hai" soch kar `steps` ko 1 se shuru karna sample `6` par 9 deta hai.

> **Note:** Har value ka size loop ke **andar** check karo, sirf input ka nahi. Guna karne wala loop chhote input ko bahut bada number bana sakta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `n` ek `long long` (C, C++) ya `long` (Java) hai?
- Kya `steps` loop se **pehle** 0 se shuru hota hai?
- Kya condition `n != 1` hai, taaki `n = 1` par 0 rounds hon?
- Kya har round `if-else` ke baad, dono branches ke liye, `steps` me theek 1 jodta hai?
- Kya even test `n % 2 == 0` hai?
- Kya tum loop ke baad sirf number, ek baar, chhapte ho?

[[code-tabs]]

Python me `n // 2` lo taaki `n` poora number rahe. `n / 2` `3.0` jaisa float deta.

## Jaancho aur seekho

Chalo pehle sample `6` par code ka dry run karte hain.

[[visual:collatz-steps-dry-run]]

| Round | n pehle | rule | n baad | steps |
|---|---|---|---|---|
| 1 | 6 | even | 3 | 1 |
| 2 | 3 | odd | 10 | 2 |
| 3 | 10 | even | 5 | 3 |
| 4 | 5 | odd | 16 | 4 |
| 5–8 | 16 | even | 1 | 8 |

Round 8 ke baad `n` 1 hai, condition false hai, aur `8` chhapta hai.

**Time complexity (samay) kya hai?** O(moves): har move ka ek round. Humare inputs ke liye ye zyaada se zyaada 524 rounds hain, jo turant ho jaate hain. Moves ki ginti ka koi formula nahi; koi shortcut kisi ko pata nahi.

**Space complexity kya hai?** O(1): bas `n` aur `steps`. Brute force ko apni list ke liye O(moves) chahiye.

**Dilchasp observations.**

- Kisi ne abhi tak prove nahi kiya ki har start 1 tak pahunchta hai. Ye maths ka ek mashhoor khula sawaal hai. Humari seema ke liye ye computer se check hua hai, isliye statement jawab ka vaada kar sakta hai.
- Paas-paas ke starts ki safar bahut alag ho sakti hai: 27 ko 111 moves lagte hain, par 28 ko sirf 18.

**Aam galtiyan.**

- `n` ke liye `int`: badi chains par galat ginti ya kabhi na khatam hone wala loop.
- `steps` 1 se shuru, isliye start ko bhi move gin liya.
- `steps++` sirf ek branch ke andar, isliye aadhe moves kho jaate hain.
- Python me `n / 2`, jo `n` ko float bana deta hai.

> **Note:** Jab `while` loop atka hua lage, chhote input par har round me `n` chhapo. Yahan negative `n` overflow ka pakka nishaan hai.

**Related problems.** `factorial-mod-prime` ek aur loop hai jiski value tezi se badhti hai aur type par dhyan maangti hai. `gcd-by-remainder` bhi condition par rukne wala loop hai, par wo numbers ko badhata nahi, chhota karta hai.

**Interview follow-up.** Raaste ka sabse bada number bhi chhapo. Ek doosra variable `peak` rakho, use `n` se shuru karo, aur har move ke baad `if (n > peak) peak = n;` karo. `704511` ke liye ye 56991483520 chhapta hai, jise phir se 64 bits chahiye.

**Moves ko 0 se shuru hone wale counter se gino, `n != 1` par ruko, aur `n` ko 64 bits do kyunki chain input se bahut upar chadhti hai.**
