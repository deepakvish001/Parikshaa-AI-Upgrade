## Samasya

**2 solar farms ne grid ko `a` aur `b` units bheje, har ek 2·10^9 tak. Unka average `(a + b) / 2` chhapo, neeche round karke. Sum 4·10^9 tak ja sakta hai, isliye jodna 64-bit box me hona chahiye.**

```text
Input:  2000000000 1999999999
Output: 1999999999
```

Jawab kabhi sabse badi reading se bada nahi hota. Yahi jaal hai. Jawab `int` me fit hota hai, par beech wala step nahi.

## Samasya samjho

Pehle bounds padho. Wahi har box ka type tay karte hain.

**Input.** Ek line me 2 poore numbers, `a` aur `b`. Starter ne inhe pehle hi `long long` (C, C++) ya `long` (Java) me padh liya hai.

- Har reading kitni badi ho sakti hai? 2·10^9 = 2000000000 tak. Sabse bada `int` 2147483647 hai. To har reading akele `int` me fit hoti hai.
- Kya reading 0 ho sakti hai? **Haan.** Bure saal me koi farm kuch na bheje, aisa ho sakta hai. To `0 0` ek asli input hai, aur uska jawab 0 hai.
- `a + b` kitna bada ho sakta hai? 4·10^9 tak. Ye `int` limit ka lagbhag dugna hai.
- Jawab kitna bada ho sakta hai? Zyada se zyada 2·10^9, kyunki average kabhi badi value se zyada nahi hota.

**Output.** Ek line me ek poora number. Koi label nahi. Koi decimal point nahi.

**Process.** Jodo, phir aadha karo, phir agar sum odd hai to aadha hissa chhod do.

> **Note:** C, C++ aur Java me "neeche round" muft milta hai. Jab `/` ke dono taraf poore numbers hon, to computer point ke baad wala hissa chhod deta hai. To `17 / 2` 8 hai. Python me `//` use karo. JavaScript me `Math.floor` use karo.

Beech wale step ka size kyun maayne rakhta hai? Har value ek box me rehti hai. `a + b` wale box ko 4·10^9 rakhna hai, chahe aakhri jawab phir se chhota ho jaaye. Computer aage nahi dekhta. Wo pehle jodta hai, usi type me jo dono taraf ka hai. Agar wo type `int` hai, to division shuru hone se pehle hi sum negative number par wrap ho jaata hai.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain aur 2 cheezein dekhte hain: sum ka size, aur kya sum odd hai.

**Udaharan 1:** `7 10` → `8`

Kyun ye example? Ye pehla sample hai. 17 odd hai, isliye asli average 8.5 ban jaata hai 8. Ye rounding ka niyam dikhata hai.

**Udaharan 2:** `2000000000 1999999999` → `1999999999`

Kyun ye example? Ye doosra sample hai. Sum 3999999999, 2147483647 se bada hai. `int` me ye −294967297 par wrap hota hai, aur uska aadha −147483648 hai. 2 positive readings ka negative average!

**Udaharan 3:** `3 5` → `4`

Kyun ye example? Dono readings odd hain. Ye "pehle aadha karo" wale idea ko pakadta hai, jo 1 + 2 = 3 deta hai.

**Udaharan 4:** `1073741824 1073741824` → `1073741824`

Kyun ye example? Sum 2147483648 hai, `int` limit se bas 1 aage. Ye sabse chhota sum hai jo `int` program tod deta hai.

**Observations.**

- Jawab `int` me fit hota hai, par sum nahi. Beech ke steps check karo, sirf input aur output nahi.
- `long long` / `long` lagbhag 9·10^18 tak rakhta hai, isliye 4·10^9 uske liye bahut chhota hai.
- Python me poora number jitna chahiye utna bada ho sakta hai. JavaScript me `Number` 2^53 − 1, lagbhag 9·10^15, tak exact hai, isliye 4·10^9 wahan bhi safe hai.

### Brute force

Yahan "brute" ka matlab hai zyada dhyaan wala, zyada seedha tareeka. Har reading ko alag se aadha karo, taaki koi number input se bada na ho:

```text
half_a ← a / 2,  left_a ← a % 2
half_b ← b / 2,  left_b ← b % 2
PRINT half_a + half_b + (left_a + left_b) / 2
```

Aakhri hissa khoye hue half wapas rakhta hai. Agar dono readings odd hain, to `left_a + left_b` 2 hai, aur 2 / 2 se 1 judta hai. Agar sirf ek odd hai, to wo 1 hai, aur 1 / 2 se 0 judta hai. Ye sahi hai aur kabhi overflow nahi hota. Par isme 3 extra steps hain, aur har ek me galti ki jagah hai. Ye achha checker hai, pehli likhne wali cheez nahi.

