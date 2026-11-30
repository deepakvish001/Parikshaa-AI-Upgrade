## Samasya

**Leela ki bakery har birthday cake ke dibbe par ek chhota kaagaz ka banner lagati hai. Ek naam aur ek umar ke liye program ko 2 line chhapni hain: `Happy Birthday, <name>!` aur `You are <age> today.`**

```text
Input:  Gauri 9
Output: Happy Birthday, Gauri!
        You are 9 today.
```

Naam line 1 me jaata hai aur umar line 2 me. Baaki sab fixed text hai.

## Samasya samjho

Statement ek baar matlab ke liye padho aur ek baar nishaanon ke liye. Is sawaal me 3 punctuation marks hain, aur har ek apni jagah par hona chahiye.

> **Note:** Punctuation marks bhi characters hain, bilkul letters ki tarah. Comma, exclamation mark aur full stop, har ek judge par ek character gina jaata hai.

**Input.** Ek line me do values, jo starter pehle hi padh chuka hai:

- `name`: English letters ka ek shabd, 1 se 20 letters lamba.
- `age`: 1 se 120 tak ka ek poora number.

Input ke baare me puchne wale sawaal:

- Kya umar me 3 digits ho sakte hain? **Haan.** Pardaadi 100 ki ho sakti hain, aur limit 120 hai.
- Kya naam poora capital me ho sakta hai, jaise `TANVI`? **Haan.** Hum use waisa hi chhaapte hain jaisa type hua.
- Kya output me kahin shabd `years` hai? **Nahi.** Banner kehta hai `You are 9 today.` aur bas.

**Output.** Bilkul 2 line, isi order me:

1. `Happy Birthday, `, phir naam, phir `!`. Dono shabd capital letter se shuru hote hain. Comma `Birthday` ke turant baad aata hai, phir ek space.
2. `You are `, phir umar, phir ` today.`. Umar se pehle ek space aur baad me ek space hai, aur bilkul end me full stop.

**Process.** Kuch nahi. Hum 2 values ko 2 fixed sentences ke andar rakhte hain. Is chapter ke pichhle sawaalon ki tarah, kaam fixed text ko bilkul copy karna hai.

Solution ki shakal:

```text
READ name, age      (already done by the starter)
PRINT "Happy Birthday, " + name + "!"
PRINT "You are " + age + " today."
```

## Hal tak pahuncho

Chalo kuch banners haath se banate hain.

**Udaharan 1:** `Gauri 9` → `Happy Birthday, Gauri!` aur `You are 9 today.`

Kyun ye example? Ye sample hai. Ye dono line aur har nishaan dikhata hai.

**Udaharan 2:** `Baldev 75` → `Happy Birthday, Baldev!` aur `You are 75 today.`

Kyun ye example? Umar me 2 digits hain. Umar ke dono taraf space bilkul ek-ek hi rehta hai.

**Udaharan 3:** `Dadi 120` → `Happy Birthday, Dadi!` aur `You are 120 today.`

Kyun ye example? Ye sabse badi umar hai, 3 digits wali. Code me kuch bhi is par nahi tikta ki umar me kitne digits hain, aur ye test ise saabit karta hai.

**Udaharan 4:** `Happy 5` → `Happy Birthday, Happy!` aur `You are 5 today.`

Kyun ye example? Naam ek fixed shabd jaisa hi hai. Program ko confuse nahi hona chahiye: fixed text aur variable alag cheezein hain.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Line 1 me variable beech me hai, dono taraf fixed text. Line 2 ki shakal bhi wahi hai.
- Lines ka order maayne rakhta hai. Pehle wish aati hai, phir umar.
- Output umar ko kabhi nahi badalta. Jo number mila, wahi chhaapte hain.

> **Note:** "Statement do baar padho" sirf ek naara nahi hai. Pehli baar padhne se pata chalta hai kya chhapna hai. Doosri baar, dheere padhne se comma, `!` aur full stop milte hain.

### Brute force

Ek bahut seedha tareeka hai poore banner ko ek lambe text ki tarah, ek-ek character banana, aur line breaks haath se jodna. Hum 8 tukdon par order me chalte hain: `Happy Birthday, `, naam, `!`, ek line break, `You are `, umar, ` today.`, aur aakhri line break.

