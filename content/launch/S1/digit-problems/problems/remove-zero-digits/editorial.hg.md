## Samasya

**Ek poora number `n` padho, 1 se 10^18 tak. Wo number chhapo jo har 0 digit hataane aur baaki digits ko paas laane par milta hai. 1020300 123 ban jaata hai.**

```text
Input:  1020300
Output: 123
```

Ye lesson wala digit loop hai, andar ek naye kaam ke saath. Loop tumhe digits daayein se deta hai, har round ek. Zyaadatar round digit ko rakhte hain aur use naye number me sahi jagah par daalte hain. 0 ko bas chhod diya jaata hai. Poori samasya ek sawaal par tiki hai: har bacha hua digit kahan jaata hai?

## Samasya samjho

**Input.** Ek poora number `n`, doodh ke dibbe ka serial number. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 10^18 ho sakta hai? **Haan.** Wo 1 ke baad 18 zeros hai, isliye jawab 1 hai.
- Kya `n` me ek bhi zero na ho, aisa ho sakta hai? **Haan.** Tab jawab khud `n` hai.
- Kya jawab khaali ho sakta hai? **Nahi.** `n` ka pehla digit kabhi 0 nahi hota, isliye kam se kam wo digit bachta hai.
- Kya `n` ek `int` me aata hai? **Nahi.** C aur C++ me `long long`, aur Java me `long` chahiye.

**Output.** Ek line me naya number. Bache hue digits usi order me rehte hain jaise `n` me the.

**Process.** Digits daayein se nikaalo. Har 0 chhod do. Pehla bacha digit ikaai ki jagah, agla dahaai ki jagah, uske baad wala saikda ki jagah, aur aise hi aage rakho.

> **Note:** "Place value" ka matlab hai ki digit apni jagah ki wajah se kitne ka hai. 123 me 1 ki keemat 100 hai, 2 ki 20 aur 3 ki 3. Daayein se number banane ke liye har digit ko uski place se guna karke jodo: 3 × 1 + 2 × 10 + 1 × 100.

## Hal tak pahuncho

Chalo kuch numbers par stamp haath se chalaate hain.

**Udaharan 1:** `1020300` → `123`

Kyun ye example? Ye pehla sample hai. Daayein se digits 0, 0, 3, 0, 2, 0, 1 hain. Aakhir ke do zeros chhoot jaate hain, phir 3 ikaai ki jagah aata hai. Agla 0 chhootta hai, 2 dahaai ki jagah aata hai, ek aur 0 chhootta hai, aur 1 saikda ki jagah aata hai. 3 + 20 + 100 = 123.

**Udaharan 2:** `908` → `98`

Kyun ye example? Ye doosra sample hai, beech me ek 0 ke saath. 8 ikaai ki jagah jaata hai, 0 chhootta hai, aur 9 dahaai ki jagah jaata hai, saikda ki jagah nahi. Chhoota hua digit koi jagah kharch nahi karta.

**Udaharan 3:** `12` → `12`

Kyun ye example? Isme koi 0 nahi hai, isliye kuch nahi badalna chahiye. Ye order ka accha test hai: agar tumhara code number ulta banata hai, to ye chhota case hi `21` dikha deta hai.

**Udaharan 4:** `1000000000000000000` → `1`

Kyun ye example? Ye sabse bada input hai, 10^18. Atthaarah round ek 0 dekhte hain aur kuch nahi karte. Sirf aakhri round 1 paata hai aur use ikaai ki jagah rakhta hai. Ise padhne ke liye bhi 64 bits chahiye.

**Observations.**

- `place` sirf tab badhta hai jab koi digit rakha jaaye. Wo bache hue digits ginta hai, rounds nahi.
- Digits daayein se nikalte hain, isliye pehla rakha gaya digit jawab ka aakhri digit hai. Isiliye hum ikaai se shuru karke baayein badhte hain.
- Jawab kabhi `n` se bada nahi hota, isliye jab `n` 64 bits me aata hai to jawab bhi aata hai.
- `place` aakhir me 10 ki power (bache digits ki ginti) par khatam hota hai. 18 nines ke liye ye 10^18 hai, jo ab bhi 64-bit variable me aata hai.

### Brute force

Number ko text maano aur characters mitao:

```text
READ n
s ← n written as text
remove every "0" from s
PRINT s as a number
```

Python me ye `int(str(n).replace("0", ""))` hai. Ye sahi hai, aur hamara test tool ise main solution check karne ke liye use karta hai. Par ye hisaab chhupa deta hai, aur is stage par learner ne text tools abhi nahi dekhe. Neeche wala digit loop sirf `%`, `/`, `*` aur `+` chahta hai.

### Optimal

```text
READ n          (64-bit)
result ← 0
place ← 1
WHILE n > 0:
    d ← n % 10
    IF d != 0:
        result ← result + d * place
        place ← place * 10
    n ← n / 10
PRINT result
```

Har round ek digit dekhta hai. Rakha gaya digit abhi ki place par joda jaata hai, aur phir place ek kadam baayein jaati hai. 0 na `result` badalta hai na `place`. Loop ke baad `result` me stamp wala number hota hai.

