## Samasya

**Logon ki sankhya `p` (0 se 20) aur kul wazan `w` kg me (0 se 2000). Agar `p` zyada se zyada 8 hai aur `w` zyada se zyada 680 hai to `OK` chhapo. Nahi to `OVERLOAD` chhapo.**

```text
Input:  8 680
Output: OK
```

Poora program ek `if` hai jisme ek `&&` hai. Yahan sabak syntax nahi hai. Sabak hai rule ko bilkul sahi padhna: "dono limits" operator decide karta hai, aur "zyada se zyada" sign decide karta hai. In 2 shabdon me se koi bhi galat padha, to alag galat jawab aata hai, aur jo lift rules todti hai wo asli khatra hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers `p w`. Starter ne unhe pehle se `int` variables me padh liya hai.

Code likhne se pehle sawaal poochho:

- Kya bilkul 8 log allowed hain? Haan. "Zyada se zyada 8" ka matlab hai 8 sabse bada number hai jo theek hai.
- Kya bilkul 680 kg allowed hai? Haan, isi wajah se.
- Agar sirf 1 limit tooti hai, to kya lift rukti hai? Haan. Lift tabhi chal sakti hai jab **dono** limits maani jaayein.
- Kya `p` 0 ho sakta hai? Haan. Khaali lift bhi boxes le ja sakti hai, isliye `0 700` ek `OVERLOAD` hai.

**Output.** Ek shabd: `OK` ya `OVERLOAD`, capital letters me.

**Process.** Logon ki limit check karo, wazan ki limit check karo, aur 2 checks ko jodo.

> **Note:** "Zyada se zyada `x`" ka matlab `<= x`. "`x` se kam" ka matlab `< x`. "`x` se zyada" ka matlab `> x`. "Kam se kam `x`" ka matlab `>= x`. Ye 4 phrases yaad kar lo, kyunki har limit wali problem inme se ek use karti hai.

## Hal tak pahuncho

Chalo ek decision table banate hain. 2 limits hain, aur har ek ya to maani gayi hai ya tooti hai, isliye 4 rows hain.

| People kept? | Weight kept? | Example | Output |
|---|---|---|---|
| yes | yes | `8 680` | `OK` |
| yes | no | `5 700` | `OVERLOAD` |
| no | yes | `9 100` | `OVERLOAD` |
| no | no | `12 900` | `OVERLOAD` |

4 me se sirf 1 row `OK` kehti hai. Yahi `&&` ki shakal hai: true tabhi jab dono hisse true hon.

**Udaharan 1:** `8 680` → `OK`

Kyun ye example? Ye pehla sample hai, aur dono numbers bilkul apni limits par hain. Jo code `<=` ki jagah `<` use karta hai, wo is lift ko rok deta hai, jabki board ise allow karta hai.

**Udaharan 2:** `5 700` → `OVERLOAD`

Kyun ye example? Ye doosra sample hai. Logon ki limit theek hai, par wazan 20 kg zyada hai. Jo code limits ko `||` se jodta hai, wo is lift ko jaane deta hai, kyunki `||` ke liye 1 maani gayi limit kaafi hai.

**Udaharan 3:** `9 100` → `OVERLOAD`

Kyun ye example? 9 chhote bachchon ka wazan bahut kam hai, par 9 abhi bhi 8 se zyada hai. Jo code sirf wazan check karta hai, wo logon ki limit bhool jaata hai aur `OK` kehta hai.

**Udaharan 4:** `0 680` → `OK`

Kyun ye example? Ye bina kisi insaan ke wazan wala edge test karta hai. Ye ye bhi dikhata hai ki yahan 0 ek normal value hai, koi special case nahi.

**Observations.**

- Jawab 4 me se sirf 1 case me `OK` hai, isliye wahi case condition se likhna hai. Baaki sab `else` hai.
- 2 limits ek doosre par depend nahi karti. Unhe kis order me check karte hain, isse jawab nahi badalta.
- Har limit ka apna edge hai: logon ke liye 8 aur wazan ke liye 680. Dono edges ke dono taraf test chahiye.

### Brute force

Lift rokne ki wajah dhoondo, 1 limit ek baar me:

```text
READ p, w
IF p > 8: PRINT "OVERLOAD"
ELSE IF w > 680: PRINT "OVERLOAD"
ELSE: PRINT "OK"
```

Ek dhyaan rakhne wala liftman aise hi sochta hai: "Bahut log? Roko. Bahut bhaari? Roko. Kuch galat nahi? Chalo." Ye sahi hai. Bas ye `OVERLOAD` 2 jagah bolta hai. Ye De Morgan ke law ka bhi accha check hai: "nahi (bahut log ya bahut bhaari)" wahi hai jo "kaafi kam log aur kaafi halka".

### Optimal

`OK` wala case seedha bolo, 1 condition ke saath:

