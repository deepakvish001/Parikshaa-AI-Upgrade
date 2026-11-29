## Samasya

**Line 1 ek poora naam hai (1 se 50 characters, spaces allowed). Line 2 umar hai (1 ≤ age ≤ 120). `<name> will be <age + 1> next year.` chhapo.**

```text
Input:  Ammini Joseph
        58
Output: Ammini Joseph will be 59 next year.
```

Ye revision problem module ki 2 skills check karta hai: spaces wali poori line padhna, aur text aur number se ek output sentence banana. Arithmetic sirf `+ 1` hai. Saara dhyaan reading aur spaces par jaata hai.

## Samasya samjho

Chalo 3 sawaal paper par answer karte hain: input, process, output.

**Input.** 2 lines. Starter ne line 1 ko text variable `name` me, aur line 2 ko `age` naam ke `int` me pehle se padh liya hai.

- Kya naam me spaces ho sakte hain? **Haan.** `Ammini Joseph` 2 shabd hai, aur naam 5 ya zyada shabdon ka bhi ho sakta hai.
- Kya naam 1 shabd ka ho sakta hai? **Haan**, jaise `Tess`.
- Kya naam me signs ho sakte hain? **Haan**: dots, hyphen ya apostrophe, jaise `K. P. Varghese` ya `Mary-Ann D'Cruz`.
- Sabse badi umar kya hai? 120, isliye `age + 1` zyada se zyada 121 hai. Ye aaram se `int` me aata hai.

**Process.** Umar me 1 jodo. Aur kuch nahi badalta: naam bilkul waisa hi copy hota hai jaisa aaya.

**Output.** Ek sentence: naam, phir 9 characters ` will be ` dono taraf space ke saath, phir nayi umar, phir ` next year.` pehle ek space aur aakhir me full stop ke saath.

> **Note:** Starter naam ko jaan boojh kar sahi tareeke se padhta hai. Agar aap reads khud likhte, to C++ me `cin >> name` ya Java me `in.next()` jaisa ek shabd wala read pehle space par ruk jaata. Apni language ka starter dekho aur notice karo ki kaun si call **poori line** padhti hai.

## Hal tak pahuncho

Chalo kuch calendar lines haath se chhaapte hain.

**Example 1:** `Ammini Joseph` aur `58` → `Ammini Joseph will be 59 next year.`

Kyun ye example? Ye pehla sample hai. Naam ke beech me space hai, isliye use line ki tarah padhna zaroori hai. Phir 58 + 1 = 59.

**Example 2:** `Tess` aur `9` → `Tess will be 10 next year.`

Kyun ye example? Ye doosra sample hai. Naam 1 shabd ka hai, aur 9 + 1 = 10 me 9 se zyada digits hain. Number chhaapne ke liye kabhi fixed width nahi chahiye, isliye sentence bas 1 character lamba ho jaata hai.

**Example 3:** `K. P. Varghese` aur `120` → `K. P. Varghese will be 121 next year.`

Kyun ye example? Isme sabse badi umar aur dots wala 3 shabdon ka naam hai. Dots naam ka hissa hain aur waise hi chhapte hain.

**Example 4:** `Elsy` aur `15` → `Elsy will be 16 next year.`

Kyun ye example? 1 shabd wala naam galat ek-shabd read se bhi paas ho jaata hai. Par C me, agar aap `fgets` ka rakha hua newline kaatna bhool gaye, to `Elsy` bhi toot jaata hai: output 2 lines ka ban jaata hai.

**Observations.**

- Naam text hai, aur hum use kabhi nahi badalte. Hum bas uske baad aur text chipkaate hain.
- Umar ek number hai. Hum usme 1 jodte hain, aur phir sentence ke andar use wapas text bana dete hain.
- Fixed shabdon ke quotes ke **andar** spaces hain: ` will be ` aur ` next year.`. Unke bina output `Ammini Josephwill be59next year.` padhta hai.

> **Note:** Java aur JavaScript me `name + " will be " + (age + 1)` me brackets zaroori hain. Unke bina Java pehle `age` ko text ki tarah jodta hai aur phir `1` ko, aur `59` ki jagah `581` deta hai.

### Brute force

Line reads bhool jao. Poora input ek text block ki tarah padho, aur ek ek character chalo. Pehle newline se pehle ka har character naam ka hai. Newline ke baad, umar ko digit by digit banao: age = age × 10 + agla digit.

```text
READ all input as text
name ← characters before the first newline
age ← 0
FOR each digit d after the newline:
    age ← age × 10 + d
PRINT name, " will be ", age + 1, " next year."
```

