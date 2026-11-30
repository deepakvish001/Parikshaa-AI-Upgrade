## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak. Wo number chhapo jo uske digits ulte kram me likhne par milta hai, ek normal number ki tarah bina aage ke zeros ke. Isliye 1200 se 21 milta hai, aur 0 se 0.**

```text
Input:  907100
Output: 1709
```

Ye lesson wala reverse loop hai. Har round `n % 10` se `n` ka aakhri digit leta hai, use naye number `rev` ke daayein sire par rakhta hai, aur `n / 10` se use `n` se hata deta hai. Do baarikiyan tay karti hain ki jawab sahi hai ya nahi: `rev` ko bhi 64-bit number hona chahiye, aur tumhe number banana hai, digits ek-ek karke chhapne nahi.

## Samasya samjho

**Input.** Ek poora number `n`, parcel number. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Uska ulta 0 hai.
- Kya `n` ke ant me zeros ho sakte hain? **Haan.** Wo zeros ulte number ke aage chale jaate hain, aur number aage zeros nahi dikhata. Isliye 907100 se 1709 milta hai.
- Kya `n` ek `int` me aata hai? **Nahi.** Wo 10^18 ho sakta hai.
- Kya ulta number ek `int` me aata hai? **Nahi.** 1234567890123 ka ulta 3210987654321 hai, 13 digits ke saath. 1000000009 jaisa 10 digit wala `n` jo khud fit hota hai, uska ulta, 9000000001, bhi nahi aata.

**Output.** Ek line me ek poora number: ulta number, bina aage ke zeros ke.

**Process.** `rev` ko 0 se shuru karo. Jab tak `n` 0 se zyada hai, `rev = rev * 10 + n % 10` karo, phir `n = n / 10`. `rev` chhapo.

> **Note:** `rev * 10` `rev` ke har digit ko ek jagah baayein khiskaata hai aur daayein ek khaali jagah chhodta hai. Digit jodna us jagah ko bhar deta hai. Digits `n` ke daayein se nikalte hain aur `rev` me daayein se ghuste hain, isliye unka kram ulat jaata hai.

## Hal tak pahuncho

Chalo kuch parcel numbers haath se ulte karte hain.

**Udaharan 1:** `907100` → `1709`

Kyun ye example? Ye pehla sample hai. Jo pehle do digits nikalte hain wo zeros hain. `rev` 0 hai, aur `0 * 10 + 0` abhi bhi 0 hai, isliye kuch nahi hota. Phir 1, 7, 0, 9 aate hain, aur `rev` 1, 17, 170, 1709 badhta hai. Aage ke zeros apne aap gayab ho jaate hain.

**Udaharan 2:** `1234567890123` → `3210987654321`

Kyun ye example? Ye doosra sample hai. Ulte number me 13 digits hain. Ye 2147483647 se bahut upar hai, jo sabse bada `int` hai. Agar `rev` ek `int` hai, to wo loop ke beech me overflow hota hai, aur chhapa hua number bekaar hota hai.

**Udaharan 3:** `0` → `0`

Kyun ye example? Ye khaas value hai. Loop 0 round chalta hai, aur `rev` abhi bhi 0 hai. Yahi sahi jawab hai, isliye koi extra `if` nahi chahiye. Jo program digits ek-ek karke chhape, wo yahan khaali line chhapega.

**Udaharan 4:** `1000000000000000000` → `1`

Kyun ye example? Ye sabse bada input hai, 10^18. Loop 19 round chalta hai. Pehle 18 round khaali `rev` me zeros jodte hain, aur aakhri round 1 jodta hai. Sabse bada input sabse chhote jawabon me se ek deta hai.

**Observations.**

- Loop har digit ke liye ek baar chalta hai, zyada se zyada 19 baar.
- Ulte number me kabhi `n` se zyada digits nahi hote. Jab `n` ke ant me zeros hon, to kam hote hain.
- Sabse bada mumkin ulta number 999999999999999999 hai, 18 nines ka ulta. Ye 9223372036854775807 se neeche hai, jo sabse badi 64-bit value hai, isliye yahan `long long` aur `long` hamesha kaafi hain.
- Loop `n` ko mita deta hai. Agar purana number bhi chahiye hota, to pehle uski copy banani padti.

### Brute force

`n` ko text me likho, uske characters ant se shuru tak padho, aur nateeje ko wapas number banao:

```text
READ n as text
back ← empty text
FOR i FROM last position DOWN TO first:
    back ← back + character i
PRINT back as a number
```

Text ko wapas number banana aage ke zeros hata deta hai. Hamara test tool ise doosri raay ke roop me use karta hai. Par isme text ke tools chahiye jo tumne abhi nahi seekhe. Neeche wale loop ko sirf `%`, `/`, `*` aur `+` chahiye.

### Optimal

```text
READ n          (64-bit)
rev ← 0         (64-bit)
WHILE n > 0:
    d ← n % 10
    rev ← rev * 10 + d
    n ← n / 10
PRINT rev
```

