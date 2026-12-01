## Samasya

**Dinon ke number 0 (Monday) se 6 (Sunday) tak hain. Aaj din `d` hai. `n` aur din baad ka din number chhapo, jahan `n` 10^9 tak ho sakta hai.**

```text
Input:  2 10
Output: 5
```

Ye clock wali problem jaisi lagti hai, bas chhote pahiye ke saath. Hai bhi, par iske apne 2 jaal hain: `%` ke baad kaunsa number aata hai, aur brackets kahan lagte hain.

## Samasya samjho

**Input.** Ek line me 2 poore numbers: `d` (0 se 6) aur `n` (0 se 10^9). Starter ne inhe pehle hi `int` variables me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Tab jawab khud `d` hai.
- Kya `n` bahut bada ho sakta hai? **Haan**, 10^9 din tak, jo 2 million saal se zyada hai. Koi calendar par itna nahi gin sakta.
- Kya overflow ka khatra hai? Sabse bada sum 10^9 + 6 = 1000000006 hai. Sabse bada `int` 2147483647 hai, isliye `d + n` fit hota hai. Yahan `long long` ki zarurat nahi.

**Output.** 0 se 6 tak ka ek poora number.

**Process.** 7 jagah wale pahiye par `n` din aage badho.

> **Note:** Din number 0 se 6 tak jaate hain, par wo **7** hain. `%` ke baad wala number hamesha pahiye ka size hota hai (kitni jagah), uska aakhri label nahi.

Number 0 se kyun shuru hote hain? Kyunki tab "din number" aur "Monday ke baad ke din" ek hi cheez hai. Monday, Monday ke 0 din baad hai, Wednesday Monday ke 2 din baad. Isse maths saaf ho jaata hai, jaise hum dekhenge.

## Hal tak pahuncho

Chalo kuch din haath se try karte hain.

**Udaharan 1:** `2 10` → `5`

Kyun ye example? Ye pehla sample hai. Aaj Wednesday (2) hai. 10 din gino: Thursday, Friday, ..., aur Sunday ke baad hafta phir shuru hota hai. Monday se ginein to hum 2 + 10 = 12 din andar hain. Ek poora hafta 7 din ka hai, aur 12 − 7 = 5 bachte hain, isliye Saturday (5) hai. Ek step me: 12 % 7 = 5.

**Udaharan 2:** `6 1` → `0`

Kyun ye example? Sunday plus 1 din Monday hai. 6 + 1 = 7, aur 7 % 7 = 0. `% 7` ke bina hum 7 chhaapte, aisa din jo hota hi nahi.

**Udaharan 3:** `0 7` → `0`

Kyun ye example? Theek 1 hafte baad wahi din hota hai. Yahi test `% 7` ko `% 6` se alag karta hai: 7 % 6 = 1 galti se Tuesday kahega.

**Udaharan 4:** `5 1000000000` → `4`

Kyun ye example? Ye doosra sample hai aur asli tests ka size. 5 + 1000000000 = 1000000005, aur 1000000005 % 7 = 4, isliye Friday hai. `%` 1 step me wo karta hai jo calendar kabhi nahi kar sakta.

**Observations.**

- Har poora hafta hume wapas usi din par laata hai. Isliye sirf bache hue din, `n % 7`, sach me hume aage badhate hain.
- Din `d` ek Monday ke `d` din baad hai. To "din `d` ke `n` din baad" matlab "ek Monday ke `d + n` din baad".
- "Monday ke baad ke din" ka `% 7` seedha din number deta hai, kyunki numbering 0 se shuru hoti hai.

### Brute force

Hafte chhod do, phir baaki haath se chalo:

```text
weeks ← n / 7
left ← n − weeks × 7          (at most 6 days)
day ← d
REPEAT left times:
    day ← day + 1
    IF day = 7: day ← 0
PRINT day
```

Saare `n` din ek-ek karke chalne me 10^9 tak steps lagte, jo bahut dheema hai. Ye samajhdar chaal bhi loop aur `if` maangti hai, jo aapne abhi nahi dekhe. Ek `%` poora kaam kar deta hai.

### Optimal

```text
READ d, n
s ← d + n          (days after a Monday)
PRINT s % 7
```

Code ki ek line me ye `(d + n) % 7` hai, aur brackets zaroori hain.

