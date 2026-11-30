## Samasya

**Bina Junction ka display board yatriyon ko batata hai ki train kahan rukegi. Train ka naam pehle se `train` me aur platform number `p` me padha hua hai. Board ko ek line me `<train> Express arrives on platform <p>.` dikhana hai.**

```text
Input:  Narmada 4
Output: Narmada Express arrives on platform 4.
```

Is baar line 2 values use karti hai: shuruaat me ek shabd aur ant ke paas ek number.

## Samasya samjho

`namaste-board` me ek shabd fixed text ke beech tha. `token-number-call` me ek number tha. Yahan dono tarah ki values ek line me saath aati hain, aur kram maayne rakhta hai.

> **Note:** Jab line me ek se zyada values hon, to pehle likho ki output me wo kis kram me aati hain. Input ka kram aur output ka kram hamesha same nahi hota. Yahan wo match karte hain: pehle naam, phir number.

**Input.** Ek line me ek shabd aur ek number, ek space se alag. Starter ne shabd ko pehle hi `train` me aur number ko integer `p` me padh liya hai.

- Naam kitna lamba hai? **1 se 15 letters**, sirf English, kisi bhi case me.
- Kaunse platform hain? **1 se 20.** Isliye `p` me 1 ya 2 digits hain.
- Kya input me shabd `Express` hai? **Nahi.** Sirf chhota naam, jaise `Narmada`. Board `Express` khud jodta hai.

**Output.** Ek line. Ise tukde-tukde dekho:

1. Naam, bilkul waisa jaisa type hua.
2. Ek space, phir `Express` capital `E` ke saath.
3. Ek space, `arrives`, ek space, `on`, ek space, `platform`, ek space.
4. Number `p`, aage koi zero nahi.
5. Number ke turant baad full stop `.`.

**Process.** Kuch nahi. Hum 4 tukde line se chhaapte hain: naam, fixed shabd, number, full stop.

Solution ki shakal ye hai:

