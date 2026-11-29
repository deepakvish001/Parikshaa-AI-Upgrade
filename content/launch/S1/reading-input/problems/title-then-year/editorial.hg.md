## Samasya

**Ek cinema har purane poster ke neeche ek card lagata hai. Input ki line 1 film ka title hai, jisme spaces ho sakte hain. Line 2 year hai. Dono khud padho aur `<title> (<year>)` chhapo.**

```text
Input:  Barish Ki Ek Raat
        1987
Output: Barish Ki Ek Raat (1987)
```

Print aasaan hai. Sabak reads me hai: ek value poori line hai, doosri number hai, aur line pehle aati hai.

## Samasya samjho

Is baar starter me koi read nahi. To wahin se shuru karo jahan har reading wala sawaal shuru hota hai: **Input** section ko table me badlo.

| Value | Type (constraints se) | C++ | Java |
|---|---|---|---|
| title | ek line, spaces ho sakte hain, 60 characters tak | `getline(cin, title);` | `in.nextLine()` |
| year | chhota poora number, 1950 se 2026 | `cin >> year;` | `in.nextInt()` |

Ab lesson wale teen check.

1. **Wahi kram.** Title line 1 hai, year line 2. Isliye title ka read pehle aata hai.
2. **Sahi type.** Year zyada se zyada 2026 hai, isliye `int` kaafi hai. Yahan kuch bhi bada nahi.
3. **Shabd ya line?** Title `Barish Ki Ek Raat` ho sakta hai, 3 spaces ke saath. Isliye ye **line** hai, kabhi shabd nahi.

**Output.** Ek line: title bilkul jaisa padha, ek space, `(`, year, `)`.

> **Note:** Value ka size hi akela sawaal nahi. Chhoti value me bhi agar spaces hain to use line read chahiye. Table ki har text value ke liye poocho: "kya isme space ho sakta hai?"

## Hal tak pahuncho

Chalo kuch inputs haath se chalate hain aur dekhte hain padhne wali ungli kahan jaati hai.

**Udaharan 1:** `Barish Ki Ek Raat` / `1987` → `Barish Ki Ek Raat (1987)`

Kyun ye example? Ye pehla sample hai. Title me 4 shabd hain, isliye shabd wala read sirf `Barish` rakhta. Line read newline tak sab kuch leta hai aur phir us newline ke aage nikal jaata hai. Ab ungli `1987` ke `1` par hai, aur `cin >> year` use turant padh leta hai.

**Udaharan 2:** `Kanpur Express 2` / `2019` → `Kanpur Express 2 (2019)`

Kyun ye example? Title ek digit par khatam hota hai. `2` title ka hissa hai kyunki wo line 1 par hai. Line read ko farak nahi padta ki characters kya hain; wo sirf newline par rukta hai. Year agli line wala number hai.

**Udaharan 3:** `1971` / `1972` → `1971 (1972)`

Kyun ye example? Yahan poora title hi ek number hai. Phir bhi ye line 1 hai, isliye ise line ki tarah, text ki tarah padhte hain. Format me jagah dekh kar padhna, text kaisa dikhta hai ye dekh kar nahi, yahi aadat humein chahiye.

**Udaharan 4:** `Toofan` / `1984` → `Toofan (1984)`

Kyun ye example? 1 shabd ka title. Jo program title ko shabd ki tarah padhta hai wo ye test pass kar leta hai. Isi liye tests me bahut shabdon wale lambe title bhi hain: ek aasaan test pass hona bahut kam saabit karta hai.

**Observations.**

- Line read ke baad ungli agli line ki shuruaat par hoti hai. Isliye uske turant baad number read bina kisi extra kadam ke chalta hai.
- Number read number ke aage ke spaces aur newlines chhod deta hai, isliye `1987` se pehle koi khaali jagah ho tab bhi `cin >> year` chalega.
- Kram **line, phir number** surakshit kram hai. Ulta kram, **number, phir line**, wahi hai jisme jaal hai.

### Brute force

Sabse seedha tareeka wahi karta hai jo padhne wali ungli karti hai, haath se. Ye input ko ek-ek character karke dekhta hai.

```text
text ← the whole input
title ← ""
WHILE the next character is not a newline: add it to title, move on
step over the newline
digits ← the digits that follow
PRINT title, " (", digits, ")"
```

Ye chalta hai, aur bilkul dikhata hai ki line read andar kya karta hai. Par ye lamba hai, aur newline wala kadam galat karna aasaan hai. Bhasha me pehle se ek line read hai jo ye sab hamare liye karta hai.

### Optimal

Input ke kram me ek line read aur ek number read use karo:

```text
title ← READ LINE          (line 1, spaces and all)
year  ← READ NUMBER        (line 2)
PRINT title + " (" + year + ")"
```

