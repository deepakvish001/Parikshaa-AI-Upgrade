## Samasya

**0 se 10^18 tak ka ek poora number `n`. `n` ko uske digits ke jod se badlo jab tak usme 1 digit na rahe. Rounds ki ginti aur aakhri digit chhapo.**

```text
Input:  9875
Output: 3 2
```

Digit loop tum pehle se jaante ho: `% 10` aakhri digit leta hai aur `/ 10` use hata deta hai. Ye problem us poore loop ko dohraata hai, isliye humein `while` ke andar `while` milta hai. Inner loop ek digit sum karta hai. Outer loop tay karta hai ki ek aur round chahiye ya nahi aur rounds ginta hai. Nested loops pehle darawne lagte hain, par yahan har loop ka apna saadha kaam hai, aur har kaam ko alag se test kar sakte ho.

## Samasya samjho

**Input.** Ek number `n`. Starter ne use pehle se ek 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** 0 me 1 digit hai, isliye jawab `0 0` hai.
- Kya `n` me shuru se 1 digit ho sakta hai? **Haan.** Tab 0 rounds hain, aur digit `n` hai.
- Kitne rounds ho sakte hain? Zyaada se zyaada 3. 10^18 tak ke number me zyaada se zyaada 19 digits hain, isliye uska digit sum zyaada se zyaada 162 hai (18 nines ke liye). 162 tak ke number ko zyaada se zyaada 2 aur rounds chahiye.

**Output.** Ek line par 2 numbers: rounds, ek space, aur aakhri digit.

**Process.** Jab tak `n` me 2 ya zyaada digits hain, yaani `n >= 10`: uske digits `s` me jodo, `s` ko wapas `n` me rakho, aur round gino. Jab loop ruke, `n` hi aakhri digit hai.

> **Note:** "2 ya zyaada digits hain" wahi hai jo `n >= 10`. Shabdon ko aise saadhe comparison me badalna aksar achhi loop condition ka pehla step hota hai.

## Hal tak pahuncho

Chalo Aleena ka ticket game kaagaz par khelte hain.

**Udaharan 1:** `9875` → `3 2`

9875 → 29 → 11 → 2.

Kyun ye example? Ye pehla sample hai, aur isme teeno, yaani 3 rounds chahiye. Sirf 1 digit sum wala code 29 par rukta hai. 2 wala 11 par rukta hai.

**Udaharan 2:** `7` → `0 7`

Kyun ye example? Ye doosra sample hai. Outer test `7 >= 10` turant false hai, isliye koi round nahi chalta. Jo code hamesha ek pehla sum karta hai wo `1 7` chhapta hai.

**Udaharan 3:** `100` → `1 1`

Kyun ye example? Zeros kuch nahi jodte, aur nateeja 1 sirf 1 round ke baad 1 digit ka hai. Ye ye bhi check karta hai ki inner loop `n` ke beech aur aakhir ke zeros sambhalta hai.

**Udaharan 4:** `1000000000000000000` → `1 1`

Kyun ye example? Ye sabse bada input hai, 10^18. Ye 32-bit `int` me fit nahi hota, isliye jo program ise `int` me padhta hai wo kisi aur number par kaam karta hai.

**Observations.**

- Inner loop `n` ko mita deta hai: uske baad `n` 0 hai. Yahan ye theek hai, kyunki hum turant baad sum `s` ko wapas `n` me rakhte hain.
- `s` ko **har** round me 0 se shuru hona chahiye. Agar wo outer loop se pehle ek baar shuru ho, to doosra round pehle round ke sum me jodta hai.
- Round 1 ke baad `n` zyaada se zyaada 162 hai, isliye baad ke rounds bahut chhote hain.

### Brute force

Number ko text ki tarah lo. Jab tak text 1 character se lamba hai, uske characters ko digits ki tarah jodo, aur sum ko wapas text banao:

```text
READ n as text t
rounds ← 0
WHILE length of t > 1:
    t ← text of (sum of the digits in t)
    rounds ← rounds + 1
PRINT rounds, t
```

Ye usi game ko dekhne ka alag tareeka hai, aur achha checker hai. Par isse strings aur numbers ko text me badalna chahiye, jo humne abhi cover nahi kiya.

### Optimal

```text
READ n
rounds ← 0
WHILE n ≥ 10:                 (outer: 1 round per digit sum)
    s ← 0
    WHILE n > 0:              (inner: add up the digits)
        s ← s + n % 10
        n ← n / 10
    n ← s
    rounds ← rounds + 1
PRINT rounds, n
```

Har loop ke apne 3 hisse hain. Outer loop: start `rounds ← 0` hai, condition `n ≥ 10` hai, aur change `n ← s` hai, ek chhota number. Inner loop: start `s ← 0` hai, condition `n > 0` hai, aur change `n ← n / 10` hai.