```text
READ train, p        (already done by the starter)
PRINT train + " Express arrives on platform " + p + "."
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `Narmada 4` → `Narmada Express arrives on platform 4.`

Kyun ye example? Ye pehla sample hai. Ye dono values apni jagah par aur ant ka full stop dikhata hai.

**Udaharan 2:** `Sabari 12` → `Sabari Express arrives on platform 12.`

Kyun ye example? Platform me 2 digits hain. Jo program number ka sirf ek character rakhe, wo platform 1 chhapega, jo yatriyon ko galat jagah bhej dega.

**Udaharan 3:** `EXPRESS 7` → `EXPRESS Express arrives on platform 7.`

Kyun ye example? Naam fixed text ka hi shabd hai, capitals me. Ajeeb lagta hai, par niyam saaf hai: naam waisa hi chhapo jaisa type hua, phir fixed shabd.

**Udaharan 4:** `A 1` → `A Express arrives on platform 1.`

Kyun ye example? Ye sabse chhota input hai: 1 letter ka naam aur platform 1. Line ka har tukda phir bhi maujood hai.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- Dono values ke beech ke fixed text ke dono siron par space hai: ` Express arrives on platform `.
- Output ki lambai naam ki lambai plus `p` ke digits ki ginti plus 30 hai.
- Dono values seedhe input se aati hain. Kuch calculate nahi hota.

### Brute force

Sabse seedha tareeka starter par bharosa nahi karta. Poori input line text ki tarah padho. Space dhoondho. Usse pehle ka hissa naam hai, aur baad ka hissa platform. Phir board ki line ek-ek character karke banao aur chhapo.

```text
text ← the input line
cut text at the space into train_text and platform_text
out ← empty
FOR each letter c in train_text: add c to out
FOR each character c in " Express arrives on platform ": add c to out
FOR each digit c in platform_text: add c to out
add "." to out
PRINT out
```

Ye sahi hai. Par ye wahi kaam dohraata hai jo starter kar chuka hai, aur todne ka kadam galti ki ek aur jagah hai. Isse shakal saaf dikhti hai: **4 tukde line se.**

### Optimal

Values pehle se `train` aur `p` me hain. 4 tukde jodo aur ek print se chhapo. Python me `p` ko `str(p)` se badlo, ya f-string use karo. Java me `+` ye khud karta hai. C me `printf("%s Express arrives on platform %d.\n", train, p)` use karo. C++ me `<<` ke saath `cout`, ya `to_string(p)` use karo.

```text
line ← train + " Express arrives on platform " + p + "."
PRINT line
```

**Ek galat raasta.** C beginner dekhta hai ki zyaadatar platform ek digit ke hain, aur `p` ko `%c` se ek `char` ki tarah padhta hai. Platform 4 ke liye ye chalta hai. Platform 12 ke liye ye sirf `1` rakhta hai, aur board platform 1 bolta hai. Platform 12 doosre sample me hai, isliye ye turant fail hota hai. **Seekh: number ek character nahi hai. `p` ko `int` me rakho.**

**Ek aur galat raasta.** Beginner line yaad se likhta hai aur full stop bhool jaata hai: `Narmada Express arrives on platform 4`. Insaan ke liye theek hai. Judge ke liye ek character kam hai.

**Ek aur.** Jaldi me koi values ko ek doosre ki jagah rakh deta hai: `4 Express arrives on platform Narmada.`. Har tukda hai, par galat kram me. Judge line baayen se daayen padhta hai, isliye kram bhi jawab ka hissa hai.

## Code likho

Agar examples aur pseudocode saaf hain, to code chhota hai. Submit se pehle ye check karo:

- Kya naam pehle aur number aakhir me aata hai?
- Kya `Express` se pehle ek space aur `platform` ke baad ek space hai?
- Kya `Express` capital `E` ke saath likha hai aur baaki kuch nahi badla?
- Kya `p` poore number ki tarah chhapa hai, taaki 12 `12` dikhe?
- Kya number ke turant baad full stop hai?

[[code-tabs]]

> **Note:** C me `scanf("%31s %d", train, &p)` ek hi line se dono values padhta hai. Format ka space input ke space ko chhod deta hai. Starter ye pehle hi karta hai, isliye aap sirf chhaapte ho.

## Jaancho aur seekho

Chalo sample `Narmada 4` par code ka dry run karte hain.

[[visual:platform-dry-run]]

| Kadam | train | p | line |
|---|---|---|---|
| train | `Narmada` | – | – |
| platform | `Narmada` | `4` | – |
| build | `Narmada` | `4` | `Narmada Express arrives on platform 4.` |
| print | `Narmada` | `4` | chhap gayi |

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 15). Line ke baaki hisse ki lambai fixed hai.

**Space complexity kya hai?** Judi hui line ke liye O(L), zyada se zyada 47 characters. Tukde ek ke baad ek chhapne par extra jagah nahi lagti.

**Dilchasp observations.**

- 2 values ke saath naya khatra kram hai. Output format baayen se daayen padho aur har value ko uski jagah rakho.
- Fixed tukde ki shuruaat ya ant ka space aasaani se chhoot jaata hai. Use statement me dhoondho.
- Doosra sample 1-digit wali aadat pakadne ke liye hai. Hamesha dono samples chalao.

**Aam galtiyan.**

- `p` ko `char` ki tarah padhna, jisse 2 digit ke platform ka ek digit kho jaata hai.
- Full stop bhoolna.
- Naam aur number ki jagah badal dena.
- Naam ko `Express` se bina space chipka dena: `NarmadaExpress`.

**Related sawaal.** Ek value wala roop dekhne ke liye `namaste-board` par wapas jao. Phir `cricket-score-line` try karo, jo ek line me ek se zyada number rakhta hai.

**Interview follow-up.** Agar board aane ka samay bhi dikhaye, jaise `10:45`, to? Tab input me teesri value hogi, aur aap use line me wahan rakhoge jahan format kahe. Tareeka wahi rehta hai: tukdon ko baayen se daayen list karo, phir usi kram me chhapo.

> **Note:** Bahut tukdon wali line chhapne se pehle use kaagaz par list ki tarah likho: value, fixed text, value, nishaan. Phir har item ko print ka ek tukda banao. Isme ek minute lagta hai aur zyaadatar kram ki galtiyan ruk jaati hain.

**Bahut values, ek line: tukdon ko baayen se daayen list karo, har space aur nishaan rakho, aur usi kram me chhapo.**
