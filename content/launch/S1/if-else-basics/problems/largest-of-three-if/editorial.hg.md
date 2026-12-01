## Samasya

**Teen poore numbers `a`, `b` aur `c` (har ek -10^9 se 10^9 tak). Sirf `if` use karke sabse bada chhapo: ab tak ki best value rakho, aur `max` use mat karo.**

```text
Input:  -500 1200 300
Output: 1200
```

2 numbers wala shape aap lesson se jaante ho: `bigger = a` se shuru karo, phir agar `b` bada hai to use badal do. Yahan hum us shape ko 3 numbers tak kheenchte hain. Ye chhota kadam lagta hai, par 2 mashhoor galtiyan yahin rehti hain. Dono laaparwah test pass karti hain aur dhyaan se kiye test me fail hoti hain.

## Samasya samjho

**Input.** Ek line me 3 poore numbers. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya numbers negative ho sakte hain? **Haan.** Stall ko nuksaan ho sakta hai, aur teeno 3 nuksaan ho sakte hain.
- Kya numbers barabar ho sakte hain? **Haan.** Tab sabse badi value ek baar chhapti hai.
- Kya `int` kaafi hai? **Haan.** Har number size me zyada se zyada 10^9 hai, aur hum sirf compare karte hain. Kuch bhi joda ya guna nahi hota.

**Output.** Ek poora number: 3 me se sabse bada.

**Process.** Numbers ko ek-ek karke dekho, aur ab tak dekha sabse accha yaad rakho.

> **Note:** Jawab hamesha 3 numbers me se hi ek hota hai. Isliye `best` ki shuruaati value bhi unme se ek honi chahiye. 0 jaisi banaai hui shuruaat galti se jeet sakti hai jab har asli number usse neeche ho.

## Hal tak pahuncho

Socho Mr. Mishra ek parchi se 3 results ek-ek karke padh rahe hain, aur ab tak ke sabse acche ke aage pencil ka nishaan laga rahe hain.

**Udaharan 1:** `-500 1200 300` → `1200`

Kyun ye example? Ye pehla sample hai, aur sabse bada beech me hai. Best -500 se shuru hota hai, 1200 par jaata hai, aur wahin rehta hai kyunki 300 chhota hai. Jo code `c` ko sirf `a` se compare karta hai, wo yahan 300 kehta hai, kyunki 300 > -500.

**Udaharan 2:** `700 250 900` → `900`

Kyun ye example? Ye doosra sample hai, aur sabse bada aakhir me hai. Best 700 se shuru hota hai, 250 ke baad 700 rehta hai, aur 900 par jaata hai.

**Udaharan 3:** `-8 -3 -6` → `-3`

Kyun ye example? Teeno 3 nuksaan hain. Jawab negative hai. Jo code `best = 0` se shuru karta hai, wo kabhi hilta nahi, kyunki koi result 0 se upar nahi, aur wo 0 chhapta hai, jo kisi stall ka result bhi nahi.

**Udaharan 4:** `5 5 2` → `5`

Kyun ye example? Upar ke liye tie. `b > best` ke saath doosra 5 pehle wale ki jagah nahi leta, aur ye theek hai: value same hai. Barabar values jawab kabhi nahi badalti.

**Observations.**

- Har step ke baad `best` ab tak dekhe gaye numbers me sabse bada hai. Code yahi vaada nibhaata hai.
- Kisi `if` ka `else` nahi hai: jab naya number bada nahi, to kuch karne ki zaroorat nahi. Ye "default, phir sirf kabhi-kabhi badlo" shape hai.
- 2 `if` blocks alag hain, ek ke baad ek, aur yahan ye sahi hai. Doosre ko `best` dekhna hai, jise pehle ne shayad badal diya ho.

### Brute force

3 numbers sort karo aur aakhri wala lo:

```text
values ← sort(a, b, c)     (small to large)
PRINT the last of values
```

Is par bharosa karna aasaan hai, isliye ye accha checker banta hai. Par ye sorting use karta hai, jo humne abhi banaaya nahi, aur zaroorat se zyada kaam karta hai: ye teeno 3 numbers ko order me lagaata hai jabki humein sirf upar wala chahiye.

### Optimal

```text
READ a, b, c
best ← a
IF b > best:
    best ← b
IF c > best:
    best ← c
PRINT best
```

