## Samasya

**Do poore numbers `a` aur `b` hain, aur har ek 32-bit `int` me fit hota hai (−2147483648 se 2147483647). `if` use karke bada wala chhapo. Agar dono barabar hain, to wahi value chhapo.**

```text
Input:  -2500 4000
Output: 4000
```

Casting wale chapter se aap `max(a, b)` jaante ho. Yahan hum use khud ek `if` se banayenge, kyunki yahi idea aage 100 ya ek million numbers me sabse bada dhoondhta hai. Raaste me 2 traps hain: wo case jab dono numbers barabar hon, aur lalchaane wala test `a - b > 0`, jo `int` ki limits ke paas toot jaata hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `a` aur `b`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya koi value negative ho sakti hai? **Haan.** Loss negative number ki tarah likha jaata hai.
- Kya `a` aur `b` barabar ho sakte hain? **Haan.** Tab hum wo value ek baar chhapte hain.
- Kya har value `int` me fit hoti hai? **Haan**, statement ke hisaab se.
- Kya `a - b` `int` me fit hota hai? **Hamesha nahi.** `2147483647 -1` ke liye ye 2147483648 hai, `int` ki limit se ek zyada.

**Output.** Ek poora number: badi value, negative ho to minus sign ke saath.

**Process.** Dono numbers dekho aur wo rakho jo doosre se chhota nahi hai.

> **Note:** Jawab hamesha 2 input values me se ek hota hai, isliye wo hamesha `int` me fit hota hai. Sirf beech me nikaali gayi value, jaise `a - b`, range se bahar ja sakti hai. Jo nahi chahiye, use calculate hi mat karo.

## Hal tak pahuncho

Chalo din ke results ki kuch jodiyan compare karte hain.

**Udaharan 1:** `-2500 4000` → `4000`

Kyun ye example? Ye pehla sample hai. Loss ke saamne profit: doosra number bada hai. Ye wo case dikhata hai jab pehla guess badalna padta hai.

**Udaharan 2:** `12000 -300` → `12000`

Kyun ye example? Ye doosra sample hai. Ab pehla number bada hai, isliye pehla guess pehle se sahi hai aur kuch nahi badalta.

**Udaharan 3:** `-700 -700` → `-700`

Kyun ye example? Barabar values. Jo program sirf "a bada hai" aur "b bada hai" sambhalta hai, wo yahan kuch bhi nahi chhaap sakta hai.

**Udaharan 4:** `2147483647 -1` → `2147483647`

Kyun ye example? Values `int` ke kinare par hain. Insaan ke liye jawab aasaan hai, par `a - b` 2147483648 hai, jo `int` me fit nahi hota. Ye test karta hai ki code seedha compare karta hai ya nahi.

**Observations.**

- Kisi bhi 2 numbers ke liye inme se bilkul ek sach hai: `a > b`, `a < b`, ya `a == b`. Aakhri case me koi bhi value jawab hai.
- Isliye hum ek guess se shuru kar sakte hain, `bigger = a`, aur use sirf tab badlein jab `b` sach me bada ho. Tab barabar wale case ke liye extra code nahi chahiye.
- `b > a` jaisa seedha comparison kabhi overflow nahi hota. Computer 2 stored values ko jaisi hain waise compare karta hai.

### Brute force

Dono numbers ek list me daalo, sort karo, aur aakhri item lo.

```text
READ a, b
values ← sort [a, b] from small to big
PRINT the last item of values
```

Ye har jodi ke liye sahi hai, barabar wali aur `int` ke kinare wali bhi. Par ye sirf 2 numbers compare karne ke liye sort use karta hai, aur wo decision chhupa deta hai jo hum seekhne aaye hain.

### Optimal

Ye lesson wala "default, jo sirf kabhi-kabhi badle" shape hai.

```text
READ a, b
bigger ← a
IF b > bigger:
    bigger ← b
PRINT bigger
```

`-2500 4000` ke liye: guess −2500 hai, test `4000 > -2500` true hai, isliye `bigger` 4000 banta hai. `12000 -300` ke liye: guess 12000 hai, test `-300 > 12000` false hai, isliye `bigger` 12000 hi rehta hai. `-700 -700` ke liye: test `-700 > -700` false hai, aur guess −700 pehle se sahi hai.

2 prints wala `if-else` bhi sahi hai: `if (a >= b)` to `a` chhapo, `else` me `b`. Guess wala roop seekhne laayak hai, kyunki ye bina naye branches ke bahut se numbers tak badhta hai.