**Ek galat mod.** "Aakhri din 6 hai, to main `% 6` use karunga." `2 10` ke liye ye 12 % 6 = 0, Monday, deta hai, par sahi jawab Saturday hai. 0 se 6 tak labels wale pahiye me 7 jagah hain. `% 6` 6 din ka hafta bana dega, Sunday ke bina.

**Ek aur galat mod.** Brackets chhod dena: `d + n % 7`. Precedence kehta hai ki `%` `+` se pehle chalta hai, isliye computer `d + (n % 7)` nikaalta hai. `2 10` ke liye ye 2 + 3 = 5 hai, jo kismat se sahi hai! Par `4 5` ke liye ye 4 + 5 = 9 hai, Sunday ke aage ka din number. Pehla sample ye bug chhupa leta hai; doosra sample ise pakad leta hai (5 + 6 = 11).

> **Note:** Galat formula kismat se sample pass kar sakta hai. Jab haath se check karo, to aisa input chuno jahan bache hue din aapko Sunday ke aage le jaayein, jaise `4 5` ya `6 6`.

**Teesra galat mod.** `% 7` bilkul nahi: `d + n` chhapna. Ye pehle sample ke liye 12 chhaapta hai. Ye wahi galti hai jo `% 24` ke bina clock me thi.

## Code likho

Kaam 1 line ka hai. Submit se pehle ye check karo:

- Kya main `% 7` use kar raha hoon, `% 6` nahi?
- Kya brackets hain: `(d + n) % 7`?
- Kya jawab hamesha 0 se 6 tak hai?
- Kya maine `6 1` (Sunday se Monday) aur `0 7` (ek poora hafta) try kiya?
- Kya main sirf number chhaap raha hoon?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `2 10` par dry-run karte hain.

[[visual:mess-day-dry-run]]

| Step | d | n | s | day | printed |
|---|---|---|---|---|---|
| read | 2 | 10 | – | – | – |
| sum | 2 | 10 | 12 | – | – |
| day | 2 | 10 | 12 | 5 | – |
| print | 2 | 10 | 12 | 5 | `5` |

Ab kaagaz par `6 1000000000` try karo. s = 1000000006. Ise haath se bhaag dene ki zarurat nahi: 10^9 % 7 = 6 (ek baar calculator se check kar lo), isliye jawab (6 + 6) % 7 = 12 % 7 = 5 hai. Program bhi wahi 5 deta hai.

**Time complexity (samay) kya hai?** O(1). Ek jod aur ek remainder, `n` chahe jo ho.

**Space complexity kya hai?** O(1): 4 chhote `int` boxes.

**Dilchasp observations.**

- `(d + n) % 7` aur `(d + n % 7) % 7` ek hi jawab dete hain. Aap pehle `n` chhota kar sakte ho aur aakhir me phir wrap kar sakte ho. Ye trick tab kaam aati hai jab `d + n` overflow ho sakta ho.
- Jawab `n` ki har 7 values par dohraata hai. Agar aap n = 0, 1, 2, ... ke jawab likho, to wahi 7 numbers baar-baar dikhte hain.
- Yahi pattern "`n` turns ke baad kaunsi seat", "3-colour light ka kaunsa colour" jaise kai sawaal hal karta hai. Sirf pahiye ka size badalta hai.

**Aam galtiyan.**

- `% 7` ki jagah `% 6`.
- Brackets ke bina `d + n % 7`.
- `%` bilkul nahi.
- Pehle sample par bharosa, jise `d + n % 7` kismat se pass kar leta hai.

> **Note:** Yahan `int` safe hai kyunki 10^9 + 6, 2147483647 se neeche hai. Agar `n` 2 × 10^9 tak ja sakta, to sum overflow ho jaata. Tab aap pehle `n % 7` lete, ya `long long` / `long` use karte.

**Related problems.** `clock-after-minutes` minute carry karne ke baad ghanton ko `% 24` se wrap karta hai. `four-digit-sum-and-reverse` number ko wrap karne ke bajaye `/` aur `%` se todta hai.

**Interview follow-up.** Agar sawaal aaj se `n` din **pehle** ka din poochhta? Tab aapko `d − n` chahiye, jo negative ho sakta hai, aur C++ aur Java negative remainder dete hain. Ek safe roop hai `((d - n % 7) + 7) % 7`: pehle `n` chhota karo, 7 jodo taaki value kabhi negative na ho, phir wrap karo.

**0 se k − 1 tak labels wale pahiye me k jagah hoti hain: `+` se aage badho, `% k` se wrap karo, aur brackets rakho.**
