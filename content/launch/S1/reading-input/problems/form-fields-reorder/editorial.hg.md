## Samasya

**Ek gas agency ka tablet form ko 3 line me save karta hai: city, PIN, poora naam. Ye 3 values khud padho aur ek slip line chhapo: `<name>, <city> - <pin>`.**

```text
Input:
Mirzapur
231001
Rekha Devi Yadav
Output:
Rekha Devi Yadav, Mirzapur - 231001
```

Is chapter me ye pehli tarah ka sawaal hai jahan starter khaali hai. Aapke liye kuch nahi padha gaya. Isliye asli kaam reads hain, aur unme se ek me ek trap chhupa hai.

## Samasya samjho

**Input** section dheere padho, ek-ek line karke, aur har value ke baare me teen sawaal poochho: ye kya hai, iska type kya hai, aur kya isme space ho sakta hai?

| Value | Kahan | Type | Space? |
|---|---|---|---|
| city | line 1 | ek word | nahi |
| pin | line 2 | `int` (zyada se zyada 999999) | nahi |
| name | line 3 | poori line | haan |

- City me 1 se 15 letters hain, isliye word read kaafi hai.
- PIN 100000 se 999999 tak hai. Ye 2147483647 se bahut neeche hai, isliye `int` theek hai.
- Naam me 1 se 40 characters hain aur isme space ho sakte hain. Word read pehle space par ruk jaata. Isliye naam ko **line** read chahiye.

**Output.** Ek line, naye kram me: pehle naam, phir comma aur space, phir city, phir space, hyphen, space, phir PIN.

> **Note:** **Reads** ka kram input se aata hai: city, PIN, naam. **Print** ka kram output se aata hai: naam, city, PIN. Dono ko mat milao. Input ke kram me padho, output ke kram me chhapo.

## Hal tak pahuncho

Chalo kuch forms haath se try karte hain.

**Udaharan 1:** `Mirzapur`, `231001`, `Rekha Devi Yadav` → `Rekha Devi Yadav, Mirzapur - 231001`

Kyun ye example? Ye pehla sample hai. Naam me 3 words hain, isliye jo program naam ko word ki tarah padhta hai wo sirf `Rekha` chhaapta hai aur turant fail hota hai.

**Udaharan 2:** `Imphal`, `795001`, `Thoiba` → `Thoiba, Imphal - 795001`

Kyun ye example? Naam ek hi word hai. Yahan word read bhi sahi jawab deta hai. Ye dikhata hai ki ek word wale naam ka test kabhi saabit nahi kar sakta ki aapka naam read sahi hai.

**Udaharan 3:** `bhopal`, `462001`, `sunita bai` → `sunita bai, bhopal - 462001`

Kyun ye example? Letters small hain. Hum unhe bilkul waise hi chhaapte hain. Sawaal kahin nahi kehta ki capital ya small letters badlo.

**Udaharan 4:** `Ooty`, `100000`, `Z` → `Z, Ooty - 100000`

Kyun ye example? Isme sabse chhota PIN hai aur naam sirf 1 letter ka hai. Chhote inputs check karte hain ki line par aur kuch kam hone par bhi separators `, ` aur ` - ` sahi rahein.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Pehli do values akele tokens hain. Unke liye koi bhi number ya word read chalta hai.
- Sirf teesri value ko line read chahiye, aur wo theek **ek number ke baad** aati hai. Is chapter ka empty-line trap bilkul yahin rehta hai.

### Brute force

Sabse seedha tareeka koi word ya number read use hi nahi karta. Ye poore input ko ek lamba text maan kar newline characters par haath se kaat-ta hai.

```text
text ← the whole input
first ← position of the 1st newline
second ← position of the 2nd newline
city ← text before first
pin ← text between first and second
name ← text after second, up to the next newline
PRINT name, ", ", city, " - ", pin
```

Ye chalta hai, par position me ek ki galti karna aasaan hai, aur input me ek extra space aate hi ye toot jaata. Ye PIN ko kabhi number bhi nahi banata. Yahan theek hai, par tab nahi jab baad me usse hisaab karna ho.

### Optimal

Har value ke liye sahi read use karo, input ke kram me:

```text
city ← read a word
pin  ← read an int
name ← read a whole line (skip the newline left after pin first)
PRINT name + ", " + city + " - " + pin
```

**Ek galat raasta.** C++ me bahut se learners `cin >> city >> pin;` likhte hain aur phir `getline(cin, name);`. `cin >> pin` read line 2 ke end wali newline se **pehle** ruk jaata hai. To `getline` line 2 ka bacha hissa padhta hai, jo khaali hai. `name` khaali string ban jaata hai, aur program `, Mirzapur - 231001` chhaapta hai. Asli naam ab bhi bina padhe intezaar kar raha hai. **Seekh: number ke baad seedha line read khaali line deta hai.** Ilaaj hai `getline(cin >> ws, name);`. `ws` pehle newline (aur koi bhi space) skip karta hai.

