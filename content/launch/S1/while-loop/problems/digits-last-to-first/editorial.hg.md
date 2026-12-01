## Samasya

**Ek poora number `n` diya hai. Uske digits aakhri se pehle tak chhapo, unke beech 1 space ke saath. `n` = 0 ke liye `0` chhapo.**

```text
Input:  4072
Output: 2 7 0 4
```

Dono tools tum pehle se jaante ho: `n % 10` aakhri digit deta hai, aur `n / 10` use hata deta hai. Ek `while` loop inhe tab tak dohraata hai jab tak kuch na bache, aur digits daayein end se nikalte hain, jo bilkul wahi order hai jo humein chahiye. Dhyaan 3 chhoti cheezon me jaata hai: number 0, digits ke beech spaces, aur `n` ka size.

## Samasya samjho

**Input.** Ek poora number `n`, jahan 0 ≤ n ≤ 10^18. Starter ne use pehle se `long long` (C, C++), `long` (Java) ya `BigInt` (JavaScript) me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** 0 ka ek digit hai, isliye `0` chhapo. Khaali line mat chhapo.
- Beech me ya end me zeros, jaise 90100, ka kya? Wo asli digits hain aur chhapne chahiye. 90100 ka aakhri digit 0 hai, isliye output `0` se shuru hota hai.
- Zyada se zyada kitne digits? 10^18 me 19 digits hain. Ye `int` ke liye bahut bada hai.
- Digits ke beech kya aata hai? Bilkul 1 space. Judge line ke bilkul end ka space ignore karta hai, par beech ke spaces hone chahiye.

**Output.** Ek line: `n` ke digits aakhri se pehle tak, single spaces se alag.

**Process.** Aakhri digit lo, chhapo, hatao, aur jab tak digits bache hain dohraao.

> **Note:** Loop `n` ko badal sakta hai, kyunki yahan kisi aur ko uski zaroorat nahi. Jin problems me loop ke baad bhi number chahiye, wahan pehle uski copy bana lo.

## Hal tak pahuncho

Chalo Gopal ke parcel numbers daayein se, haath se padhte hain. Number ko baayein se ungli se dhako aur har baar aakhri digit padho.

**Udaharan 1:** `4072` → `2 7 0 4`

Kyun ye example? Ye pehla sample hai. 4072 % 10 2 hai, phir 407 % 10 7 hai, phir 40 % 10 0 hai, phir 4 % 10 4 hai. Beech ka 0 asli digit hai aur chhapta hai.

**Udaharan 2:** `90100` → `0 0 1 0 9`

Kyun ye example? Ye doosra sample hai. Number ke end ke zeros output ke pehle digits ban jaate hain. Jo program zeros chhod de wo `1 9` chhapega, jo galat hai.

**Udaharan 3:** `0` → `0`

Kyun ye example? Yahi jaal hai. Agar program sirf `while (n > 0)` loop ke andar chhapta hai, to 0 ke liye loop zero baar chalta hai, aur line khaali rehti hai.

**Udaharan 4:** `1000000000000000000` → `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1`

Kyun ye example? Ye sabse bada input hai, 19 digits ke saath: 18 zeros aur phir ek 1. Isko 64-bit variable chahiye, aur ye check karta hai ki har zero chhapta hai.

**Observations.**

- Har number ka kam se kam ek digit hota hai, 0 ka bhi. Isliye pehla digit hamesha loop se **pehle** liya ja sakta hai.
- Pehle digit ke baad loop har bache hue digit ke liye ek baar chalta hai. 4072 ke liye ye 3 aur rounds hain.
- Agar pehla digit loop se pehle chhap gaya, to loop ke andar har digit ke **aage** ek space aata hai. Tab shuru me kabhi space nahi aata, aur koi space kabhi chhootta nahi.

### Brute force

`n` ko number maano hi mat. Input ko text maano, aur uske characters end se shuru tak likho:

```text
word ← the input as text
PRINT the characters of word from the last to the first, joined by " "
```

Ye accha checker hai, kyunki ye `%` ya `/` bilkul use nahi karta, isliye unke bugs share nahi kar sakta. Par ye wo idea chhod deta hai jo ye chapter sikhata hai. Aage ki problems, jaise digits jodna ya compare karna, me digits numbers ki tarah chahiye, aur wo kaam `% 10` aur `/ 10` ka hai.

### Optimal

```text
READ n
PRINT n % 10
n ← n / 10
WHILE n > 0:
    PRINT " ", n % 10
    n ← n / 10
PRINT newline
```

