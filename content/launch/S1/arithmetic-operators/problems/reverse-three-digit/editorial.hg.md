## Samasya

**Ek room number `n` me bilkul 3 digits hain, 100 se 999 tak. Uske digits ulte order me karke number chhapo, ek normal number ki tarah. To 358 se 853 milta hai, aur 120 se 21 (021 nahi).**

```text
Input:  358
Output: 853
```

Is problem ke 2 hisse hain. Pehla, number ko `/` aur `%` se digits me kholo. Doosra, digits ko `*` aur `+` se nayi jagah par wapas jodo. Doosra hissa hi aage wale zero ko apne aap gayab kar deta hai.

## Samasya samjho

**Input.** Ek poora number `n` jisme 3 digits hain. Starter ne ise pehle hi padh liya hai.

- Sabse chhota `n`? 100. Ulte digits 0, 0, 1 number 1 banate hain.
- Sabse bada `n`? 999. Ye dono taraf se same padha jaata hai.
- Kya `n` 0 par khatam ho sakta hai? **Haan**, jaise 120, 500 ya 990. Tab ulta number 0 se shuru hota hai, aur wo 0 nahi chhapna hai.

**Output.** Ek number. Isme 1, 2 ya 3 digits ho sakte hain.

**Process.** Har digit ulti jagah par jaata hai. Ones digit hundreds digit banta hai. Hundreds digit ones digit banta hai. Tens digit beech me hi rehta hai.

Yaad karo jagah ka matlab kya hai. 358 me 3 ki keemat 300 hai, 5 ki keemat 50 aur 8 ki keemat 8. Ulta karne ke baad 8 hundreds ki jagah par baithta hai, to uski keemat 800 hai. 5 ki keemat ab bhi 50 hai. 3 ki keemat ab sirf 3 hai. To naya number 800 + 50 + 3 = 853 hai.

> **Note:** "Number ki tarah" hi asli baat hai. Number ke aage zeros nahi hote: 021 aur 21 ek hi number hain. Agar hum jawab arithmetic se banayein, to zeros bina kisi extra kaam ke gayab ho jaate hain.

## Hal tak pahuncho

Chalo kuch numbers haath se ulte karte hain.

**Udaharan 1:** `358` → `853`

Kyun ye example? Ye pehla sample hai, 3 alag digits ke saath. ones = 358 % 10 = 8, tens = 358 / 10 % 10 = 5, hundreds = 358 / 100 = 3. Banao 8 × 100 + 5 × 10 + 3 = 853.

**Udaharan 2:** `120` → `21`

Kyun ye example? Ye doosra sample hai, aur ye 0 par khatam hota hai. ones = 0, tens = 2, hundreds = 1. Banao 0 × 100 + 2 × 10 + 1 = 21. Aage wala 0 kuch nahi jodta, isliye wo bas hota hi nahi.

**Udaharan 3:** `500` → `5`

Kyun ye example? Ye 2 zeros par khatam hota hai. Build 0 + 0 + 5 = 5 deta hai, 1-digit jawab. Jo program digits saath saath chhaapta hai wo yahan `005` dikhata hai.

**Udaharan 4:** `909` → `909`

Kyun ye example? Ye dono taraf se same padha jaata hai, beech me 0 ke saath. Beech wala 0 rehna chahiye: 9 × 100 + 0 × 10 + 9 = 909. Ye dikhata hai ki hum sirf **aage** ke zeros khote hain.

**Observations.**

- 3 digit formulas wahi hain jo `digit-sum-three-digit` me the. Sirf unke saath jo karte hain wo badalta hai.
- Place values 100, 10 aur 1 hain. Ulta karna bas ye badalta hai ki kis digit ko 100 milta hai aur kisko 1.
- Jawab zyada se zyada 999 hai, isliye `int` kaafi se zyada hai.
- Do baar ulta karne se hamesha `n` wapas nahi milta: 120 → 21 → 12. Aage jo zeros kho gaye wo wapas nahi aate.

### Brute force

Arithmetic ki jagah text use karo:

```text
text ← the input as a string, like "120"
backwards ← the characters of text in reverse order, "021"
PRINT backwards turned into a number, 21
```

Text ko wapas number banana hi aage ke zeros hataata hai. Isme strings aur loop chahiye, jo baad me aate hain, par ye arithmetic wale jawab ka alag check hai.

### Optimal

```text
READ n
ones     ← n % 10
tens     ← (n / 10) % 10
hundreds ← n / 100
rev      ← ones * 100 + tens * 10 + hundreds
PRINT rev
```

