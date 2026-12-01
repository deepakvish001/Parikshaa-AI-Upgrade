## Samasya

**Doodh ki ek machine 4 readings bhejti hai, par uski dheeli cable unhe bikhra deti hai: kuch ek line par, beech me khaali lines, extra space. 4 numbers padho aur unhe ek line me, kram se, ek-ek space ke saath chhapo.**

```text
Input:
120 450

  300
75
Output:
120 450 300 75
```

Ye sawaal bikhra hua dikhta hai, par iska ilaaj chapter ka sabse shaant idea hai: number reads ko lines se koi matlab hi nahi.

## Samasya samjho

Pehle reading table banao.

| Value | Kahan | Type | Space? |
|---|---|---|---|
| a, b, c, d | kahin bhi, isi kram me | `int` (0 se 1000000) | ye akele tokens hain |

- Hamesha bilkul 4 numbers hote hain.
- Har ek 0 se 10^6 tak hai, isliye `int` kaafi se zyada hai.
- 2 numbers ke beech space, newline ya khaali lines ho sakti hain, kisi bhi mel me.
- Statement ye **nahi** batata ki kaunsa number kis line par hai. Ye sirf **kram** batata hai.

**Output.** Ek line: 4 numbers usi kram me, 2 numbers ke beech bilkul ek space.

> **Note:** Number read number se pehle ke har space, tab aur newline ko skip karta hai. Wo lines nahi ginta. Isliye `cin >> a >> b >> c >> d` `120 450\n\n  300\n75` aur `120\n450\n300\n75` ko bilkul ek jaisa padhta hai.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `120 450` / (khaali) / `  300` / `75` → `120 450 300 75`

Kyun ye example? Ye pehla sample hai. Line 1 me 2 numbers hain, line 2 khaali hai, aur line 3 space se shuru hoti hai. Har tarah ki gadbad kam se kam ek baar aati hai.

**Udaharan 2:** `5000` / (khaali) / (khaali) / `0   999999` / (khaali) / ` 42` → `5000 0 999999 42`

Kyun ye example? Ye doosra sample hai. Isme ek 0 hai, jo phir bhi chhapna hai, aur ek line par 2 numbers ke beech 3 space hain. Output hamesha ek-ek space use karta hai.

**Udaharan 3:** `7 8 9` / `10` → `7 8 9 10`

Kyun ye example? 3 numbers ek line baant-te hain. Jo program har line ka sirf pehla number leta hai wo `7` aur `10` rakhta hai aur `8` aur `9` kho deta hai.

**Udaharan 4:** `1` / `2` / `3` / `4` → `1 2 3 4`

Kyun ye example? Har line par ek number, saaf layout. Line by line wala program ise pass kar leta hai, isi liye saaf test kuch saabit nahi karta.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Yahan newlines ki jagah ka koi matlab nahi. Sirf 4 numbers ka kram maayne rakhta hai.
- Output ka layout tay hai. Hum input ke space ya newlines kabhi copy nahi karte.

### Brute force

Sabse seedha tareeka input ko ek-ek character karke chalta hai. Digit dikhe to use current number me jodta hai. Kuch digits ke baad koi aur cheez dikhe to wo number band kar deta hai.

```text
nums ← empty list, current ← ""
FOR each character ch in the input:
    IF ch is a digit: current ← current + ch
    ELSE IF current is not empty: add current to nums; current ← ""
IF current is not empty: add current to nums
PRINT nums[0], nums[1], nums[2], nums[3] with single spaces
```

Ye chalta hai. Asal me number read andar se lagbhag yahi karta hai. Par ye kaafi lines ka hai, isme ek loop hai jo aapne abhi nahi seekha, aur isme galti karna (jaise aakhri number bhool jaana) aasaan hai.

### Optimal

Skip karne ka kaam number reads ko karne do:

```text
a ← read int
b ← read int
c ← read int
d ← read int
PRINT a, " ", b, " ", c, " ", d
```

Python aur JavaScript me poora input padho aur use **saare** whitespace par split karo: `sys.stdin.read().split()` ya `split(/\s+/)` khaali tukde hata kar. Isse 4 tokens milte hain, layout kaisa bhi ho.

