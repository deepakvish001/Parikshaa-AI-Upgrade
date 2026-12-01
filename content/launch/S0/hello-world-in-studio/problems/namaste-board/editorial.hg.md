## Samasya

**Saraswati Vidyalaya ka gate board har visitor ka swagat karta hai. Guard visitor ka pehla naam type karta hai, aur board ko ek line me `Namaste, <name>!` dikhana hai.**

```text
Input:  Asha
Output: Namaste, Asha!
```

Naam `Asha` fixed shabd `Namaste, ` aur nishaan `!` ke beech jaata hai.

## Samasya samjho

Seedhe code par mat koodo. Statement dheere padho aur har program ke teen hisse dhoondho: input, process, output.

> **Note:** Interview me, aur judge par, exact output format sawaal ka hissa hai. Code likhne se pehle output ko zor se, character-by-character bolo.

**Input.** Ek line me ek shabd: naam. Starter ne ise pehle hi `name` naam ke variable me padh liya hai.

- Kya naam khaali ho sakta hai? **Nahi.** Isme 1 se 20 letters hain.
- Kya isme space ya digit ho sakte hain? **Nahi.** Sirf English letters, `a` se `z` aur `A` se `Z`.
- Kya ye kisi bhi case me ho sakta hai, jaise `MOHAN` ya `dEePa`? **Haan.** Hum ise bilkul waisa hi chhaapte hain jaisa type hua.

**Output.** Ek line. Ise tukde-tukde dekho:

1. Shabd `Namaste`, capital `N` ke saath.
2. Uske turant baad comma `,`, comma se pehle koi space nahi.
3. **Ek** space.
4. Naam, bina badle.
5. Exclamation mark `!`, usse pehle koi space nahi.

**Process.** Lagbhag kuch nahi: hum bas tukde jodte hain. Is pehle sawaal ka matlab yahi hai. Poori skill output ko bilkul sahi banana hai.

Details jaanne se pehle solution ki shakal ye hai:

```text
READ name            (already done by the starter)
PRINT "Namaste, " + name + "!"
```

Humare paas input, output aur ek kachcha plan hai. Chalo plan ko examples par jaanchte hain.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `Asha` → `Namaste, Asha!`

Kyun ye example? Ye sample hai. Ye aam case aur exact spacing dikhata hai.

**Udaharan 2:** `A` → `Namaste, A!`

Kyun ye example? Ye sabse chhota allowed naam hai. Jo program maan le ki "kam se kam 2 letters" honge, wo yahan toot jaayega.

**Udaharan 3:** `dEePa` → `Namaste, dEePa!`

Kyun ye example? Ye case ka niyam jaanchta hai. Hume naam ko `Deepa` me "theek" nahi karna. Judge naam waisa hi chahta hai jaisa type hua.

**Udaharan 4:** `Vishwanathanarayanan` → `Namaste, Vishwanathanarayanan!`

Kyun ye example? Ye sabse lamba allowed naam hai (20 letters). C me bahut chhota char array ise kaat dega.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho, aur isme output ka har tukda hai.

**Observations.**

- Output me naam ke aas-paas hamesha wahi fixed text hota hai. Sirf beech badalta hai.
- Output ki lambai naam ki lambai plus 10 hai (`Namaste, ` me 9 characters aur `!` me 1).
- Input kuch bhi ho, fixed text nahi badalta. Isliye na koi faisla hai, na koi loop.

### Brute force

Sabse dhyaan wala tareeka hai line ko ek-ek character banana: pehle `Namaste, ` ke 9 characters, phir naam ka har letter, phir `!`. Phir use chhaapo.

```text
out ← empty
FOR each character c in "Namaste, ": add c to out
FOR each letter c in name: add c to out
add "!" to out
PRINT out
```

Ye sahi hai. Par zaroorat se zyada kaam hai, aur har extra line galti ki ek aur jagah hai. Isse ek kaam ki baat dikhti hai: **output bas teen tukde ek line me hai.**

### Optimal

Output teen tukde ek line me hai, to unhe line me chhaap do. C++ me har tukde ko `<<` se `cout` me bhejo, ya `+` se ek string me jodo. Java me unhe `System.out.println` ke andar `+` se jodo.

```text
line ← "Namaste, " + name + "!"
PRINT line
```

**Ek galat raasta.** Aam pehli koshish hai `Namaste` aur `name` ko alag cheezon ki tarah beech me space ke saath chhapna, jaise `cout << "Namaste" << " " << name`. Screen par theek lagta hai, par ye bina comma ke `Namaste Asha!` chhaapta hai. Judge Wrong Answer kehta hai. **Seekh: fixed text statement se copy karo, har comma aur space ke saath.**

**Ek aur galat raasta.** Kuch beginners sample dekh kar seedhe `Namaste, Asha!` chhaap dete hain. Ye pehla sample pass karta hai aur kisi aur naam wale har hidden test par fail. Judge bahut se inputs chalata hai, sirf wo ek nahi jo aap dekhte ho.

## Code likho

Agar examples aur pseudocode saaf hain, to code chhota hai. Submit se pehle ye check karo:

- Kya maine variable `name` use kiya, sample ka fixed shabd nahi?
- Kya `Namaste` ke baad comma hai aur comma ke baad bilkul ek space?
- Kya `!` naam ke turant baad hai, bina space?
- Kya maine kuch aur nahi chhapa, jaise `Enter your name`?
- C me, kya char array 20 letters aur end marker ke liye kaafi bada hai? (32 safe hai.)

[[code-tabs]]

> **Note:** Dekho code kitna chhota hai. Asli kaam output format dhyaan se padhna tha. Ye aadat agle chapters me bahut se Wrong Answer bachayegi.

## Jaancho aur seekho

Chalo sample `Asha` par code ka dry run karte hain.

[[visual:namaste-dry-run]]

| Kadam | name | line | chhapa |
|---|---|---|---|
| read | `Asha` | – | – |
| build | `Asha` | `Namaste, Asha!` | – |
| print | `Asha` | `Namaste, Asha!` | `Namaste, Asha!` |

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 20). L characters chhapne me L kadam lagte hain.

**Space complexity kya hai?** Judi hui line ke liye O(L). `cout << ... << ...` se aap tukde bina jode chhaap sakte ho, jisme extra jagah nahi lagti.

**Dilchasp observations.**

- Fixed text har test me same hai; sirf variable hissa badalta hai. Is course me zyaadatar output aise hi hota hai.
- Program sample par sahi dikh kar bhi galat ho sakta hai. Hidden tests doosre naam use karte hain, isliye hamesha variable use karo.
- Space aur comma bhi characters hain. Judge unhe letters ki tarah milaata hai.

**Aam galtiyan.**

- Comma chhoot gaya, ya comma se pehle space (`Namaste , Asha!`).
- Comma ke baad do space.
- Naam ka case badal diya.
- Pehle `Enter name:` jaisa prompt chhapa.

**Related sawaal.** Agla `two-line-welcome` try karo (ek ki jagah do line), phir `train-platform-board` (ek line me ek shabd aur ek number).

**Interview follow-up.** Agar board ko naam capital letters me dikhana ho to? Tab process kadam badalta hai: chhapne se pehle naam ko badalte ho. Ye S2 me seekhoge, jab strings ke saath kaam karenge.

> **Note:** Yahan har Wrong Answer ki ek line galti-diary me likho, chhoota comma bhi. Pehle mahine me output ki galtiyan sabse aam hoti hain.

**Reflection naye idea ko purane se jodta hai: input → process → output, aur output bilkul match hona chahiye.**
