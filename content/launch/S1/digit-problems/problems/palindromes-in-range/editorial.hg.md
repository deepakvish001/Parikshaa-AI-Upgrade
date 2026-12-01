## Samasya

**2 poore numbers `a` aur `b` padho, jahan 1 ≤ a ≤ b ≤ 10^9 aur b − a ≤ 10^5. `a` se `b` tak, dono shaamil, wo numbers gino jo dono taraf se ek jaise padhe jaate hain.**

```text
Input:  8 12
Output: 3
```

Lesson me tumne ek number check kiya tha: copy banao, copy ulto, compare karo. Yahan wahi check ek range ke har number ke liye karna hai aur haan wale jawab ginne hain. Isliye program me 2 loops hain: ek `for` loop jo `a` se `b` tak chalta hai, aur uske andar `while` digit loop jo abhi wale number ko ulat deta hai. Yahan loop ke andar loop theek hai; aage ke chapters is shape ko achhe se padhte hain.

## Samasya samjho

**Input.** Ek line me `a` aur `b`. Starter ne unhe padh liya hai.

- Kya `b` range ka hissa hai? **Haan.** "`a` se `b` tak, dono shaamil." 8 se 12 tak ki range me 5 numbers hain: 12 − 8 + 1.
- Kya 1 digit wala number palindrome hai? **Haan.** 7 ulta padho to bhi 7 hai.
- Kya `a` `b` ke barabar ho sakta hai? **Haan.** Tab 1 token hai, aur jawab 0 ya 1 hai.
- Zyada se zyada kitne numbers? b − a ≤ 10^5, isliye zyada se zyada 100001 numbers.
- Kya 64 bits chahiye? **Nahi.** Har number zyada se zyada 10^9 hai, aur uska reverse zyada se zyada 999999999. Dono `int` me aate hain.

**Output.** Ek poora number: ginti. Wo 0 bhi ho sakti hai.

> **Note:** Jis number ke aakhir me 0 ho, wo yahan kabhi palindrome nahi hota. Uske reverse se 0 gayab ho jaata hai: 10 ulta 1 hai, aur 120 ulta 21. Koi number 0 se shuru nahi hota, isliye wo match nahi kar sakta.

## Hal tak pahuncho

Chalo kuch ranges haath se check karte hain.

**Udaharan 1:** `8 12` → `3`

Kyun ye example? Ye pehla sample hai aur 5 numbers me saare cases dikhata hai. 8 aur 9 1 digit wale palindromes hain. 10 ulta 1 banta hai, isliye nahi. 11 ulta 11 banta hai, isliye haan. 12 ulta 21 banta hai, isliye nahi. Ginti 3 hai.

**Udaharan 2:** `120 250` → `13`

Kyun ye example? Ye doosra sample hai. 100s me palindromes 1?1 jaise hain: yahan 121 se 191, yaani 8. 200s me wo 2?2 jaise hain: 202 se 242, yaani 5. Ye pattern tumhe program ko haath se check karne me madad karta hai.

**Udaharan 3:** `121 121` → `1`

Kyun ye example? Range me sirf 1 token hai, aur wo palindrome hai. Jo loop `b` se pehle ruk jaata hai, wo use kabhi nahi dekhta aur 0 chhapta hai.

**Udaharan 4:** `12 21` → `0`

Kyun ye example? Koi palindrome hai hi nahi: 11 range se theek pehle hai, aur 22 theek baad. Jawab 0 phir bhi chhapna hai.

**Observations.**

- Ek number ka check lesson wala palindrome check hai. Sirf uske aas-paas ka loop naya hai.
- Copy `t` har `i` ke liye phir se banni chahiye, aur `rev` har `i` ke liye 0 se shuru hona chahiye.
- `rev` ko `i` se compare karo, jis number se shuru kiya tha. Digit loop ke baad `t` 0 hai.
- Kaam: zyada se zyada 100001 numbers, har ek me zyada se zyada 10 digits. Ye lagbhag 10^6 chhote steps hain, jo har language me tez hai.

> **Note:** Seema b − a ≤ 10^5 hi "har number check karo" ko kaafi tez banati hai. 1 se 10^9 tak saare numbers check karne me lagbhag 10^10 steps lagenge, jo bahut dheema hai. Hamesha dekho ki tumhara loop kitne numbers par jaata hai.

### Brute force

Har number ko text me likho aur text ko uski ulti copy se compare karo:

```text
count ← 0
FOR i FROM a TO b:
    s ← i written as text
    IF s equals s backwards: count ← count + 1
PRINT count
```

Python me ye `str(i) == str(i)[::-1]` hai. Hamara test tool ise jawab check karne ke liye use karta hai. Par ye strings use karta hai, jo is chapter ne is kaam ke liye nahi sikhaye, aur ye digit loop ka abhyaas nahi karata.

### Optimal