### Optimal

Sum ko 64-bit box me rakho:

```text
READ a, b            (already in long long / long)
s ← a + b            (s is long long / long too)
avg ← s / 2          (whole-number division drops the half)
PRINT avg
```

**Ek galat mod.** "Har reading `int` me fit hoti hai, to main `int` me padhunga." Java me ye `int a = in.nextInt();` aur phir `(a + b) / 2` hai. `2000000000 2000000000` par sum −294967296 par wrap hota hai, aur program −147483648 chhaapta hai. Wrong Answer.

**Ek aur galat mod.** "Main bada sum hi nahi banaunga aur `a / 2 + b / 2` likhunga." Ye kabhi overflow nahi hota. Par `3 5` par ye 1 + 2 = 3 deta hai, jabki sahi jawab 4 hai. Har odd reading 1/2 chhod deti hai, aur 2 chhode hue half milkar ek poora unit banate hain. Samples ise nahi pakadte: `7 10` me sirf ek reading odd hai. Hidden tests pakadte hain.

> **Note:** Overflow ka fix bhi wahi jawab dena chahiye. Kisi "safe" formula par bharosa karne se pehle use chhote odd numbers par test karo, jahan rounding dikhti hai.

## Code likho

Code me kaam ki 2 lines hain. Submit se pehle ye check karo:

- Kya sum `s` `long long` (C, C++) ya `long` (Java) hai, `int` nahi?
- C me kya main `%lld` se chhaapta hoon?
- Kya main poore-number division use karta hoon, taaki 17 / 2 se 8 mile, 8.5 nahi?
- Python me kya maine `//` likha, `/` nahi? JavaScript me kya maine `Math.floor` use kiya?
- Kya maine sirf number chhapa, bina label ke?
- Kya maine `3 5` aur `2000000000 2000000000` test kiye?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `7 10` par dry-run karte hain.

[[visual:farm-average-dry-run]]

| Step | a | b | s | avg | printed |
|---|---|---|---|---|---|
| read | 7 | 10 | – | – | – |
| add | 7 | 10 | 17 | – | – |
| halve | 7 | 10 | 17 | 8 | – |
| print | 7 | 10 | 17 | 8 | `8` |

Ab yahi kaagaz par `2000000000 1999999999` ke saath karo. 64-bit box me add wali row 3999999999 dikhati hai aur halve wali row 1999999999. `int` box me add wali row −294967297 dikhati. Wahi ek row poora bug hai.

**Time complexity (samay) kya hai?** O(1). Ek addition, ek division aur ek print.

**Space complexity kya hai?** O(1): 4 boxes, `a`, `b`, `s` aur `avg`.

**Dilchasp observations.**

- Wrap hua sum random nahi hai. 3999999999 − 2^32 = −294967297. `int` box sirf aakhri 32 bits rakhta hai.
- Jo readings kabhi negative nahi hoti, unke liye trick `a + (b − a) / 2` bhi bada sum bachaati hai, jab `a ≤ b`. Ye aapko binary search me phir milegi, jahan 2 positions ka average nikalte hain.
- Yahan Python ka `//` aur C ka `/` ek jaisa jawab dete hain kyunki kuch bhi negative nahi hai. Negative numbers ke saath wo alag dishaon me round karte hain.

**Aam galtiyan.**

- `int` sum, ya `int` inputs.
- `a / 2 + b / 2`, jo dono readings odd hone par 1 kam deta hai.
- C me `%lld` ki jagah `%d`.
- `double` use karna: `(a + b) / 2.0` `8.5` ya `8.0` chhaapta hai, jo poora number nahi hai.
- Python ka `/`, jo bhi `8.5` deta hai.

> **Note:** Har formula ke liye 3 sawaal poocho: input kitna bada ho sakta hai, har beech ka step kitna bada ho sakta hai, aur jawab kitna bada ho sakta hai. In 3 me sabse bada type chunta hai.

**Related problems.** `int-edge-neighbours` bilkul `int` range ke kinare par kaam karta hai, jahan 1 zyada bhi bahut hai. `product-mod-billion` me beech ka step kahin bada hai: 10^18 tak ka product.

**Interview follow-up.** Agar har reading 9·10^18 tak ho sakti, taaki `long long` bhi sum na rakh sake? Tab brute tareeka hi jawab hai: pehle har reading aadhi karo aur dono odd hon to 1 wapas jodo. Ya, `a ≤ b` ke liye, `a + (b − a) / 2` use karo. Interviewer sunna chahta hai ki aapne beech wala step dekha, sirf jawab nahi.

**Jawab fit hota hai, par beech wala step shayad nahi: box hamesha us sabse badi value ke hisaab se chuno jo program raaste me banata hai.**