```text
READ p, w
people_ok ← p <= 8
weight_ok ← w <= 680
IF people_ok AND weight_ok:
    ans ← "OK"
ELSE:
    ans ← "OVERLOAD"
PRINT ans
```

2 checks ko `people_ok` aur `weight_ok` naam dena zaroori nahi, par isse code lift ke board jaisa padhta hai. Debug karte waqt tum har ek ko chhap bhi sakte ho.

**Ek galat mod: `&&` ki jagah `||`.** `p <= 8 || w <= 680` likhna lagbhag board jaisa padhta hai. Par `||` tab true hai jab **kam se kam ek** hissa true ho. Isliye `5 700` paas ho jaata hai, kyunki 5 log theek hain, aur lift 20 kg zyada bhaari chal padti hai. Lift me yahi khatarnaak galti hai.

> **Note:** `&&` ya `||` chunne se pehle rule ko "dono" ya "kam se kam ek" ke saath zor se bolo. "Lift chalti hai agar dono limits maani gayi" `&&` hai. "Lift rukti hai agar kam se kam ek limit tooti" `||` hai. Ye 2 sentences ek hi rule hain, 2 taraf se dekhe hue.

**Ek aur galat mod: `<=` ki jagah `<`.** `p < 8 && w < 680` likhna bilkul 8 logon wali lift ko rok deta hai. Society ko har subah complaint milegi, jab 8 padosi saath me neeche jaana chahenge.

## Code likho

Submit se pehle ye check karo:

- Kya tum `&&` use karte ho, taaki dono limits maani jaayein?
- Kya tum dono limits ke liye `<=` use karte ho, kyunki "zyada se zyada" me edge shaamil hai?
- Kya logon ki limit 8 aur wazan ki limit 680 hai, ulti nahi?
- Kya `else` baaki har case ke liye `OVERLOAD` chhapta hai?
- Kya tum shabd capital letters me chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `8 680`, par dry-run karte hain.

[[visual:lift-dry-run]]

| Step | p | w | people_ok | weight_ok | ans |
|---|---|---|---|---|---|
| read | 8 | 680 | – | – | – |
| people | 8 | 680 | true | – | – |
| weight | 8 | 680 | true | true | – |
| check | 8 | 680 | true | true | OK |

Dono checks true hain, isliye `&&` true hai aur `OK` chhapta hai. Ab 1 number ko 1 se badlo: `9 680` aur `8 681` dono ko `OVERLOAD` chhapna chahiye. Ye 2 tests saabit karte hain ki har edge sahi jagah par hai.

**Time complexity (samay) kya hai?** O(1): 2 comparisons, numbers kuch bhi hon. Brute force bhi zyada se zyada 2 comparisons karta hai.

**Space complexity kya hai?** O(1): 2 numbers aur 2 `bool` values.

**Dilchasp observations.**

- Short-circuit thodi madad karta hai: agar `p <= 8` false hai, to `&&` `w` ko dekhta hi nahi.
- Asli lifts me aksar sirf wazan ki limit hoti hai. Board par logon ki limit wazan ki limit ko lagbhag 85 kg per insaan ke average wazan se divide karke aati hai.
- 2 limits ka yahi `&&` bahut jagah aata hai: ek bag jo ek wazan aur ek size ke andar hona chahiye, ya ek loan jisko ek age aur ek income chahiye.

**Aam galtiyan.**

- `||` use karna, jisse ek maani gayi limit tooti hui limit ko chhupa deti hai.
- `<` use karna, jo edge ko tooti hui maanta hai.
- 2 me se sirf 1 limit check karna.
- Numbers ulta kar dena, jaise `p <= 680`.
- `Ok` ya `OVER LOAD` chhapna.

> **Note:** 2 limits wale rule ke liye 4 tarah ke input test karo: dono maani gayi, sirf pehli tooti, sirf doosri tooti, aur dono tooti. Phir har edge par bilkul 1 test jodo. Ye 6 tests upar ki list ki har galti pakad lete hain.

**Related problems.** `ac-mode-by-temp` 3 bands ke edges ke liye wahi `<` ya `<=` wala sawaal poochhta hai. `shipping-charge-zone` ek limit ko zone letter par `switch` ke saath milata hai.

**Interview follow-up.** Display ko ab batana hai ki lift kyun ruki: `TOO MANY` jab `p > 8`, `TOO HEAVY` jab `w > 680`, aur `BOTH` jab dono limits tooti hon. Checks kis order me rakhoge? Pehle `BOTH` check karo, `&&` ke saath, kyunki wo sabse patla case hai. Phir 2 single cases, phir `OK`.

**`&&` ya `||` chunne ke liye rule ko "dono" ya "kam se kam ek" ke saath bolo, "zyada se zyada" ko `<=` banao, aur har limit ko uske edge par aur 1 kadam aage test karo.**