**Ek galat mod: `rev` ek `int`.** Bahut learners `n` ko `long long` banate hain kyunki problem aisa kehta hai, par `rev` ko `int` chhod dete hain kyunki "wo bas ek helper hai". 1234567890123 ke liye `rev` 10 round ke baad 2147483647 paar kar jaata hai. Java me value chupchaap ek galat number me wrap ho jaati hai, aur C aur C++ me signed overflow ki ijaazat hi nahi hai. Chhapa hua jawab galat hai, aur koi chetavni nahi milti.

**Ek aur galat mod: digit dar digit chhapna.** Har round me `n % 10` chhapna, digits ke beech kuch nahi, ulte number jaisa dikhta hai. 9071 ke liye ye 1709 chhapta hai, jo sahi hai. Par 907100 ke liye ye 001709 chhapta hai, kyunki `n` ke ant ke zeros pehle nikalte hain. Number me aage zeros nahi hote, isliye jawab 1709 hona chahiye. 0 ke liye ye tareeka kuch bhi nahi chhapta.

> **Note:** Jab problem ulta number ek number ki tarah maange, to use `rev = rev * 10 + d` se banao. Jab wo har digit maange, zeros samet, to digits nikalte hi chhapo. Kaun sa maanga gaya hai, ye jaanne ke liye statement padho.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `n` aur `rev` dono `long long` (C, C++) ya `long` (Java) hain? C me kya wo `%lld` se padhe aur chhape gaye hain?
- Kya `rev` 0 se shuru hota hai?
- Kya update bilkul `rev = rev * 10 + n % 10` hai, aur uske baad hi `n = n / 10`?
- Kya condition `n > 0` hai?
- Kya `907100` 1709 chhapta hai, aur `0` 0?
- Kya `rev` loop ke baad ek hi baar chhapta hai?

[[code-tabs]]

JavaScript me `n` aur `rev` dono `BigInt` hain, kyunki dono 2^53 paar kar sakte hain. Isliye `rev` `0n` se shuru hota hai, aur update `rev * 10n + d` hai. Ek `BigInt` aur ek normal `Number` ek jod me mila nahi sakte.

## Jaancho aur seekho

Chalo pehle sample `907100` par code ka dry run karte hain.

[[visual:reverse-dry-run]]

| Round | n pehle | d = n % 10 | rev baad me | n `/ 10` ke baad |
|---|---|---|---|---|
| 1 | 907100 | 0 | 0 | 90710 |
| 2 | 90710 | 0 | 0 | 9071 |
| 3 | 9071 | 1 | 1 | 907 |
| 4 | 907 | 7 | 17 | 90 |
| 5 | 90 | 0 | 170 | 9 |
| 6 | 9 | 9 | 1709 | 0 |

Ab `n` 0 hai, aur loop rukta hai. Program 1709 chhapta hai. Round 1 aur 2 dekho: digit 0 tha aur `rev` 0 tha, isliye kuch nahi badla. Round 5 alag hai: `rev` 17 tha, isliye 0 sach me andar gaya aur 170 bana.

**Time complexity (samay) kya hai?** O(d), jahan `d` digits ki ginti hai: zyada se zyada 19 round.

**Space complexity kya hai?** O(1): bas `n`, `d` aur `rev`.

**Dilchasp observations.**

- Do baar ulta karne se hamesha `n` wapas nahi milta. 907100 → 1709 → 9071. Ant ke zeros pehli yaatra me hi kho jaate hain.
- Number ke andar ka zero, jaise 1709 ka 0, bacha rehta hai. Sirf `n` ke ant ke zeros gayab hote hain.
- Yahi line, `rev * 10 + d`, kisi bhi number ko uske digits se baayein se daayein banane ka tareeka hai. Yahan digits bas ulte kram me aate hain.

**Aam galtiyan.**

- `rev` ko `int` me rakhna, jisse lambe ulte numbers overflow hote hain.
- Digits ek-ek karke chhapna, jisse aage zeros dikhte hain.
- `rev = rev + d * 10` likhna, jo khiskaane ko gadbad kar deta hai.
- `rev` ko 1 se shuru karna, jisse har jawab me ek extra digit aa jaata hai.
- `while (n > 9)` likhna, jisse `n` ka pehla digit kabhi nahi judta.

> **Note:** Ulta karne ka ek achha test 1000000009 jaisa number hai. Wo khud `int` me aata hai, par uska ulta nahi. Aise tests 32-bit `rev` ko pakad lete hain, tab bhi jab `n` 64-bit ho.

**Related problems.** `largest-and-smallest-digit` yahi loop use karta hai, par number banane ki jagah do digits rakhta hai. `palindrome-number-check` yahi ulta number banata hai, phir use `n` ki bachaayi hui copy se milata hai.

**Interview follow-up.** Maan lo `n` 9223372036854775807 tak koi bhi number ho sakta hai, jo sabse badi 64-bit value hai. Uska ulta, 7085774586302733229, phir bhi aata hai, par 1000000000000000099 ka ulta nahi aata. Line `rev * 10 + d` se pehle tum kaise jaanchoge ki agla kadam overflow karega?

**Number ko `n > 0` tak `rev = rev * 10 + n % 10` se ulta karo; `rev` ko bhi 64-bit rakho, aur digits chhapne ki jagah number banao.**
