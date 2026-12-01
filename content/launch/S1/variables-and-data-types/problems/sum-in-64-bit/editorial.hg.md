## Samasya

**2 classes ek business game khelti hain. Class 10A ne `a` game rupees jode aur Class 10B ne `b` game rupees, har ek 2·10^9 tak. `Total: ` aur unka sum chhapo. Sum 4·10^9 tak ja sakta hai, isliye use `int` se bada box chahiye.**

```text
Input:  2000000000 1500000000
Output: Total: 3500000000
```

Jodna aasaan hai. Asli seekh us box ka **type** hai jo jawab rakhta hai.

## Samasya samjho

Kuch bhi aur padhne se pehle bounds padho. Wahi type tay karte hain.

**Input.** Ek line me 2 poore numbers, `a` aur `b`. Starter ne inhe pehle hi `long long` (C, C++) ya `long` (Java) variables me padh liya hai.

- Har ek kitna bada ho sakta hai? 2·10^9 = 2000000000 tak. Sabse bada `int` 2^31 − 1 = 2147483647 hai. To har input, akela, `int` me fit hota hai.
- Sum kitna bada ho sakta hai? 2·10^9 + 2·10^9 = 4·10^9 tak. Ye `int` ki limit ka lagbhag dugna hai.
- Kya amounts chhote ho sakte hain, jaise 1? **Haan.** Sabse chhota sum 2 hai.

**Output.** Ek line: shabd `Total`, ek colon, ek space, phir sum. Aur kuch nahi.

**Process.** Ek addition. Par addition aise box me hona chahiye jo kaafi bada ho.

> **Note:** Lesson ka niyam: dekho ki **jawab** sabse bada kitna ho sakta hai, sirf input nahi. Yahan har input `int` me fit hota hai, aur jawab nahi hota.

Agar jawab fit na ho to kya hota hai? `int` me 32 bits hain. Jab sum 2147483647 paar karta hai, to extra hissa kisi error ke saath gayab nahi hota. Value negative side par **wrap** ho jaati hai, jaise gaadi ka trip meter 99999 se 00000 par ghoom jaata hai. Na C++ chetavni deta hai, na Java. Program bas galat number chhaap deta hai.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain aur har baar poochte hain, "kya ye sum `int` me fit hota hai?"

**Udaharan 1:** `1500 2500` → `Total: 4000`

Kyun ye example? Ye pehla sample hai. Chhoti values: har type ise sahi karta hai. Ye sirf label jaanchta hai.

**Udaharan 2:** `2000000000 1500000000` → `Total: 3500000000`

Kyun ye example? Ye doosra sample hai. 3500000000, 2147483647 se bada hai. Yahan `int` `Total: -794967296` chhaapega, 2 positive amounts se ek negative total.

**Udaharan 3:** `1073741823 1073741824` → `Total: 2147483647`

Kyun ye example? Sum bilkul sabse bada `int` hai. Ye abhi bhi fit hota hai, isliye `int` program pass ho jaata hai. Aise tests dikhate hain ki rekha kahan hai.

**Udaharan 4:** `1073741824 1073741824` → `Total: 2147483648`

Kyun ye example? Udaharan 3 se bas 1 zyada, aur ab `int` toot jaata hai. Sabse chhota overflow sabse tez test hai.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jise aap mann me jaanch sakte ho, par type ke liye Udaharan 2 yaad rakho.

**Observations.**

- 2 inputs jo `int` me fit hote hain, phir bhi aisa sum bana sakte hain jo fit nahi hota.
- `long long` / `long` lagbhag 9·10^18 tak rakhta hai, isliye 4·10^9 uske liye chhota hai.
- Python me har poora number jitna chahiye utna bada ho sakta hai, isliye overflow nahi hota. JavaScript me `Number` poore numbers ko 2^53 − 1, lagbhag 9·10^15, tak exact rakhta hai, isliye 4·10^9 wahan bhi safe hai.

### Brute force

Wahi karo jo notebook me karte: 2 numbers ek ke neeche ek likho aur right se digit-by-digit jodo, jab column 9 paar kare to 1 carry karo.

```text
pad the shorter number with zeros on the left
carry ← 0
FOR each column from right to left:
    s ← digit of a + digit of b + carry
    write the last digit of s, carry ← the rest
IF carry is left: write it in front
PRINT "Total: " and the written digits
```