**Ek galat raasta.** Bahut se learners `cin >> title >> year;` likhte hain kyunki ye saaf dikhta hai. `Barish Ki Ek Raat` ke liye `cin >> title` pehle space par ruk kar `Barish` deta hai. Phir `cin >> year` ko `Ki` milta hai. Ye number nahi, isliye read fail hota hai aur `year` 0 reh jaata hai. Program `Barish (0)` chhaapta hai. **Seekh: shabd read space par rukta hai, aur uske baad ka har read kadam se bahar ho jaata hai.**

**Ek aur galat raasta.** Java me learner year pehle padh sakta hai: `int year = in.nextInt();`. Par line 1 title hai. `nextInt()` ko shabd `Barish` milta hai, `Integer.parseInt` exception throw karta hai, aur program crash hota hai. Ilaaj table wala kram hai.

**Ulte kram se milao.** Maan lo year pehle aata aur title baad me. `cin >> year` `1987` padhta hai aur newline se theek **pehle** ruk jaata hai. Uske turant baad saada `getline` line 1 ka khaali bacha hissa padhta hai. Yahi agle sawaal `number-then-line` ka jaal hai, aur wahan ilaaj `getline(cin >> ws, title)` hai. Yahan line pehle padhi jaati hai, isliye koi newline peeche nahi chhootta.

> **Note:** C me `fgets(title, sizeof title, stdin)` ek line padhta hai **aur uske ant ka newline rakh leta hai**. Use `title[strcspn(title, "\r\n")] = '\0';` se hatao, warna card 2 line me chhapega. Array kam se kam 60 + 2 bytes ka banao: 60 characters, newline aur aakhri `'\0'`.

## Code likho

Submit se pehle ye check karo:

- Kya title **line** ki tarah padha gaya (`getline`, `in.nextLine()`, `fgets`, Python aur JavaScript me ek line)?
- Kya title year se **pehle** padha gaya?
- C me, kya maine `fgets` ka rakha hua newline hataya, aur kya array kaafi bada hai?
- Python aur JavaScript me, kya maine line 2 ko number banaya, ya kam se kam bilkul wahi text rakha?
- Kya `(` se pehle bilkul ek space hai, aur brackets ke andar koi space nahi?

[[code-tabs]]

> **Note:** Python me `sys.stdin.readline()` bhi `fgets` ki tarah newline rakh leta hai. Isi liye code `.rstrip("\r\n")` use karta hai. JavaScript me poore input ko `"\n"` par split karne se lines milti hain jinke andar newline nahi hota.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:poster-card-dry-run]]

| Kadam | title | year | ungli kahan hai |
|---|---|---|---|
| read title | `Barish Ki Ek Raat` | – | line 2 ke `1` par |
| read year | `Barish Ki Ek Raat` | 1987 | `1987` ke baad |
| print | `Barish Ki Ek Raat` | 1987 | – |

Ab yahi table dimaag me `cin >> title` ke liye chalao. Pehli row ke baad title sirf `Barish` hai aur ungli `Ki` se pehle wale space par hai. Phir year wali row fail hoti hai. Pehli row ka ek galat read baad ki har row bigaad deta hai.

**Time complexity (samay) kya hai?** O(L), jahan L title ki lambai hai (zyada se zyada 60). Har character ko ek baar padhne aur chhapne me L kadam lagte hain.

**Space complexity kya hai?** Title ke text ke liye O(L).

**Dilchasp observations.**

- Line read apna newline kha leta hai; number read nahi. Bas yahi ek farak tay karta hai ki jaal kahan hai.
- Poora digits wala title, jaise `1971`, phir bhi text hai, kyunki format kehta hai line 1 title hai.
- Wahi code title padhta hai chahe usme 1 shabd ho ya 12.

**Aam galtiyan.**

- Title ko `cin >> title` ya `in.next()` se padhna.
- "Number hi asli cheez hai" soch kar year pehle padhna.
- Bhool jaana ki `fgets` aur `readline` newline rakh lete hain.
- `(1987)` ko bina space ke chhapna, ya andar spaces ke saath `( 1987 )`.

**Related sawaal.** Aage `number-then-line` try karo, jahan number pehle aata hai aur jaal dikhta hai. Phir `number-line-number` try karo, jisme line 1 aur line 2 ke beech jaal hai.

**Interview follow-up.** Agar title wali line ke ant me extra spaces ho sakte jo rakhne zaroori hain, to kya? Tab line ko trim nahi karna, sirf newline hatana hai. Har read ke liye khud se poocho: ye bilkul kaunse characters rakhta hai aur kaunse phenk deta hai.

> **Note:** Koi bhi read likhne se pehle sample input ki har value par ungli rakho aur uska type bol kar kaho: "line, number". Phir reads usi kram me likho.

**Input ke kram me padho: pehle line read ungli ko agli line par chhod deta hai, isliye uske baad wale number ko kuch extra nahi chahiye.**
