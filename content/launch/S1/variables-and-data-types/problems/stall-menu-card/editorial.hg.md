## Samasya

**Ganga Nashta Corner har dish ke liye ek chhota card chhapta hai. Naam, price aur type letter (veg ke liye `V`, non-veg ke liye `N`) pehle se ek string, ek `int` aur ek `char` me padhe hue hain. Unhe ek line me `<item> | Rs <price> | <type>` ki shakal me chhapo.**

```text
Input:   Samosa 15 V
Output:  Samosa | Rs 15 | V
```

3 values, 3 alag types, output ki ek line jisme beech me fixed text hai.

## Samasya samjho

Ye sawaal 3 tarah ke box ek saath rakhta hai: text ke liye string, whole number ke liye `int` aur ek character ke liye `char`. Har box us value ke hisaab se chuna gaya hai jo wo rakhta hai. Humara kaam hai unki values ko sahi fixed text ke saath chhapna.

> **Note:** `char` bilkul ek character rakhta hai, jaise `V`. String characters ki ek line rakhti hai, jaise `Samosa`. C++ aur Java me char single quotes me likhte ho, `'V'`, aur string double quotes me, `"V"`.

**Input.** Ek line me 3 values: naam, price aur type letter. Starter ne inhe `item`, `price` aur `kind` me padh liya hai.

- Naam kitna lamba ho sakta hai? **1 se 15 letters**, bina space.
- Price ki range kya hai? **1 se 1000 rupees.** Whole number hai, to `int` kaafi hai: 1000, 2147483647 se bahut neeche hai.
- Letter kya ho sakta hai? **Sirf capital `V` ya capital `N`.**
- Kya naam ka case rakhna hai, jaise `chai` ya `MASALADOSA`? **Haan.**

**Output.** Ek line, 5 tukdon se bani. Sample card `Samosa | Rs 15 | V` dekho aur use todo:

1. Naam: `Samosa`.
2. Fixed text: ` | Rs `. Yaani ek space, ek bar, ek space, `Rs`, aur ek space.
3. Price: `15`.
4. Fixed text: ` | `. Ek space, ek bar, ek space.
5. Letter: `V`.

**Process.** Asal me kuch nahi. Hum bas 5 tukde order me jodte hain.

```text
READ item, price, kind          (already done by the starter)
PRINT item + " | Rs " + price + " | " + kind
```

## Hal tak pahuncho

Chalo plan ko kuch inputs par haath se jaanchte hain.

**Udaharan 1:** `Samosa 15 V` → `Samosa | Rs 15 | V`

Kyun ye example? Ye sample hai. Isme 5 tukde aur exact spacing dikhti hai.

**Udaharan 2:** `Biryani 180 N` → `Biryani | Rs 180 | N`

Kyun ye example? Letter `N` hai aur price me 3 digits hain. Values badalne par fixed text nahi badalta.

**Udaharan 3:** `Rs 20 N` → `Rs | Rs 20 | N`

Kyun ye example? Dish ka naam hi shabd `Rs` hai. Ajeeb lagta hai, par niyam same hai: pehle naam, phir fixed text. Jo program output me `Rs` dhoondhe wo uljhega; jo program bas tukde chhapta hai wo nahi.

**Udaharan 4:** `chai 7 V` → `chai | Rs 7 | V`

Kyun ye example? Naam chhote letters me hai, aur price me ek digit hai. Naam waisa hi chhapo jaisa type hua, `Chai` nahi.

**Observations.**

- Card se card sirf 3 tukde badalte hain: naam, price, letter. Fixed text ke 2 tukde har card par same hain.
- Har `|` ke dono taraf bilkul ek space hai.
- Price seedha number ki tarah chhapta hai. Na `.00`, na comma, kyunki wo `int` hai.

### Brute force

Dhyaan wala tareeka hai pehle 3 hisson ki list banana: naam, phir price ke saath juda `Rs `, phir letter. Phir hisson ko ek-ek karke beech me ` | ` lagakar jodo.

```text
parts ← [item, "Rs " + price, kind]
line ← parts[0]
line ← line + " | " + parts[1]
line ← line + " | " + parts[2]
PRINT line
```

Ye sahi hai, aur ek kaam ki baat dikhata hai: card asal me 3 fields hain jinke beech same separator ` | ` hai. Par jo kaam ek line kar sakti hai, uske liye ye 5 line leta hai, aur har extra kadam galti ki ek aur jagah hai.