Ye dikhata hai ki line read andar kya karta hai. Ise likhna dheema hai aur galti aasaan hai, isliye hum ise sirf checker ki tarah use karte hain.

### Optimal

```text
READ line 1 into name        (the whole line)
READ line 2 into age         (a number)
next_age ← age + 1
PRINT name + " will be " + next_age + " next year."
```

**Ek galat mod.** Java me `String name = in.next();`. Ye sirf `Ammini` padhta hai. Phir `in.nextInt()` shabd `Joseph` se milta hai, aur `Integer.parseInt` error throw karta hai. Program kuch chhaapne se pehle crash ho jaata hai.

**Ek aur galat mod.** C++ me `cin >> name;`. Ye bhi sirf `Ammini` padhta hai. Phir `cin >> age` `Joseph` se milta hai, fail hota hai, aur `age` 0 ban jaata hai. Calendar ab kehta hai `Ammini will be 1 next year.`, jo do baar galat hai.

**Teesra galat mod.** C me newline kaate bina `fgets`. Naam `Ammini Joseph` plus ek newline ki tarah store hota hai, isliye sentence 2 lines me toot jaata hai.

## Code likho

Submit se pehle ye check karo:

- Kya main starter ka padha hua `name` use karta hoon, aur use dobara nahi padhta?
- Kya main umar me 1 jodta hoon?
- Kya ` will be ` ke andar aur `next` se pehle spaces hain?
- Kya sentence full stop par khatam hota hai?
- Java aur JavaScript me, kya `age + 1` brackets ke andar hai?

[[code-tabs]]

C me, `printf("%s will be %d next year.\n", name, age + 1)` poora sentence ek call me chhaap deta hai.

## Jaancho aur seekho

Chalo code ko sample `Ammini Joseph` aur `58` par dry-run karte hain.

[[visual:calendar-line-dry-run]]

| Step | name | age | next_age |
|---|---|---|---|
| name | Ammini Joseph | – | – |
| age | Ammini Joseph | 58 | – |
| next | Ammini Joseph | 58 | 59 |

Phir program `Ammini Joseph will be 59 next year.` chhaapta hai. Ek-shabd read ke saath, pehli row sirf `Ammini` dikhati, aur gadbad wahin se shuru ho jaati.

**Time complexity (samay) kya hai?** O(n), jahan n naam ki lambai hai: naam padhna aur chhapna har character ko ek baar chhoota hai. Baaki sab O(1) hai. Brute force bhi O(n) hai.

**Space complexity kya hai?** Naam ke liye O(n), plus 2 `int` boxes.

**Dilchasp observations.**

- Number padhna aur line padhna alag kaam hain. Number read spaces skip karta hai aur agle space par rukta hai. Line read spaces rakhta hai aur newline par rukta hai.
- Yahan naam pehle aata hai, isliye line read ke liye atakne ko kuch bacha nahi hota. Jab pehle number aaye aur uske baad line, to line read number wali line ka khaali bacha hissa pakad sakta hai. Wo reading input wale chapter ka problem `number-then-line` hai.
- Number ko text banana apne aap hota hai jab aap use chhaapte ho, ya string se jodte ho.

**Aam galtiyan.**

- Naam ko shabd-shabd padhna.
- `fgets` ka newline rakh dena.
- ` will be ` ke aas paas ya `next` se pehle spaces bhoolna.
- Full stop bhoolna, ya `Next Year` likhna.
- `age + 1` ki jagah `age` chhapna.

> **Note:** Text line wale har problem ke liye, ek 1 shabd wala input aur ek kai shabdon wala input test karo. Kai shabdon wala shabd-read pakadta hai, aur 1 shabd wala phir bhi rakha hua newline pakad leta hai.

**Related problems.** `tea-stall-day-total` simple arithmetic se 2 values banata hai aur unhe ek line me chhaapta hai. `metro-card-recharge` phir se "jo tha usme jodo" hai, par aise numbers ke saath jo `int` ke liye bahut bade hain.

**Interview follow-up.** Agar form umar ki jagah janam ka saal de? Tab agle saal ki umar `next_year - birth_year` hai, jahan `next_year` 2027 jaisa ek fixed number hai. Reading waisi hi rehti hai, sirf arithmetic wali line badalti hai. Input, process aur output ko alag steps rakhne ka yahi fayda hai.

**Naam ko poori line ki tarah padho, umar me 1 jodo, aur fixed shabdon ko unke sahi spaces aur full stop ke saath copy karo.**