**Ek galat mod: ise reverse ki tarah banana.** Lesson me reverse ke liye `rev = rev * 10 + d` tha. Use yahan dobara lagana aur bas zeros chhodna lalchaata hai. Par wo step pehle wale digits ko baayein dhakelta hai. Jo digit tum pehle lete ho, `n` ka aakhri digit, wo aage aa jaata hai. 1020300 ke liye 123 nahi, 321 milta hai. Daayein se banane ke liye place value chahiye, reverse wala step nahi.

**Ek aur galat mod: har digit par `place` badhana.** Agar `place = place * 10` `if` ke bahar hai, to har 0 bhi ek jagah kharch karta hai. Tab 1020300 dobara aise banta hai: 0 + 0 + 3000 + 0 + 200000 + 0 + 1000000 = 1020300. Zeros wapas aa jaate hain, aur program `n` ko bina badle chhapta hai.

> **Note:** Loop ki har line se poochho: kya ise har round chalna chahiye, ya sirf kuch round me? Yahan `n / 10` har round chalta hai, par `result` banane wali do lines sirf us digit ke liye chalti hain jo 0 nahi hai.

## Code likho

Submit se pehle ye check karo:

- Kya `n`, `result` aur `place` teeno `long long` (C, C++) ya `long` (Java) hain? C me, kya tum `%lld` se chhapte ho?
- Kya `place` 1 se shuru hota hai?
- Kya `result += d * place` aur `place *= 10` dono `if (d != 0)` ke andar hain?
- Kya `n / 10` har round chalta hai, 0 ke liye bhi?
- Kya condition `n > 0` hai?
- Kya jawab ek baar, loop ke baad, chhapta hai?

[[code-tabs]]

JavaScript me ek `Number` sirf lagbhag 15 se 16 digits tak bilkul sahi rakhta hai, isliye `n` ek `BigInt` hai. `BigInt` ke saath das ko `10n` aur zero ko `0n` likho.

## Jaancho aur seekho

Chalo code ko pehle sample, `1020300`, par dry-run karte hain.

[[visual:no-zero-dry-run]]

| Round | n | d | Rakha? | result | baad me place |
|---|---|---|---|---|---|
| 1 | 1020300 | 0 | nahi | 0 | 1 |
| 2 | 102030 | 0 | nahi | 0 | 1 |
| 3 | 10203 | 3 | haan | 3 | 10 |
| 4 | 1020 | 0 | nahi | 3 | 10 |
| 5 | 102 | 2 | haan | 23 | 100 |
| 6 | 10 | 0 | nahi | 23 | 100 |
| 7 | 1 | 1 | haan | 123 | 1000 |

Ab `n` 0 hai aur loop rukta hai. Program 123 chhapta hai. Dekho ki `place` pehle do round 1 par ruka raha aur sirf tab badha jab koi digit rakha gaya.

**Time complexity (samay) kya hai?** O(d), jahan `d` `n` ke digits ki ginti hai: har digit ka ek round, zyada se zyada 19 round.

**Space complexity kya hai?** O(1): bas `n`, `d`, `result` aur `place`.

**Dilchasp observations.**

- Yahi loop, `if` me alag test ke saath, jo digits chaho wo rakh sakta hai: sirf even digits, sirf 4 se bade digits, aur aise hi. Place value wala hissa nahi badalta.
- Agar `if` poora hata do, to loop `n` ko bilkul waisa hi dobara bana deta hai. Place value ka idea sahi hai ya nahi, ye jaanchne ka ye accha tareeka hai.
- Har bacha digit ek baar joda jaata hai, aisi place par jo pichhli place ki 10 guna hai. Isiliye bache digits ka order kabhi nahi badalta.

**Aam galtiyan.**

- `result * 10 + d` use karna, jisse digits ulte aate hain.
- 0 ke liye bhi `place` badhana, jisse zeros wapas aa jaate hain.
- `result` ya `place` ko `int` me rakhna, jisse lambe numbers toot jaate hain.
- `n` ko bhaag dene ke baad `d != 0` test karna, jisse galat digit check hota hai.
- Loop ke andar chhapna, jisse output me bahut si lines aati hain.

> **Note:** Is samasya ke acche test set me ek bina zero wala number (jaise 12) aur kai jagah zeros wala number (jaise 4005) hona chahiye. Pehla ulta order pakadta hai. Doosra wapas aane wale zeros pakadta hai.

**Related problems.** `decimal-to-hex` bhi output digit by digit banata hai, par sabse badi place se shuru karke, 16 ki powers se. `first-plus-last-digit` daayein se yahi loop use karta hai, par use number ke sirf do sire chahiye.

**Interview follow-up.** Har 0 ki jagah sirf ek chuna hua digit `k`, jaise har 5, kaise hataoge? `if` `d != k` ban jaata hai. Phir socho: agar `k` 0 nahi hai, to kya jawab khaali ho sakta hai, jaise 555 ke liye? Tab program ko kya chhapna chahiye?

**Daayein se number banane ke liye har bache digit ko `place` se guna karke jodo aur `place` sirf bache digit ke liye badhao; `result * 10 + d` order ulta kar dega.**