**Ek aur galat raasta.** Java me learner naam ke liye `in.next()` likhta hai. Ye sirf `Rekha` deta hai. Output `Rekha, Mirzapur - 231001` sach jaisa dikhta hai, isliye bug dikhna mushkil hai. Naam ko `in.nextLine()` chahiye. Humara `In` box number ke baad khud agli line par chala jaata hai, isliye Java me empty-line trap nahi hai.

> **Note:** C me bhi C++ wala trap hai. `scanf("%d", &pin)` ke baad newline abhi bhi intezaar karti hai, aur `fgets` sirf use padhta hai. `%d` ke baad ek space lagao (`"%31s %d "`) taaki `scanf` newline kha le. Phir yaad rakho ki `fgets` naam ke end me newline rakhta hai: use `name[strcspn(name, "\n")] = '\0';` se hatao.

## Code likho

Submit se pehle ye list dekho:

- Kya maine city, PIN aur naam isi kram me padhe?
- Kya maine naam ko **line** ki tarah padha, word ki tarah nahi?
- C++ me, kya maine `getline(cin >> ws, name)` likha, `getline(cin, name)` nahi?
- C me, kya maine PIN ke baad newline khaayi aur naam ke end se newline hatayi?
- Python aur JavaScript me, kya maine naam ke liye line 3 (index 2) li?
- Kya output bilkul `name, city - pin` hai, comma ke baad ek space aur hyphen ke dono taraf space ke saath?
- Kya maine `Enter city:` jaisa koi prompt nahi chhapa?

[[code-tabs]]

> **Note:** Python aur JavaScript me hum poora input padh kar use `"\n"` par todte hain. Tab line 3 `lines[2]` hai, apne saare spaces ke saath. Yahan koi trap nahi, kyunki hum number reads aur line reads ko milate hi nahi.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:slip-dry-run]]

| Kadam | city | pin | name | chhapa |
|---|---|---|---|---|
| read-city | `Mirzapur` | – | – | – |
| read-pin | `Mirzapur` | 231001 | – | – |
| read-name | `Mirzapur` | 231001 | `Rekha Devi Yadav` | – |
| print | `Mirzapur` | 231001 | `Rekha Devi Yadav` | `Rekha Devi Yadav, Mirzapur - 231001` |

Ab yahi table dimaag me galat C++ code ke liye chalao. read-name wali row khaali naam dikhati hai, aur baad ki har row wahi khaali value aage le jaati hai. Row 3 par ek galat read poori slip bigaad deta hai.

**Time complexity (samay) kya hai?** O(L), jahan L input ki lambai hai (zyada se zyada lagbhag 60 characters). Har character ek baar padha aur ek baar chhapa jaata hai.

**Space complexity kya hai?** Teen strings ke liye O(L).

**Dilchasp observations.**

- Trap sirf isliye aata hai kyunki **line** read theek **number** read ke baad aata hai. Lagaatar do line reads, ya pehle line read, me koi trap nahi.
- Galat outputs bhi slip jaise hi dikhte hain. Judge unhe pakad leta hai, par aapki aankhein shayad nahi.
- Ek word wala naam word-read bug chhupa deta hai. Hamesha space wale naam se test karo.

**Aam galtiyan.**

- `cin >> pin` ke theek baad `getline(cin, name)`.
- Space wale naam ke liye `in.next()` ya `cin >> name`.
- C me `fgets` ki rakhi newline hatana bhool jaana, jisse naam ke baad line toot jaati hai.
- Values ko input ke kram me chhapna: `Mirzapur 231001 Rekha Devi Yadav`.

**Related sawaal.** Agla `number-then-line` try karo, jo yahi trap sabse saaf roop me hai. Phir `two-full-lines`, jahan dono lines me space hain aur koi number hai hi nahi.

**Interview follow-up.** Agar form me pehle naam hota, phir city aur PIN? Tab line read pehle aata hai, aur uske pehle koi bachi newline nahi hoti. Trap gayab ho jaata hai. Har line read se pehle khud se poochho: kya theek pehle koi number ya word read aaya tha?

> **Note:** Koi bhi read likhne se pehle input ki ek chhoti table banao: value, line, type, space hai ya nahi. Isme ek minute lagta hai aur ye zyada tar reading bugs rok deta hai.

**Input ke kram me padho, output ke kram me chhapo, aur number ke baad line padhne se pehle newline skip karo.**
