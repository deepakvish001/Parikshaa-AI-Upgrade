## Samasya

**Ek poore number `n` se shuru karo. Use baar baar `n / 2` (integer division) se badlo jab tak wo 1 na ho jaaye. Chhapo ki isme kitni baar badalna pada.**

```text
Input:  10
Output: 3
```

Yahan loop koi counter 1 se `n` tak nahi chalata. Wo ek hi number ko badalta rehta hai, aur jab wo number goal tak pahunchta hai tab rukta hai. Code dekh kar rounds ki ginti nahi bata sakte; data use tay karta hai. Do cheezon me dhyaan chahiye: rukne ki sahi condition (`n > 1`, `n > 0` nahi), aur `n` ka size, jo 10^18 jitna bada ho sakta hai.

## Samasya samjho

**Input.** Ek poora number `n`, jahan 1 ≤ n ≤ 10^18. Starter ne use pehle se `long long` (C, C++), `long` (Java) ya `BigInt` (JavaScript) me padh liya hai.

- Kya `n` 1 ho sakta hai? **Haan.** Wo pehle se 1 hai, isliye koi step nahi chahiye. `0` chhapo.
- Odd number ke liye `n / 2` kya hai? Integer division aadha hissa gira deta hai: 37 / 2 18 hai, aur 5 / 2 2 hai.
- Itna bada kyun? Mohini ke Dada ji uska app bade numbers se test karna pasand karte hain. 10^18 `int` me nahi aata, jiski sabse badi value 2147483647 hai.
- Kya loop der tak chalega? **Nahi.** Har round `n` ko kam se kam aadha karta hai, isliye 10^18 ko bhi sirf 59 rounds chahiye.

**Output.** Ek poora number: kitni baar aadha kiya.

**Process.** Jab tak `n` 1 se bada hai, "`n` ko aadha karo" ke rounds gino.

> **Note:** Python me `/` decimal number deta hai: `5 / 2` `2.5` hai. Python me integer division `//` hai. C, C++ aur Java me poore numbers par `/` pehle se aadha hissa gira deta hai.

## Hal tak pahuncho

Chalo game haath se khelte hain. Number likho, use aadha karo, naya number likho, aur arrows gino.

**Udaharan 1:** `10` → `3`

Kyun ye example? Ye pehla sample hai. 10 → 5 → 2 → 1. Ye 3 arrows hain, yaani 3 steps. Dhyaan do ki 5 ka aadha 2 deta hai, 2.5 nahi.

**Udaharan 2:** `37` → `5`

Kyun ye example? Ye doosra sample hai, aur lagbhag har step par odd hai. 37 → 18 → 9 → 4 → 2 → 1. Gire hue aadhe hisse kabhi wapas nahi aate, isliye ginti 5 hai.

**Udaharan 3:** `1` → `0`

Kyun ye example? Game shuru hone se pehle hi goal mil gaya. Condition `n > 1` turant false hai, isliye loop body zero baar chalti hai. `n > 0` wala loop phir bhi 1 ko aadha karke 0 banata aur 1 chhapta.

**Udaharan 4:** `1000000000000000000` → `59`

Kyun ye example? Ye sabse bada input hai. Isko 64-bit variable chahiye. `int` ise nahi rakh sakta, aur program kisi aur number ke steps ginta.

**Observations.**

- 2 ki powers check karna aasaan hai: 1024 → 512 → … → 1 bilkul 10 steps hai, kyunki 1024 = 2^10.
- Ek kam, 1023, ko sirf 9 steps chahiye: 1023 → 511 → 255 → … → 1. Gire hue aadhe hisse use jaldi neeche laate hain.
- Isliye jawab wo sabse bada `k` hai jiske liye 2^k ≤ n. Problem solve karne ke liye ye fact zaroori nahi, par ye bahut accha test banta hai.
- Jawab zyada se zyada 59 hai, isliye `steps` khud chhota hai aur `int` me aa jaata hai.

### Brute force

Neeche ki jagah upar jao. `power = 1` se shuru karo aur use double karte raho jab tak agla double `n` se zyada na ho. Doublings gino:

```text
power ← 1
k ← 0
WHILE power × 2 ≤ n:
    power ← power × 2
    k ← k + 1
PRINT k
```

10 ke liye power 1, 2, 4, 8 chalta hai, aur 16 se pehle ruk jaata hai, isliye k = 3. Ye sahi hai, aur accha checker hai, kyunki ye wahi jawab doosri taraf se laata hai. Par ye kam seedha hai, aur upar ke paas `power × 2` 10^18 se aage ja sakta hai, isliye C ya Java me wahan bhi overflow sochna padega.