```text
out ← empty
FOR each piece in [ "Happy Birthday, ", name, "!", NEWLINE,
                    "You are ", age, " today.", NEWLINE ]:
    FOR each character c in piece: add c to out
PRINT out (as it is, with no extra line end)
```

Ye chalta hai, aur ek baat bilkul saaf kar deta hai: **output bas characters ki ek row hai, aur line break bhi unme se ek hai.**

### Optimal

Har line apne print statement se chhaapo. Python ka `print` aur Java ka `System.out.println` line aapke liye khatam karte hain. C++ me har line ke end me `"\n"` jodo. C me 2 `printf` calls use karo, har ek `\n` par khatam.

```text
PRINT "Happy Birthday, " + name + "!"
PRINT "You are " + age + " today."
```

**Ek galat raasta.** Beginner sochta hai "umar wali line chhoti hai, pehle wahi chhaap doon". Output `You are 9 today.` aur phir `Happy Birthday, Gauri!` ban jaata hai. Har line apne aap me sahi hai, par order galat hai, isliye judge Wrong Answer kehta hai. **Seekh: lines ka order bhi jawab ka hissa hai.**

**Ek aur galat raasta.** Koi sentence waise likhta hai jaise log bolte hain: `You are 9 years today.` Sunne me natural lagta hai. Par statement ke banner me shabd `years` nahi hai, isliye line match nahi hoti.

**Aur ek.** Line 2 ke end ka full stop bhoolna aasaan hai, kyunki line uske bina bhi "poori dikhti" hai. `You are 9 today` ek character chhoti hai aur Wrong Answer paati hai.

## Code likho

Submit se pehle check karo:

- Line 1: capital `H` aur capital `B`, `Birthday` ke baad comma, ek space, naam, `!`.
- Line 2: `You are`, ek space, umar, ek space, `today`, aur full stop.
- Kya maine variables `name` aur `age` use kiye, `Gauri` aur 9 nahi?
- Kya lines sahi order me hain?
- Kya maine `years` jaisa koi extra shabd nahi joda?

[[code-tabs]]

## Jaancho aur seekho

Chalo sample `Gauri 9` par code ka dry run karte hain.

[[visual:banner-dry-run]]

| Kadam | name | age | ab tak chhapa |
|---|---|---|---|
| read | `Gauri` | 9 | – |
| wish | `Gauri` | 9 | `Happy Birthday, Gauri!` |
| age | `Gauri` | 9 | 2 line, aakhri `You are 9 today.` |

**Time complexity (samay) kya hai?** O(L), jahan L banner ki lambai hai. Sabse lambe banner me 20 letters ka naam aur 3 digits ki umar hai, yaani 60 characters se kam.

**Space complexity kya hai?** Seedha print karne par O(1) extra. Brute force pehle poora banner ek list me rakhta hai, jo O(L) hai.

**Dilchasp observations.**

- Number sentence ke beech me baith sakta hai. Print statement use digits me badal deta hai, aur dono taraf ka fixed text waisa hi rehta hai.
- Galat jawab me har shabd sahi ho sakta hai. Order, ek comma ya ek full stop hi use galat banane ke liye kaafi hai.
- Number ke aas-paas ke space aasaani se kho jaate hain. Python me bina space ke `"You are" + str(age)` se `You are9` milta hai.

**Aam galtiyan.**

- Lines galat order me.
- `today` ke baad full stop chhoot gaya.
- `years` ya `old` jaise extra shabd.
- Chhote `b` ke saath `Happy birthday`.
- Umar se pehle ya baad space nahi.

**Related sawaal.** `chai-order-slip` try karo (labels ke saath 3 line), phir `exam-hall-ticket` (2 numbers ke saath 3 labelled line).

**Interview follow-up.** Agar banner par `Next year you will be 10.` bhi likhna ho to? Tab `age + 1` chahiye, jo arithmetic hai, aur wo jaldi aayega. Abhi bas dekho ki output ka plan wahi rehta hai: fixed text, value, fixed text.

> **Note:** Koi bhi output sawaal submit karne se pehle apna output expected output ke saath zor se padho. Aapka kaan chhoota "full stop" ya extra "years" aankh se jaldi pakadta hai.

**Har nishaan aur har line output ka hissa hai: fixed text bilkul copy karo, aur lines order me chhaapo.**