Pehla digit loop se pehle sambhala jaata hai, isliye `0` `0` chhapta hai. Loop ka har round daayein se ek aur digit leta hai aur use ek space ke baad chhapta hai.

**Ek galat mod: sab kuch loop ke andar.** Lesson wala shape ye hai:

```text
WHILE n > 0:
    PRINT n % 10, " "
    n ← n / 10
```

4072 ke liye ye `2 7 0 4 ` chhapta hai, jo judge maan leta hai, kyunki aakhri space ignore hota hai. Par 0 ke liye condition pehle round se pehle hi false hai, isliye kuch bhi nahi chhapta. Loop se pehle ek extra line ise theek karti hai: pehla digit bahar sambhalo.

**Ek aur galat mod: spaces nahi.** Agar tum `n % 10` beech me kuch bina chhapo, to 4072 `2704` ban kar nikalta hai. Ye ek naya number hai, digits ki list nahi, aur judge ise reject karta hai.

> **Note:** "Items jinke beech separator ho" ke liye pehla item akela chhapo, phir baaki har ek ke liye "separator + item" chhapo. Ye pattern spaces, commas aur arrows sab ke liye chalta hai.

## Code likho

Submit se pehle ye check karo:

- Kya `n` `long long` (C, C++), `long` (Java) ya `BigInt` (JavaScript) hai?
- Kya aakhri digit loop se pehle chhapta hai, taaki 0 `0` de?
- Kya loop `while (n > 0)` chalta hai aur har round 10 se divide karta hai?
- Kya loop ke andar har digit se pehle bilkul 1 space hai?
- Kya number ke beech aur end ke zeros chhapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `4072`, par dry-run karte hain.

[[visual:digits-dry-run]]

| Round | n | digit | ab tak line | kya hota hai |
|---|---|---|---|---|
| pehle | 4072 | 2 | `2` | aakhri digit loop se pehle liya gaya |
| 1 | 407 | 7 | `2 7` | 407 > 0: space aur 7 |
| 2 | 40 | 0 | `2 7 0` | 40 > 0: space aur 0 |
| 3 | 4 | 4 | `2 7 0 4` | 4 > 0: space aur 4 |
| ruko | 0 | – | `2 7 0 4` | 0 > 0 false hai; line chhapo |

4 digits nikle: 1 loop se pehle aur 3 uske andar.

**Time complexity (samay) kya hai?** O(d), jahan d `n` ke digits ki ginti hai: zyada se zyada 19 rounds. `n` ke hisaab se ye O(log n) hai, kyunki har round `n` ko 10 se divide karta hai. Agar har digit turant chhapo to space O(1) hai; line ko string ki tarah banane me O(d) lagta hai.

**Dilchasp observations.**

- Yahi loop, chhapne ki jagah `+=` ke saath, digit sum deta hai. Counter ke saath digits ki ginti deta hai. `r = r * 10 + digit` ke saath ulta number banata hai.
- Digits ko normal order me, pehle se aakhri tak, padhna mushkil hai: loop ko aakhri digit pehle milta hai. Iske liye digits rakhne ki jagah chahiye, jo baad me arrays ke saath aati hai, ya 10 ki powers wala doosra trick.
- Brute force text par kaam karta hai aur optimal numbers par. Dono kaam ke hain, aur ye jaanna accha hai ki kab kaunsa fit hota hai.

**Aam galtiyan.**

- Sirf loop ke andar chhapna, jisse 0 khaali line deta hai.
- Spaces bhool jaana, jisse digits aapas me chipak jaate hain.
- `n` ko `int` me padhna, jisse 19-digit numbers galat digits dete hain.
- `while (n >= 0)` use karna, jo kabhi khatam nahi hota, kyunki 0 / 10 phir bhi 0 hai.
- Digit lene se pehle divide karna, jisse aakhri digit kho jaata hai.

> **Note:** Digit problems me `while (n >= 0)` infinite loop hai. Jab `n` 0 tak pahunchta hai, `n / 10` use hamesha 0 par hi rakhta hai.

**Related problems.** `savings-target-days` ek aur loop hai jiske rounds data tay karta hai. `factorial-mod-prime` ek lamba loop hai jisme accumulator ko har round chhota rakhna padta hai.

**Interview follow-up.** Digits ko space ki jagah comma ke saath kaise chhapoge, jaise `2,7,0,4`? Wahi pattern: pehla digit akela chhapo, phir baaki har ek ke liye ek comma aur ek digit. Aur digits ke sum ke liye chhapne ki jagah `sum += n % 10` likho.

**Pehla digit loop se pehle lo, har baad wale digit ke aage space rakho, aur `n` ko 64 bits me rakho.**