```text
READ a, b
count ← 0
FOR i FROM a TO b:          (b included)
    t ← i
    rev ← 0
    WHILE t > 0:
        rev ← rev × 10 + t % 10
        t ← t / 10
    IF rev == i: count ← count + 1
PRINT count
```

Outer loop ek token chunta hai. Inner loop uski ek copy ulat deta hai. `if` compare karta hai aur ginta hai. Phir outer loop agle token par jaata hai.

**Ek galat mod: `i < b`.** Aadat se `for (i = a; i < b; i++)` likhna aasaan hai. Tab aakhri token kabhi check nahi hota. Zyada tar ranges phir bhi sahi ginti deti hain, kyunki `b` aksar palindrome nahi hota. Isliye bug dikhna mushkil hai. Test `121 121` use pakadta hai: jawab 1 hai, par loop bilkul nahi chalta aur 0 chhapta hai.

**Ek aur galat mod: "palindrome ko 2 digits chahiye".** Kuch log condition me `i >= 10` jod dete hain, sochkar ki 7 ginne ke liye bahut chhota hai. Problem kehti hai ki har 1 digit wala number palindrome hai. `8 12` ke liye wo program 3 ki jagah 1 chhapta hai.

**Ek aur jaal: `t` se compare karna.** Digit loop `t` ko 0 tak bhaag deta hai. Agar `if` `rev == t` kahe, to wo 0 se compare karta hai, aur kabhi kuch nahi ginta.

## Code likho

Submit se pehle ye check karo:

- Kya outer loop `i <= b` use karta hai, taaki `b` shaamil ho?
- Kya `t = i` aur `rev = 0` outer loop ke andar, har `i` ke liye naye, set hote hain?
- Kya `if` `rev` ko `i` se compare karta hai, `t` se nahi?
- Kya 1 digit wale numbers gine jaate hain? `1 9` try karo: jawab 9 hai.
- Kya ginti ek baar, outer loop ke baad, chhapti hai?

[[code-tabs]]

JavaScript me `t / 10` fraction deta hai, isliye code use kaatne ke liye `Math.floor(t / 10)` likhta hai, baaki languages ke integer division jaisa.

## Jaancho aur seekho

Chalo code ko pehle sample, `8 12`, par dry-run karte hain.

[[visual:palindromes-dry-run]]

| i | digit loop ke baad rev | rev == i? | count |
|---|---|---|---|
| 8 | 8 | haan | 1 |
| 9 | 9 | haan | 2 |
| 10 | 1 | nahi | 2 |
| 11 | 11 | haan | 3 |
| 12 | 21 | nahi | 3 |

`i` = 12 ke baad outer loop khatam hota hai, aur program 3 chhapta hai. 10 ke liye digit loop pehle 0 aur phir 1 deta hai: aakhir ka zero gayab ho jaata hai, isiliye 10 palindrome nahi hai.

**Time complexity (samay) kya hai?** O((b − a + 1) · d), jahan `d` digits ki ginti hai, zyada se zyada 10. Seemaon ke saath ye lagbhag 10^6 steps hai. **Space** O(1) hai.

**Dilchasp observations.**

- 1 se 9 tak har number ginta hai; 10 se 99 tak sirf 11, 22, …, 99 ginte hain, yaani 9. 100 se 999 tak 90 hain: pehle digit ke 9 vikalp hain aur beech wale ke 10.
- Numbers bade hone par palindromes kam hote jaate hain. 10^9 ke paas, 10^5 numbers ki range me sirf lagbhag 10 hote hain.
- Even digits wala har palindrome 11 ka multiple hai. 1221 / 11 = 111 try karo.

**Aam galtiyan.**

- `i < b` par rukna.
- 1 digit wale numbers na ginna.
- Loop ke baad `rev` ko `t` se compare karna.
- `rev = 0` ek hi baar, outer loop se pehle, set karna, jisse purane digits bane rehte hain.
- Digit loop me khud `i` ko badalna, jisse outer loop toot jaata hai.

> **Note:** Jab koi loop loop counter `i` par kaam kare, hamesha pehle copy banao. Digit loop apne number ko khatam kar deta hai, aur `for` loop ko agle token par jaane ke liye `i` abhi bhi chahiye.

**Related problems.** `base-b-to-decimal` yahi digit loop badhti place value ke saath use karta hai. `next-palindrome-number` bhi yahi palindrome check use karta hai, par pehla palindrome milne tak aage badhta hai.

**Interview follow-up.** Kya tum 10^9 tak ke palindromes har number check kiye bina gin sakte ho? Hint: palindrome apne pehle aadhe se tay ho jaata hai. 9 digit wale palindromes kitne hain?

**`a` se `b` tak har `i` ke liye `i` ki nayi copy ulto aur reverse `i` ke barabar ho to use gino; `b` shaamil karo, aur 1 digit wale numbers bhi gino.**