### Optimal

```text
READ n
steps ← 0
WHILE n > 1:
    n ← n / 2        (integer division)
    steps ← steps + 1
PRINT steps
```

Ye game ki seedhi copy hai. Loop ke 3 hisse yahan hain: start (`steps ← 0`, aur `n` jaisa diya), condition (`n > 1`) aur change (`n ← n / 2`), jo `n` ko rukne ki taraf le jaata hai.

**Ek galat mod: `while (n > 0)`.** "Jab tak kuch bacha hai" loop chalana natural lagta hai. Par goal 1 hai, 0 nahi. `n > 0` ke saath loop ek round zyada chalta hai: 1 ko aadha karke 0 banata hai aur use ginta hai. Sample 10 ke liye ye `4` chhapta hai, aur 1 ke liye `1`.

**Ek aur galat mod: `int` me padhna.** Agar `n` `int` hai, to input 1000000000000000000 usme nahi aata. C++ me `cin` haar maan leta hai aur `n` me 2147483647 daal deta hai, aur program `59` ki jagah `30` chhapta hai.

> **Note:** Condition likhne se pehle goal zor se bolo: "jab `n` 1 ho tab ruko". Phir loop condition goal ka ulta hai: "jab tak `n > 1` hai, chalte raho".

## Code likho

Submit se pehle ye check karo:

- Kya `n` `long long` (C, C++), `long` (Java) ya `BigInt` (JavaScript) hai?
- Kya condition `n > 1` hai, `n > 0` ya `n >= 1` nahi?
- Kya body `n` ko aadha bhi karti hai aur step bhi ginti hai?
- Python me kya tum `//` use karte ho, `/` nahi?
- `n = 1` ke liye kya tum `0` chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `10`, par dry-run karte hain.

[[visual:halve-dry-run]]

| Round | pehle n | baad me n | steps | kya hota hai |
|---|---|---|---|---|
| 1 | 10 | 5 | 1 | 10 > 1, isliye aadha karo |
| 2 | 5 | 2 | 2 | 5 > 1, isliye aadha karo; aadha hissa gira |
| 3 | 2 | 1 | 3 | 2 > 1, isliye aadha karo |
| ruko | 1 | 1 | 3 | 1 > 1 false hai; `3` chhapo |

Condition 4 baar check hui, par body sirf 3 baar chali. Aakhri check wahi hai jo kehta hai "ruko".

**Time complexity (samay) kya hai?** O(log n): har round `n` ko kam se kam aadha karta hai, isliye 10^18 ke liye loop sirf 59 baar chalta hai. Space O(1) hai. Brute force bhi O(log n) hai.

**Dilchasp observations.**

- Aadha karne ke rounds ginna wahi tareeka hai jisse computer naapta hai ki number ko "kitne bits" chahiye. Jawab plus 1, `n` ke binary digits ki ginti hai.
- Yahi "kaam hone tak aadha karo" shape aage binary search me aata hai, isiliye wo itna tez hai.
- 2 se divide karne wala loop positive `n` ke liye kabhi infinite nahi ho sakta, kyunki positive number hamesha aadha hote hue 1 se upar nahi reh sakta.

**Aam galtiyan.**

- `n > 0` use karna, jo 1 se 0 wala extra step ginta hai.
- `n` ko `int` me padhna, jisse bade inputs galat jawab dete hain.
- Python me `/` use karna, jo decimals banata hai, isliye ginti zyada aati hai.
- `steps++` bhool jaana, jisse program har input ke liye 0 chhapta hai.
- `n = n / 2` bhool jaana, jisse `n` kabhi nahi badalta aur loop kabhi khatam nahi hota.

> **Note:** Jab program atak jaaye, pehle change wali line dekho. Yahan `n = n / 2` ke bina condition `n > 1` hamesha true rehti hai.

**Related problems.** `sum-until-zero` bhi rukne wali value tak chalta hai, par wo value input se aati hai. `savings-target-days` din ginta hai jab tak total goal tak na pahunche, wahi "rounds gino" idea, aadha karne ki jagah sum ke saath.

**Interview follow-up.** Kya bina loop ke jawab mil sakta hai? Haan: ye `n` ke sabse oonche 1 bit ki position hai. C++ me iske liye built-in hai, par loop saaf hai aur sirf 59 rounds leta hai, isliye asli program me ye theek choice hai.

**Loop condition ko goal ka ulta likho, `n > 1`, integer division use karo, aur `n` ko 64 bits me rakho.**