### Optimal

Saare 5 tukde ek expression me jodo aur chhapo.

```text
card ← item + " | Rs " + price + " | " + kind
PRINT card
```

Python me `price` number hai, isliye jodne se pehle use `str(price)` se text banao. C++ me `to_string(price)` yahi karta hai, ya har tukda `<<` se `cout` me bhej sakte ho. Java me, jab line string se shuru ho chuki ho, to `+` khud `int` aur `char` ko text bana deta hai. C me `%s`, `%d` aur `%c` wala ek `printf` sab kar deta hai.

**Ek galat raasta.** Beginner likhta hai `cout << item << "|Rs " << price << "|" << kind;`. Screen par `Samosa|Rs 15|V` lagbhag same dikhta hai. Par judge har character milaata hai, aur `|` ke aas-paas ke spaces gayab hain. Verdict Wrong Answer hai. **Seekh: fixed text ke spaces bhi characters hain, bilkul letters ki tarah.**

**Ek aur galat raasta (sirf C).** C starter letter ko `" %c"` se padhta hai, `%c` se pehle space ke saath. Agar tum `"%d%c"` likh doge, to `%c` turant agla character le lega, jo price ke baad wala space hai. To `kind` me space aa jaata hai, aur card `| ` par khatam hota hai, bina letter. `%c` se pehle ka space `scanf` ko batata hai ki pehle spaces chhod do.

> **Note:** Java me dhyaan rakho jab line `char` aur `int` se shuru ho. `kind + price` arithmetic hai: Java letter ka character code aur price jodta hai, aur ek number chhapta hai. String se shuru karo, jaise `item + " | Rs " + ...`, aur uske baad har `+` text jodta hai.

## Code likho

Submit se pehle ye check karo:

- Kya dono bar ke dono taraf bilkul ek space hai?
- Kya `Rs` aur price ke beech space hai, aur kya `Rs` me chhota `s` hai?
- Kya maine letter `kind` se chhapa, fixed `V` nahi?
- C me, kya format string me `%s`, `%d` aur `%c` isi order me hain?

[[code-tabs]]

> **Note:** Jab format me bahut se chhote tukde hon, sample output kaagaz par likho aur har space ke neeche line kheencho. Phir apna code tukde-tukde milao. Isme 20 second lagte hain aur ek Wrong Answer bachta hai.

## Jaancho aur seekho

Chalo sample `Samosa 15 V` par code ka dry run karte hain.

[[visual:menu-card-dry-run]]

| Kadam | item | price | kind | card |
|---|---|---|---|---|
| read | `Samosa` | 15 | `V` | – |
| card | `Samosa` | 15 | `V` | 5 tukde jude |
| print | `Samosa` | 15 | `V` | 1 line me chhapa |

Card hi akeli nayi value hai. 3 input box kabhi nahi badalte.

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 15). Price me zyada se zyada 4 digits hain aur letter 1 character hai, to line me lagbhag 30 characters tak hote hain. Use banane aur chhapne me har character ka ek kadam lagta hai.

**Space complexity kya hai?** Jude hue card ke liye O(L). `cout` ya `printf` se tum tukde bina jode chhaap sakte ho.

**Dilchasp observations.**

- 3 types ek line me milte hain, par output saada text hai. Chhapna har value ko characters me badal deta hai.
- Har box ka type uski range se aata hai: 1000 tak `int` me samaata hai, ek letter `char` me, ek shabd ko string chahiye.
- ` | ` jaise fixed separators asli reports me aam hain, isliye unhe abhi bilkul sahi karna faayde ka hai.

**Aam galtiyan.**

- `|` ke aas-paas space nahi.
- Bina space `Rs15`, ya dot ke saath `Rs.`.
- C me bina pehle space ke `%c`, jo space padh leta hai.
- Variable `kind` ki jagah sample ka `V` chhapna.

**Related sawaal.** `char-grade-card` par wapas nazar daalo, jahan ek `char` grade bhi fixed format me chhapta hai, phir `train-coach-reverse` try karo, jahan 4 numbers swaps se jagah badalte hain.

**Interview follow-up.** Agar card ko letter ki jagah `Veg` ya `Non-veg` dikhana ho to? Tab program ko `kind` ke hisaab se 2 texts me se chunna padega. Uske liye `if` chahiye, jo agle module me milega.

**Card variables hai jinke beech fixed text hai: fixed text spaces samet copy karo, aur variables order me chhapo.**