**Ek galat mod.** Comparison ulti taraf: `if (a < b)` to `a` chhapo, `else` me `b`. Padhne me lagbhag same hai, par ye har baar chhoti value chhapta hai. Sample ke saath condition zor se padho: "agar −2500 4000 se kam hai, to −2500 chhapo". Turant galat lagta hai.

**Ek aur galat mod.** Difference test karo: `if (a - b > 0)` to `a` chhapo. Maths me ye `a > b` jaisa hi hai. `int` me nahi. `2147483647 -1` ke liye `a - b` 2147483648 hona chahiye, par `int` 2147483647 par ruk jaata hai. Java me value ghoom kar −2147483648 ban jaati hai, test false hota hai, aur program `-1` chhapta hai. C aur C++ me signed overflow undefined behaviour hai, jo aur bura hai: kuch bhi ho sakta hai.

**Teesra galat mod.** 2 alag strict tests: `if (a > b)` to `a` chhapo, aur phir `if (b > a)` to `b` chhapo. Jab `a == b`, dono tests false hain aur program kuch nahi chhapta.

> **Note:** 2 numbers compare karne hain, to unhe compare karo: `b > a`. Pehle kabhi subtract mat karo. Subtraction overflow ho sakta hai; comparison nahi.

## Code likho

Submit se pehle ye check karo:

- Kya main `bigger = a` se shuru karta hoon aur use sirf `b > bigger` par badalta hoon?
- Kya main seedha compare karta hoon, kahin bhi `a - b` nahi?
- Kya `a == b` hone par mera code kuch chhapta hai?
- Kya comparison sahi taraf hai (`b > bigger`, `b < bigger` nahi)?
- Kya maine 2 barabar negative numbers aur `int` ke kinare ki ek jodi test ki?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `-2500 4000` par dry-run karte hain.

[[visual:bigger-dry-run]]

| Step | a | b | `b > bigger` | bigger |
|---|---|---|---|---|
| read | -2500 | 4000 | – | – |
| guess | -2500 | 4000 | – | -2500 |
| check | -2500 | 4000 | true | -2500 |
| take | -2500 | 4000 | – | 4000 |

Phir `4000` chhapta hai. Doosre sample par `check` row `false` kehti hai, `take` row kabhi nahi hoti, aur 12000 chhapta hai.

**Time complexity (samay) kya hai?** O(1). Ek assignment, ek comparison, shaayad ek aur assignment, aur ek print. Brute force 2 items sort karta hai, ye bhi O(1), par zyada kaam ke saath.

**Space complexity kya hai?** O(1): 3 `int` boxes.

**Dilchasp observations.**

- Guess wala pattern kitni bhi values ke liye chalta hai. 3 values ke saath aap aisi 2 `if` lines ek ke baad ek likhoge. Loops ke saath, loop ke andar ek `if` sabko sambhal leta hai.
- Chhoti value ke liye wahi shape rakho aur ek character ulto: `if (b < smaller)`.
- Asli code me sorting aur ranking ke bahut se bugs "subtract karke compare" se aate hain. Ye aadat abhi chhod dena accha hai, jab programs chhote hain.

**Aam galtiyan.**

- Comparison galat taraf, jo chhoti value chhapta hai.
- `if (a - b > 0)`, jo `int` ke kinaron par overflow hota hai.
- 2 strict `if`, barabar values ke liye koi case nahi.
- `;` ke saath `if (b > bigger);`, jisse `bigger = b;` har baar chalta hai aur program hamesha `b` chhapta hai.

> **Note:** Kisi bhi "2 values me se ek chuno" problem ke liye 3 jodiyan test karo: pehla bada, doosra bada, aur barabar. Phir range ke kinaron par ek jodi jodo.

**Related problems.** `voter-eligibility` 1 value ko fixed number se compare karta hai. `free-delivery-check` bhi fixed number se compare karta hai, aur phir har block me alag total nikaalta hai.

**Interview follow-up.** `a` aur `b` me se bada kaise dhoondhoge aur ye bhi kaise bataoge ki wo kiska tha, Hetal ka ya Jignesh ka? Ek doosra variable `who` rakho, guess `"Hetal"` ke saath, aur use usi `if` block me badlo jo `bigger` badalta hai. Ek decision, 2 updates, braces ki ek jodi ke andar.

**Guess se shuru karo, use sirf tab badlo jab doosri value badi ho, aur subtract karne ki jagah seedha compare karo.**