**Ek galat mod: outer `while` ki jagah `if`.** "Digits jodo, aur agar nateeje me 2 digits hain, to ho gaya" kareeb lagta hai. Par `if` sirf ek baar chalta hai. 9875 ke liye ye `1 29` chhapta hai, aur 29 1 digit nahi hai.

**Ek aur galat mod: chhote `n` ke liye round.** Pehla sum loop se pehle karna, aur check uske baad karna, ek aisa round ginta hai jiski kabhi zaroorat nahi thi. `7` `0 7` ki jagah `1 7` deta hai.

**Teesra galat mod: `int`.** Input 10^18 ho sakta hai, isliye `n` `long long` / `long` hona chahiye. `int` ke saath input 32 bits me kat jaata hai aur aksar negative ho jaata hai. Negative `n` `n >= 10` me fail hota hai, isliye program 0 rounds aur ek ajeeb negative digit chhapta hai.

> **Note:** Condition pehle rakho, `while` ki tarah, taaki "kuch karna nahi" wala case muft me nikal aaye. Kaam karne ke baad hi check karna 1 round zyaada ginne ka aam tareeka hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `n` ek `long long` (C, C++), `long` (Java) ya `BigInt` (JavaScript) hai?
- Kya outer condition `n >= 10` hai?
- Kya `s` outer loop ke **andar** 0 se shuru hota hai?
- Kya inner condition `n > 0` hai, `s += n % 10` aur `n /= 10` ke saath?
- Inner loop ke baad, kya tum `n = s` set karte ho aur `rounds` me 1 jodte ho?
- Kya tum `rounds`, ek space, phir `n` chhapte ho?

[[code-tabs]]

JavaScript me starter `BigInt` use karta hai, isliye constants ko `10n` aur `0n` likho.

## Jaancho aur seekho

Chalo pehle sample `9875` par code ka dry run karte hain.

[[visual:digital-root-rounds-dry-run]]

| Round | n pehle | jode gaye digits | s | rounds baad |
|---|---|---|---|---|
| 1 | 9875 | 5, 7, 8, 9 | 29 | 1 |
| 2 | 29 | 9, 2 | 11 | 2 |
| 3 | 11 | 1, 1 | 2 | 3 |
| check | 2 | – | – | ruko |

Ab `n` 2 hai, outer test `2 >= 10` false hai, aur `3 2` chhapta hai. Dhyan do ki inner loop digits right se leta hai.

**Time complexity (samay) kya hai?** O(n ke digits): pehla round zyaada se zyaada 19 digits padhta hai, aur agle rounds zyaada se zyaada 3 aur phir 2. Ye O(log n) hai, aur asal me lagbhag 25 steps.

**Space complexity kya hai?** O(1): `n`, `s` aur `rounds`.

**Dilchasp observations.**

- Aakhri digit ka ek shortcut hai: `n > 0` ke liye wo `1 + (n - 1) % 9` hai, kyunki ek number aur uska digit sum 9 se divide karne par same remainder chhodte hain. Par shortcut rounds ki ginti nahi deta, isliye yahan loop abhi bhi chahiye.
- Jawab me 3 rounds sirf tab hote hain jab pehle sum ko khud 2 rounds chahiye, jaise 19, 29 ya 159.

**Aam galtiyan.**

- Outer `while` ki jagah `if`, isliye sirf 1 round hota hai.
- `n < 10` ke liye round gin lena.
- `s = 0` sirf ek baar, outer loop se pehle, likhna.
- `n` ke liye `int`, jo 10^18 nahi rakh sakta.
- `while (n > 9)` theek hai, par `while (n > 10)` 10 par rukta hai, jisme abhi bhi 2 digits hain.

> **Note:** Nested loops me pehle inner loop ko akele test karo: kya wo 9875 ke liye 29 deta hai? Phir uske upar outer loop test karo. Har loop par chhote checks ek bade test se jaldi bugs dhoondhte hain.

**Related problems.** `first-power-over-limit` bhi tab tak chalta hai jab tak value ek line paar na kare, wahan neeche se, overflow ka dhyan rakhte hue. `collatz-steps` ek rule ke rounds tab tak ginta hai jab tak value 1 na ho, bilkul yahan ke `rounds` jaisa.

**Interview follow-up.** 10^18 tak ke `n` ke liye sirf aakhri digit lautao, jitna tez ho sake. `n = 0` ke liye `0` lo, warna `1 + (n - 1) % 9`. Kyun, ye samjhao: har round 9 se remainder ko wahi rakhta hai, aur aakhri digit 1 se 9 wahi remainder hai, 0 ki jagah 9 ke saath.

**Outer `while (n >= 10)` rounds ginta hai, inner `while (n > 0)` naye `s` ke saath digits jodta hai, aur 64-bit `n` start ko rakhta hai.**