**Ek galat mod: sirf `a` se compare karna.** `if (b > a) best = b;` phir `if (c > a) best = c;`. Ye padhne me accha lagta hai: "kya b a se behtar hai, kya c a se behtar hai". Par ye kabhi nahi poochhta ki kya `c` `b` ko harata hai. Pehle sample par 300 > -500 true hai, isliye `best` 300 ban jaata hai aur 1200 kho jaata hai. Fix ek shabd ka hai: `a` se nahi, `best` se compare karo.

**Ek aur galat mod: 0 se shuru karna.** `best = 0`, phir 3 checks. Dono samples pass hote hain, kyunki har ek me ek positive result hai. Phir ek bura din aata hai, `-8 -3 -6`, aur code 0 chhapta hai.

**Teesra galat mod: chhoote case wala nested `if`.** `if (a > b) { if (a > c) print a; else print c; } else { print b; }`. Dono samples phir pass hote hain. Par `else` me `b` ko `c` se compare kiye bina chhaap diya jaata hai. `1 5 9` ke liye ye 5 chhapta hai. Nested version sahi banaaya ja sakta hai, par usko dono blocks me `if` chahiye, aur running best zyada simple hai.

> **Note:** "Dono samples pass ho gaye" yahan bahut kam saabit karta hai. 3 me se 2 galat mod dono samples pass karte hain. Hamesha apne tests jodo: sabse bada pehle, beech me aur aakhir me, sab negative, aur ek tie.

## Code likho

Submit se pehle ye check karo:

- Kya `best` `a` se shuru hota hai, 0 se nahi?
- Kya har `if` naye number ko `best` se compare karta hai?
- Kya ye `>` hai (ya `>=`, yahan dono chalte hain), har block par braces ke saath?
- Kya koi `max` call nahi hai, jaisa problem kehti hai?
- Kya `best` dono `if` blocks ke baad ek baar chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `-500 1200 300` par dry-run karte hain.

[[visual:largest-dry-run]]

| Step | a | b | c | best |
|---|---|---|---|---|
| read | -500 | 1200 | 300 | – |
| start | -500 | 1200 | 300 | -500 |
| take-b | -500 | 1200 | 300 | 1200 |
| check-c | -500 | 1200 | 300 | 1200 |

Phir `1200` chhapta hai. `check-c` step par `300 > 1200` false hai, isliye block skip hota hai aur `best` apni value rakhta hai.

**Time complexity (samay) kya hai?** O(1): 3 numbers ke liye bilkul 2 comparisons. Brute force bhi 3 numbers ke liye O(1) me chalta hai, par sorting zyada comparisons karti hai.

**Space complexity kya hai?** O(1): 4 chhote `int` boxes.

**Dilchasp observations.**

- `n` numbers ke liye yahi idea `n − 1` comparisons leta hai, har naye number ka ek. Loop ke saath, jo S1 me aage aata hai, ye list me sabse badi value dhoondhne ka standard tareeka ban jaata hai.
- Yahan `>` aur `>=` same chhapa hua jawab dete hain, kyunki tie same value rakhta hai. Agar humein chhapna hota ki **kaunsa** stall jeeta, to choice maayne rakhti: `>` tie par pehla stall rakhta hai, aur `>=` baad wale par chala jaata hai.
- Sabse chhoti value bhi `<` ke saath isi tarah nikalti hai.

**Aam galtiyan.**

- Har number ko `best` ki jagah `a` se compare karna.
- 0 se shuru karna, jo sab numbers negative hone par fail hota hai.
- Nested blocks jo `b` ko `c` se compare karna bhool jaate hain.
- Aisa `else` use karna jo `best = c` set karta hai, jo bade `b` ko phenk deta hai.

> **Note:** Running best ko asli shuruaati value chahiye. Pehla number use karo, 0 ya -1 jaisa andaaza kabhi nahi.

**Related problems.** `point-quadrant` ek `if` ke dono blocks ke andar `if` use karta hai, jo nested shape ka sahi roop hai. `bigger-of-two-if` isi idea ka 2 numbers wala version hai.

**Interview follow-up.** 3 numbers me se doosra sabse bada kaise chhapoge, phir bhi sirf `if` se? 2 boxes rakho, `first` aur `second`. Jab naya number `first` ko harata hai, to purana `first` neeche `second` me chala jaata hai. Jab wo sirf `second` ko harata hai, to `second` ki jagah le leta hai. `-500 1200 300` par try karo: jawab 300 hai.

**Sirf `if` se sabse bada nikaalne ke liye `best` ko pehle number se shuru karo aur har naye number ko `best` se compare karo, pehle wale se kabhi nahi.**