**Precedence check.** `ones * 100 + tens * 10 + hundreds` me dono `*` `+` se pehle chalte hain. Isliye brackets ki zaroorat nahi. `n / 10 % 10` me dono 2 operators ek hi level par hain aur left se right chalte hain.

**Ek galat mod.** "Main bas 3 digits ek ke baad ek chhap dunga": `printf("%d%d%d", ones, tens, hundreds)`. 358 par ye `853` chhaapta hai aur ekdum sahi lagta hai. Par 120 par ye `021` chhaapta hai, aur judge ko `21` chahiye. Doosra sample ise pakad leta hai. Digits chhapna **text** banata hai, aur text har zero rakhta hai.

**Ek aur galat mod.** Bina `% 10` ke `tens = n / 10`. 358 ke liye ye 35 hai, 5 nahi. Phir build 800 + 350 + 3 = 1153 hai, ek 3-digit number ka 4-digit "ulta". Yahi baat batani chahiye ki kuch gadbad hai.

> **Note:** Ek jaldi wala sense check: 3-digit number ka ulta kabhi 999 se bada nahi ho sakta. Agar kabhi 1153 dikhe, to aapka koi digit single digit nahi hai.

## Code likho

Submit se pehle ye check karo:

- `ones`, `tens`, `hundreds` me se har ek 0 se 9 hai.
- `ones` ko 100 se multiply kiya aur `hundreds` ko 1 se.
- Maine `rev` ek number ki tarah chhapa, 3 digits saath saath nahi.
- `120` se `21` aur `500` se `5` milta hai.
- Python me `//` use kiya; JavaScript me `Math.floor`.

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `358` par dry-run karte hain.

[[visual:room-reverse-dry-run]]

| Step | n | ones | tens | hundreds | rev |
|---|---|---|---|---|---|
| read | 358 | – | – | – | – |
| ones | 358 | 8 | – | – | – |
| tens | 358 | 8 | 5 | – | – |
| hundreds | 358 | 8 | 5 | 3 | – |
| build | 358 | 8 | 5 | 3 | 853 |

Phir `853` chhapta hai. Ab doosra sample kaagaz par karo: ones 0, tens 2, hundreds 1, rev 21. Table ka shape same hai. 0 ones wale column me dikhta hai, par wo `rev` me 0 hi jodta hai.

**Time complexity (samay) kya hai?** O(1). 3 digit steps, ek build, ek print.

**Space complexity kya hai?** O(1): 5 chhote `int` boxes.

**Dilchasp observations.**

- `n` aur uska ulta 9 se divide karne par hamesha same remainder chhodte hain, kyunki unka digit sum same hai. Isliye `n - rev` hamesha 9 ka multiple hai: 853 − 358 = 495 = 9 × 55.
- Jo number dono taraf se same padha jaaye, jaise 909 ya 121, use palindrome kehte hain. 3 digits ke liye ye tabhi hota hai jab ones digit hundreds digit ke barabar ho.
- Build step kholne wale step ka ulta hai. Kholna `/` aur `%` use karta hai; banana `*` aur `+`.

**Aam galtiyan.**

- Digits saath saath chhapna aur `021` paana.
- Tens digit par `% 10` bhool jaana.
- Place values ulajh jaana, jaise `hundreds * 100 + tens * 10 + ones`, jo bas `n` wapas deta hai.
- Python `/` ka digits ko decimals bana dena.

> **Note:** Jab bhi jawab "ek number" hona chahiye, use arithmetic se banao aur ek baar chhapo. Jab jawab ko har character rakhna ho, jaise PIN code `021`, use text maano. Kaunsa chahiye ye jaanne ke liye output format padho.

**Related problems.** `digit-sum-three-digit` yahi 3 digits leta hai aur unhe jodta hai. `swap-digits-two-digit` 2-digit number ke 2 digits badalta hai, is idea ka sabse chhota roop.

**Interview follow-up.** Kitne bhi digits wale number ko ulta kaise karoge? `rev = 0` se shuru karo. Dohraao: `rev = rev * 10 + n % 10`, phir `n = n / 10`, jab tak `n` 0 na ho. Har step purane digits ko ek jagah left dhakelta hai aur agla digit end me jodta hai. 358 ke liye steps 8, phir 85, phir 853 dete hain.

**Number ko `/` aur `%` se kholo, `*` aur `+` se wapas banao: aage ke zeros apne aap gayab ho jaate hain.**
