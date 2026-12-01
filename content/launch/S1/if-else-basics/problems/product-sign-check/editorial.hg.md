## Samasya

**Do poore numbers `a` aur `b` (har ek -10^9 se 10^9 tak). `a × b` ke sign ke liye `POSITIVE`, `NEGATIVE` ya `ZERO` chhapo.**

```text
Input:  -12 -7
Output: POSITIVE
```

Sawaal chhota hai, par isme 2 jaal chhupe hain. Pehla jaal size hai: `a × b` 10^18 ho sakta hai, jo `int` ke liye bahut bada hai. Jab `int` overflow hota hai, to wo error ke saath rukta nahi. Wo wrap ho jaata hai, aur sign galat nikal sakta hai. Doosra jaal teesra jawab hai, `ZERO`, jise jaldi wala 2-raaste ka `if ... else` bhool jaata hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers. Starter ne unhe pehle se 64-bit variables me padh liya hai: C aur C++ me `long long`, Java me `long`, JavaScript me BigInt.

- Kya number negative ho sakta hai? **Haan**, -10^9 tak.
- Kya number 0 ho sakta hai? **Haan.** Tab product 0 hai, doosra number chahe kuch bhi ho.
- Product kitna bada ho sakta hai? -10^9 × -10^9 = 10^18. Ye `int` ki lagbhag 2.1 × 10^9 wali limit se bahut upar hai, par 64 bits me fit hota hai, jiski limit lagbhag 9.2 × 10^18 hai.

**Output.** Capital letters me ek shabd: `POSITIVE`, `NEGATIVE` ya `ZERO`.

**Process.** Product ka sign nikaalo. 3 results hain, isliye ek `if ... else` kaafi nahi.

> **Note:** Overflow hamesha "ek bada galat number" nahi hota. `int` me 65536 × 65536 bilkul 0 ban jaata hai, aur 50000 × 50000 ek negative number. Dono asli products positive hain. To overflow sign badal sakta hai, aur yahi cheez ye problem poochhti hai.

## Hal tak pahuncho

Humein school ke sign niyam pata hain: same sign wale 2 numbers positive product dete hain, alag sign negative, aur 0 se guna kuch bhi 0 hai. Computer seedha guna karke result bhi dekh sakta hai. Chalo kuch inputs try karte hain.

**Udaharan 1:** `-12 -7` → `POSITIVE`

Kyun ye example? Ye pehla sample hai. -12 × -7 = 84. Do negative milkar positive banate hain.

**Udaharan 2:** `35 -6` → `NEGATIVE`

Kyun ye example? Ye doosra sample hai. 35 × -6 = -210. Alag sign negative banate hain.

**Udaharan 3:** `0 7` → `ZERO`

Kyun ye example? Ye teesre shabd tak pahunchta hai. Sirf 2 raaste wala code, "positive warna negative", yahan `NEGATIVE` chhapta hai. 0 na positive hai na negative.

**Udaharan 4:** `50000 50000` → `POSITIVE`

Kyun ye example? Asli product 2500000000 hai, jo `int` ki limit se upar hai. Java `int` me ye wrap hokar -1794967296 ban jaata hai, isliye `int` wala code `NEGATIVE` chhapta hai. 64 bits se humein asli product milta hai, aur wo positive hai.

**Observations.**

- Bahar wala `if (p > 0)` `POSITIVE` ko nikaal leta hai. Uske `else` me sirf negative aur 0 bachte hain, isliye doosra `if (p < 0)` unhe alag karta hai.
- Agar koi bhi number 0 hai, to product 0 hai. To `ZERO` tabhi aata hai jab `a` ya `b` 0 ho.
- Size me 10^9 tak ke 2 numbers ka 64-bit product kabhi overflow nahi hota, isliye uska sign hamesha asli sign hai.

### Brute force

Hum bina guna kiye, sirf signs se bhi decide kar sakte hain:

```text
IF a = 0: PRINT "ZERO"
ELSE:
    IF b = 0: PRINT "ZERO"
    ELSE:
        IF a > 0:
            IF b > 0: PRINT "POSITIVE"
            ELSE:     PRINT "NEGATIVE"
        ELSE:
            IF b > 0: PRINT "NEGATIVE"
            ELSE:     PRINT "POSITIVE"
```

Isme 64-bit numbers ki zaroorat hi nahi, jo acchi baat hai. Par isme 6 raaste aur sahi karne ke liye 5 conditions hain, jabki optimal code me 3 raaste aur 2 conditions. Zyada raaste matlab phisalne ki zyada jagah.

### Optimal

