## Samasya

**Ek point (`x`, `y`), har number -10^9 se 10^9 tak aur koi bhi 0 nahi. `if` ke andar `if` use karke uska quadrant chhapo, 1, 2, 3 ya 4.**

```text
Input:  -3 5
Output: 2
```

4 jawab hain, aur har ek 2 baaton par depend karta hai: kya `x` positive hai, aur kya `y` positive hai? Ek `if` sirf ek sawaal ka jawab de sakta hai. Isliye hum pehle `x` ke baare me poochhte hain, aur phir 2 blocks me se har ek ke andar `y` ke baare me. Is chapter ki ye pehli problem hai jisme `if` ke dono blocks me apna ek `if` hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers `x y`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya `x` ya `y` 0 ho sakta hai? **Nahi.** Statement iska vaada karta hai, isliye cone kabhi line par nahi hota, aur "0 se bada nahi" ka matlab "0 se chhota" hai.
- Kya numbers bade ho sakte hain? Size me 10^9 tak, par hum unhe sirf 0 se compare karte hain. Kuch bhi guna nahi hota, isliye `int` kaafi hai.

**Output.** Ek digit: 1, 2, 3 ya 4.

**Process.** Side nikaalo (east ya west), phir aadha hissa (north ya south), phir quadrant ka naam batao.

4 quadrants flagpole ke charon taraf aise ghoomte hain:

| | west (`x < 0`) | east (`x > 0`) |
|---|---|---|
| north (`y > 0`) | 2 | 1 |
| south (`y < 0`) | 3 | 4 |

> **Note:** Numbering anticlockwise ghoomti hai: 1 north-east hai, 2 north-west, 3 south-west, 4 south-east. To quadrant 2 1 ke baayein hai, aur quadrant 4 1 ke **neeche**. 2 aur 4 ko mila dena yahan sabse aam galti hai.

## Hal tak pahuncho

Chalo kuch cones haath se rakhte hain.

**Udaharan 1:** `-3 5` → `2`

Kyun ye example? Ye pehla sample hai. `x` -3 hai, isliye cone west me hai: quadrant 2 ya 3. `y` 5 hai, isliye wo north me hai. West aur north 2 hai.

**Udaharan 2:** `7 -2` → `4`

Kyun ye example? Ye doosra sample hai. `x` 7 hai, isliye east: quadrant 1 ya 4. `y` -2 hai, isliye south. East aur south 4 hai, 2 nahi.

**Udaharan 3:** `-8 -6` → `3`

Kyun ye example? Dono numbers negative hain. Ye wo case hai jo aalsi code bhool jaata hai, kyunki koi sample yahan tak nahi pahunchta. Jo code kabhi 3 nahi chhapta, wo yahan fail hota hai.

**Udaharan 4:** `1000000000 1000000000` → `1`

Kyun ye example? Sabse bada point. Ye sirf check karta hai ki badi values se koi dikkat nahi. Koi dikkat nahi hoti, kyunki hum unhe sirf 0 se compare karte hain.

**Observations.**

- `x > 0` pata chalne ke baad sirf 2 quadrants possible hain. Phir andar wale `if` ko bas ek aur sawaal chahiye.
- Dono andar wale sawaal same hain, `y > 0`. Sirf jawab alag hain: east side par 1 ya 4, west side par 2 ya 3.
- Kyunki `x` kabhi 0 nahi hota, bahar wale `else` ka matlab sach me `x < 0` hai. Yahi baat `y` ke liye bhi hai.

### Brute force

Saare 4 sign jodon ko ek table me likho, aur point ko usme dhoondo:

```text
table:  (x > 0, y > 0) → 1
        (x < 0, y > 0) → 2
        (x < 0, y < 0) → 3
        (x > 0, y < 0) → 4
PRINT table[(x > 0, y > 0)]
```

Python me ye ek dictionary hai. Ye accha checker hai kyunki ye bas statement ko data ki tarah likhna hai. Par humne abhi dictionaries ya arrays nahi seekhe, isliye abhi ke liye `if` wala version hi likhna hai.

### Optimal

```text
READ x, y
IF x > 0:
    IF y > 0: q ← 1
    ELSE:     q ← 4
ELSE:
    IF y > 0: q ← 2
    ELSE:     q ← 3
PRINT q
```