Ye kabhi overflow nahi hota, kyunki ye digits par kaam karta hai, ek bade box par nahi. Ye achha checker hai. Par ye lamba hai, aur isme aise ideas chahiye jo aapne abhi nahi dekhe (loops). Language khud numbers jod deti hai, agar hum use kaafi bada box dein.

### Optimal

Sab kuch 64-bit box me rakho:

```text
READ a, b            (already in long long / long)
total ← a + b        (total is long long / long too)
PRINT "Total: ", total
```

**Ek galat mod.** "Har input `int` me fit hota hai, to main `int` me padhunga." C me ye `int a, b;` ke saath `scanf("%d %d", ...)` aur `printf("%d", a + b)` jaisa dikhta hai. `2000000000 1500000000` par sum wrap hota hai aur program `Total: -794967296` chhaapta hai. Judge Wrong Answer kehta hai.

**Ek aur galat mod.** Inputs `long long` hain, par total `int total = a + b;` likha gaya. Sum pehle sahi nikalta hai, phir 32-bit box me thoosa jaata hai, aur phir wrap ho jaata hai. Raaste me kahin bhi ek chhota `int` jawab todne ke liye kaafi hai.

> **Note:** C me type aur format match hone chahiye. `long long` `%lld` se padha aur chhapa jaata hai. `long long` ko `%d` se chhapne par kachra aata hai, chahe value khud sahi ho.

## Code likho

Code me kaam ki 2 lines hain. Submit se pehle ye check karo:

- Kya `total` `long long` (C, C++) ya `long` (Java) hai, `int` nahi?
- C me kya main padhne aur chhapne dono ke liye `%lld` use karta hoon?
- Kya label bilkul `Total: ` hai, capital T, ek colon aur ek space ke saath?
- Kya maine aur kuch nahi chhapa, jaise `Enter numbers`?
- Kya maine `2000000000 2000000000`, sabse bade case, se test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `1500 2500` par dry-run karte hain.

[[visual:class-total-dry-run]]

| Step | a | b | total | printed |
|---|---|---|---|---|
| read | 1500 | 2500 | – | – |
| add | 1500 | 2500 | 4000 | – |
| print | 1500 | 2500 | 4000 | `Total: 4000` |

Ab yahi kaagaz par `2000000000 1500000000` ke saath karo. Table waisi hi dikhti hai, total 3500000000 ke saath. `int` total ke saath add wali row me uski jagah −794967296 dikhta. Wahi ek row poora bug hai.

**Time complexity (samay) kya hai?** O(1). Ek addition aur ek print.

**Space complexity kya hai?** O(1): 3 boxes, `a`, `b` aur `total`, har ek 8 bytes.

**Dilchasp observations.**

- Wrap hui value random nahi hai. 3500000000 − 2^32 = −794967296. Box sirf aakhri 32 bits rakhta hai.
- Har jagah `long long` use karne se speed me lagbhag kuch fark nahi padta. Shak ho to bada type chuno.
- Chhote numbers wala sample overflow chhupa sakta hai. Hamesha sabse bada input test karo.

**Aam galtiyan.**

- `int` input ya `int` total.
- C me `%lld` ki jagah `%d`.
- `Total:4000` (bina space) ya `total: 4000` (chhota t).
- Is baat par bharosa ki "pehle sample par chal gaya".

> **Note:** Aadat banao: har problem me type chunne se pehle sabse bada possible jawab likho. 4·10^9 > 2147483647 ka matlab `long long` / `long`.

**Related problems.** `mobile-number-long` ek 10-digit number rakhta hai jo kabhi `int` me fit nahi hota. `swap-and-sum-big` 10^18 tak jaata hai, jahan JavaScript ko bhi `BigInt` chahiye.

**Interview follow-up.** Agar 3 classes hoti, har ek 2·10^9 tak? Sum 6·10^9 tak pahunchta hai, jo 9·10^18 se bahut neeche hai, isliye `long long` / `long` ab bhi kaafi hai. Agar 10^9 classes hoti? Tab kisi bhi type par bharosa karne se pehle aap phir se sabse bada sum check karte.

**Type sabse bade jawab se chuno, input se nahi: 2 safe `int` values bhi ek unsafe sum bana sakti hain.**