**Ek galat raasta.** Bahut se learners sochte hain ki unhe line by line padhna hai. Wo har line lete hain aur usme se pehla number padhte hain. Udaharan 1 par isse `120` milta hai, phir line 2 khaali, phir `300`, phir `75`, aur `450` kho jaata hai. Output `120 300 75` me sirf 3 numbers hain. **Seekh: numbers ke liye line by line padhna galat aujaar hai; line breaks data ka hissa nahi hain.**

**Ek aur galat raasta.** C++ me learner `getline` se 4 lines padhta hai aur har ek ko `stoi` se number banata hai. Khaali line me koi number nahi, to `stoi` exception throw karta hai aur program crash ho jaata hai. Java `Integer.parseInt(in.nextLine())` ke saath yahi karta hai: line `120 450` ek number nahi hai, isliye wo bhi throw karta hai.

> **Note:** C me `scanf("%d %d %d %d", ...)` isi wajah se chalta hai: `%d` number se pehle ka saara whitespace skip karta hai, newlines samet.

## Code likho

Submit se pehle ye check karo:

- Kya maine bilkul 4 numbers padhe, number reads se, line reads se nahi?
- Kya maine unhe input ke kram me padha: a, b, c, d?
- Kya output me 2 numbers ke beech bilkul ek space hai, aur shuru me kuch nahi?
- Kya maine 0 ko `0` chhapa, chhoda nahi?
- Python aur JavaScript me, kya maine saare whitespace par split kiya aur khaali tukde hataye?

[[code-tabs]]

> **Note:** Humara Java `In` box bhi aise hi kaam karta hai: `in.nextInt()` khud khaali lines ke paar chala jaata hai jab tak agla number na mile. Numbers ke liye aapko kabhi `nextLine()` nahi chahiye.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:scatter-dry-run]]

| Kadam | a | b | c | d | chhapa |
|---|---|---|---|---|---|
| read-a | 120 | – | – | – | – |
| read-b | 120 | 450 | – | – | – |
| read-c | 120 | 450 | 300 | – | – |
| read-d | 120 | 450 | 300 | 75 | – |
| print | 120 | 450 | 300 | 75 | `120 450 300 75` |

read-c wali row dekho. `450` aur `300` ke beech reader ne ek newline, ek poori khaali line aur 2 space skip kiye. Inme se kuch bhi table me nahi dikhta, kyunki inme se kuch bhi maayne nahi rakhta.

**Time complexity (samay) kya hai?** O(L), jahan L input ki lambai hai. Reader har character ek baar dekhta hai, aur input chhota hai.

**Space complexity kya hai?** O(1): 4 `int` variables. Python aur JavaScript me split wali list me 4 items hain, phir bhi constant.

**Dilchasp observations.**

- Wahi reads har layout par chalte hain. Isi liye statements keh sakte hain ki "numbers ek ya zyada lines me diye gaye hain".
- Saaf tests (har line par ek number) line by line wale bugs chhupa dete hain. Bikhre tests unhe dikha dete hain.
- Lines sirf tab maayne rakhti hain jab value me space ho sakte hain. Numbers me kabhi nahi hote.

**Aam galtiyan.**

- Line by line padhna aur har line se sirf ek number rakhna.
- Numbers ke liye `getline` aur `stoi` (ya `nextLine()` aur `parseInt`) use karna.
- Input ke space aur newlines ko output me copy karna.
- Python me `input().split()` sirf ek line padhta hai, isliye baad ki lines ke numbers chhoot jaate hain.

**Related sawaal.** Wapas `three-readings-one-line` par jao, jahan 3 readings ek-ek line par hain. Phir `char-then-number` try karo, jahan ek letter aur ek number ek line baant-te hain aur unhe 2 alag reads chahiye.

**Interview follow-up.** Agar input me 4 numbers aur phir aakhri line par space wala city ka naam hota? Number reads ab bhi sab skip karte. Par city ke line read ko pehle 4th number ke baad wali newline skip karni hogi: C++ me `getline(cin >> ws, city)`.

> **Note:** Numbers aur akele words ke liye **tokens** me socho, lines me nahi. Lines par tabhi jao jab value me space ho sakte hain.

**Number reads space, newline aur khaali lines skip karte hain, isliye 4 values kram se padho aur input ke layout ki fikar chhod do.**