**Ek galat mod: quadrants 2 aur 4 ulat dena.** East-aur-south block me `q = 2` likh dena, kyunki "1 ke baad 2 aata hai". Sample `7 -2` 4 ki jagah 2 chhapta hai. 4 hisson ko ek baar kaagaz par banao aur drawing apne paas rakho.

**Ek aur galat mod: ek side par sirf `x` test karna.** Aisa code jo east side par `y` check karta hai par west side par bas `q = 2` likh deta hai. Dono samples pass hote hain, kyunki unke west wale points north me hain. Phir `-8 -6` aata hai, aur ye 3 ki jagah 2 chhapta hai.

**Teesra galat mod: 2 alag `if` blocks.** `q = 1`, phir `if (x < 0) q = 2`, phir `if (y < 0) q = 4`. Dono samples phir pass hote hain. Par `-8 -6` ke liye dono blocks chalte hain, doosra pehle ko overwrite kar deta hai, aur ye 3 ki jagah 4 chhapta hai. Alag `if` blocks tabhi theek hain jab har ek alag cheez decide kare.

> **Note:** Jawab `q` me rakho aur saare blocks ke baad, end me ek baar chhapo. Tab har raaste ko `q` ko value deni padti hai, aur ek nazar me dikh jaata hai ki saare 4 quadrants cover hain.

## Code likho

Submit se pehle ye check karo:

- Kya bahar wala sawaal `x` ke baare me hai, aur andar wale `y` ke baare me?
- Kya east block 1 ya 4 deta hai, aur west block 2 ya 3?
- Kya saare 4 raaste `q` set karte hain?
- Kya end me ek hi print hai, saare blocks ke bahar?
- Kya har block me braces hain, andar wale blocks me bhi?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `-3 5` par dry-run karte hain.

[[visual:quadrant-dry-run]]

| Step | x | y | q | kya hota hai |
|---|---|---|---|---|
| read | -3 | 5 | – | numbers padhe |
| check-x | -3 | 5 | – | `x > 0` false hai: bahar wale `else` me jao |
| check-y | -3 | 5 | – | `y > 0` true hai: andar wala `if` block chalta hai |
| pick | -3 | 5 | 2 | west aur north |

Phir `2` chhapta hai. Poora east block, apne andar wale `if` ke saath, kabhi chala hi nahi.

**Time complexity (samay) kya hai?** O(1): har raaste par bilkul 2 comparisons. Table look-up bhi O(1) hai.

**Space complexity kya hai?** O(1): 3 chhote `int` boxes.

**Dilchasp observations.**

- Har raasta bilkul 2 sawaal poochhta hai, zyada nahi. Yahi nesting ka tohfa hai: bahar wala jawab batata hai ki andar kaunsa sawaal poochhna hai.
- Yahi shape kisi bhi 2 haan-ya-na baaton par chalta hai jo 4 results deti hain: jaise weekday ya weekend par adult ya bachche ka ticket.
- Agar point line par ho sakta (`x = 0` ya `y = 0`), to humein ek paanchva jawab chahiye hota, aur `else` blocks ka matlab "0 se chhota" nahi reh jaata.

**Aam galtiyan.**

- Quadrants 2 aur 4 ulat dena.
- Sirf ek side par `y` check karna.
- Alag `if` blocks use karna jo ek doosre ko overwrite karte hain.
- Bina wajah `>=` aur `<=` use karna; kyunki 0 kabhi nahi aata, `x > 0` hi kaafi hai.

> **Note:** 4 tarah ke jawab ke liye 4 inputs test karo, har quadrant ka ek. Samples sirf 2 aur 4 cover karte hain, isliye `1 1` aur `-8 -6` khud jodo.

**Related problems.** `better-coupon` ek hi `if ... else` se 2 offers me se 1 chunta hai. `largest-of-three-if` ek ke baad ek 2 saadhe `if` blocks se running best rakhta hai.

**Interview follow-up.** Agar point axis par bhi ho sakta, aur aise point ke liye `0` chhapna ho? Ye pehle, alag se check karo. Agar `x` 0 hai to 0 chhapo; warna, agar `y` 0 hai to 0 chhapo; warna wahi 4-raaste wala code chalao. Har naya case purane code ke charon taraf ek aur `if` ban jaata hai.

**2 haan-ya-na baaton se bane 4 cases ke liye pehli baat bahar wale `if` se poochho, phir uske 2 blocks me se har ek ke andar doosri baat poochho.**