```text
READ a, b                (64-bit)
p ← a × b
IF p > 0:
    PRINT "POSITIVE"
ELSE:
    IF p < 0:
        PRINT "NEGATIVE"
    ELSE:
        PRINT "ZERO"
```

**Ek galat mod: product `int` me.** Java me `int p = a * b` compile hota hai aur koi error nahi deta. Chhote samples ke liye ye sahi hai, isliye dono samples pass hote hain. Par `65536 65536` ke liye ye `ZERO` chhapta hai, aur `50000 50000` ke liye `NEGATIVE`. Dono ka sahi jawab `POSITIVE` hai.

**Ek aur galat mod: sirf 2 raaste.** `if (p > 0) POSITIVE else NEGATIVE`. Ye bhi dono samples pass karta hai. Phir `0 7` aata hai, `p` 0 hai, `p > 0` false hai, aur `else` `NEGATIVE` chhap deta hai.

**Teesra galat mod: 0 ke bina sign niyam.** Jo code `a > 0` aur `b > 0` check karta hai par 0 ke baare me kabhi nahi poochhta, wo 0 ko negative number ki tarah treat karta hai. `0 7` `NEGATIVE` deta hai, aur `-3 0` `POSITIVE`, kyunki wo "2 negative" samajhta hai. Dono `ZERO` hone chahiye.

> **Note:** C aur C++ me overflow hone wala `int` guna wrap hoga, iski bhi guarantee nahi. Language ise undefined kehti hai, to program kuch bhi chhap sakta hai. Ye ek aur wajah hai ki jaise hi product 2.1 × 10^9 paar kar sake, `long long` chuno.

## Code likho

Submit se pehle ye check karo:

- Kya `p` 64-bit variable hai (`long long`, `long`, ya JavaScript me BigInt)?
- Kya bahar wali condition `p > 0` hai, aur andar wali `p < 0`?
- Kya aakhri `else` `ZERO` chhapta hai?
- Kya har block me braces hain?
- Kya shabd bilkul `POSITIVE`, `NEGATIVE` aur `ZERO` hain, capital letters me?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `-12 -7` par dry-run karte hain.

[[visual:sign-dry-run]]

| Step | a | b | p |
|---|---|---|---|
| read | -12 | -7 | – |
| product | -12 | -7 | 84 |

`p > 0` true hai, isliye `POSITIVE` chhapta hai, aur poora `else` block skip hota hai. Doosre sample ke liye `p` -210 hai. `p > 0` false hai, hum `else` me jaate hain, `p < 0` true hai, aur `NEGATIVE` chhapta hai.

**Time complexity (samay) kya hai?** O(1): ek guna aur zyada se zyada 2 comparisons. Brute force bhi O(1) hai, 4 comparisons tak.

**Space complexity kya hai?** O(1): 3 number boxes.

**Dilchasp observations.**

- Brute force dikhata hai ki humein asal me product ki zaroorat hi nahi, sirf signs ki. Ye idea tab kaam aata hai jab numbers guna karne ke liye bhi bahut bade hon.
- `ZERO` ke liye 2 me se sirf ek number ka 0 hona kaafi hai. `0 0` bhi `ZERO` hai.
- Yahi 3-raaste wala shape, `> 0`, phir `< 0`, phir baaki, har "sign kya hai" sawaal par chalta hai: munafa, temperature ka badlaav, bank balance.

**Aam galtiyan.**

- Product ke liye `int` use karna, jisse bade products wrap hote hain aur sign ulat jaata hai.
- Sirf 2 raaste likhna aur `ZERO` bhool jaana.
- Sign niyamon me 0 ko negative maan lena.
- `POSITIVE` ki jagah `Positive` chhapna.

> **Note:** Kisi bhi "sign" problem ke liye 5 tarah ke input test karo: dono positive, dono negative, alag signs, ek 0, aur sabse bade size. Samples inme se sirf 2 dete hain, baaki khud jodo.

**Related problems.** `parking-fee-hours` 2 fees niyamon me se chunne ke liye `if ... else` use karta hai. `better-coupon` 2 daam compare karta hai aur use tie sambhalna padta hai.

**Interview follow-up.** Agar numbers 100 digits tak ke hote, jo `long long` me store bhi nahi ho sakte? Unhe strings ki tarah padho. Number 0 hai agar string `0` hai, aur negative hai agar wo `-` se shuru hoti hai. Phir brute force wale sign niyam bina kisi guna ke jawab de dete hain.

**3 outcomes wale sign ke liye 64 bits me guna karo aur ek `if` lagao jiske `else` ke andar doosra `if` ho, aur 0 wala case kabhi mat bhoolo.**
