## Samasya

**Do temperature `m` aur `e` diye hain (har ek −50 se 50, zero se neeche bhi ho sakte hain). Badlav ka size bina sign ke chhapo, aur phir 2 readings me se chhoti wali, ek hi line me.**

```text
Input:  -3 12
Output: 15 -3
```

Ye seedha subtraction lagta hai. Poori tarah nahi hai. Do cheezein galat ho sakti hain: badlav ka sign, aur zero se neeche "chhota" ka matlab. Lesson ke math tools `abs` aur `min` dono sambhaal lete hain, agar hum unhe sahi order me use karein.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `m` (subah) aur `e` (shaam). Starter ne inhe pehle hi `int` variables me padh liya hai.

- Kya reading negative ho sakti hai? **Haan.** Dras zero se bahut neeche jaata hai, isliye −35 ek normal subah hai.
- Kya shaam subah se thandi ho sakti hai? **Haan.** Tab `e - m` negative hai.
- Kya dono readings barabar ho sakti hain? **Haan.** Tab badlav 0 hai.
- Badlav kitna bada ho sakta hai? −50 se 50 tak ye 100 hai. Ye `int` me aaram se fit hota hai.

**Output.** Ek line me 2 numbers, beech me ek space. Pehla kabhi negative nahi hota. Doosra negative ho sakta hai.

**Process.** "Badlav ka size" matlab number line par 2 numbers ke beech ki doori. −3 se 12 tak ki doori 15 kadam hai. 12 se −3 tak ki doori bhi 15 kadam hai. Disha maayne nahi rakhti, sirf kitna door.

> **Note:** `abs(x)` matlab "zero se doori". To `abs(e - m)` matlab "`e` aur `m` ke beech ki doori". Problem ka ek hi idea yahi hai: pehle ghatao, phir `abs` ko sign hatane do.

## Hal tak pahuncho

Chalo kuch din haath se try karte hain.

**Udaharan 1:** `-3 12` → `15 -3`

Kyun ye example? Ye pehla sample hai, aur ye zero ke aar-paar jaata hai. 12 − (−3) = 12 + 3 = 15. Do minus milkar plus bante hain, jo kaagaz par kaafi log bhool jaate hain. Chhoti reading −3 hai.

**Udaharan 2:** `8 2` → `6 2`

Kyun ye example? Ye doosra sample hai, aur shaam thandi hai. 2 − 8 = −6, par notebook ko 6 chahiye. `abs` ke bina program `-6 2` chhaapta hai.

**Udaharan 3:** `-20 -35` → `15 -35`

Kyun ye example? Dono readings zero se neeche hain. Chhoti kaun si hai? −35, kyunki wo number line par aur left me hai, aur wahi thanda din hai. Jo beginner sochta hai "35 to 20 se bada hai", wo galat chunega. `min` confuse nahi hota: wo asli values compare karta hai.

**Udaharan 4:** `-7 -7` → `0 -7`

Kyun ye example? Dono readings barabar hain. Badlav 0 hai, aur `min` wahi value deta hai. Koi special case sambhaalna nahi padta.

**Observations.**

- `abs` ke baad subtraction ka order maayne nahi rakhta: `abs(e - m)` aur `abs(m - e)` barabar hain.
- Har reading ka pehle `abs` lena alag cheez hai. `abs(12) - abs(-3)` 9 hai, 15 nahi. Wo zero se doori naapta, readings ke beech ki doori nahi.
- `min` aur `max` negative numbers par bhi waise hi chalte hain jaise positive par. Chhota matlab number line par aur left.
- Dono jawab ek doosre par nirbhar nahi hain. Inhe kisi bhi order me nikaal sakte ho.

### Brute force

Maan lo humare paas `abs` ya `min` nahi hai, par `max` hai. Badi reading `high = max(m, e)` hai. Chhoti tab `m + e - high` hai, kyunki dono ka sum "chhoti plus badi" hai. To:

```text
high   ← max(m, e)
change ← high − (m + e − high)
low    ← (m + e − change) / 2
PRINT change, low
```

Aakhri line isliye chalti hai kyunki `m + e` = `low + high`, aur `change` = `high − low`. Inhe ghatao to `2 × low` milta hai. Division hamesha exact hota hai. Ye ek alag idea se bana achha checker hai, par lamba hai aur isme galti karna aasaan hai.

### Optimal

```text
READ m, e
change ← abs(e − m)
low    ← min(m, e)
PRINT change, " ", low
```

C++ me `abs` aur `min` `<cstdlib>` aur `<algorithm>` se aate hain. Java me ye `Math.abs` aur `Math.min` hain. Python me ye built in hain. C me `abs` `<stdlib.h>` me hai, aur `int` ke liye koi `min` nahi hai, isliye reference chhota roop `m < e ? m : e` likhta hai. Ye roop aap decisions wale chapter me theek se miloge.

**Ek galat mod.** `abs` bhool jaana: `cout << e - m`. Pehle sample par ye 15 deta hai, jo sahi hai, isliye theek lagta hai. `8 2` par ye −6 deta hai. Notebook me koi negative badlav nahi hota. Isi wajah se tests me girte hue din hain.

**Ek aur galat mod.** `max` use karna, kyunki problem "2 readings" kehti hai aur haath badi wali par chala jaata hai. `-3 12` par ye 12 chhaapta hai. Output ka niyam phir padho: thandi reading **chhota** number hai.

**Ek chupa hua galat mod.** `abs(e) - abs(m)`. Ye lagta hai "sign hatao, phir ghatao". `8 2` par ye −6 deta hai, aur `-3 12` par 9. Sign subtraction ke **baad** hatna chahiye, pehle nahi.

> **Note:** Number line par −35 −20 ke left me hai. To `min(-35, -20)` −35 hai. Zero se neeche, jo number "bada dikhta" hai wahi chhota hai.

## Code likho

Submit se pehle ye check karo:

- Kya main **pehle** ghatata hoon, phir `abs` leta hoon?
- Kya thandi reading ke liye main `min` use karta hoon, `max` nahi?
- C++ me kya maine `<cstdlib>` aur `<algorithm>` include kiya?
- Kya 2 numbers ke beech bilkul ek space hai, aur koi `°C` nahi?
- Kya maine girta din jaise `8 2` aur zero ke aar-paar wala din jaise `-3 12` test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `-3 12` par dry-run karte hain.

[[visual:dras-notebook-dry-run]]

| Step | m | e | change | low |
|---|---|---|---|---|
| read | -3 | 12 | – | – |
| change | -3 | 12 | 15 | – |
| low | -3 | 12 | 15 | -3 |

Phir `15 -3` chhapta hai. Ab `8 2` ko isi tarah dry-run karo: `e - m` −6 hai, `abs` use 6 bana deta hai, aur `min(8, 2)` 2 hai.

**Time complexity (samay) kya hai?** O(1). Ek subtraction, ek `abs`, ek `min`, ek print, kisi bhi input ke liye. Brute force bhi O(1) hai, bas zyada steps ke saath.

**Space complexity kya hai?** O(1): 4 chhote `int` boxes.

**Dilchasp observations.**

- `abs(a - b)` programs me `abs` ka sabse aam use hai: 2 scores, 2 times, 2 positions ke beech ka gap.
- `min` aur `max` milkar din ki range dete hain: `max(m, e) - min(m, e)` wahi hai jo `abs(e - m)`. Bilkul yahi brute force hai.
- 2 values ke liye `min(a, b) + max(a, b)` hamesha `a + b` hota hai. Isi chhoti baat ne brute force ko uski aakhri line di.

**Aam galtiyan.**

- `abs` ke bina `e - m`, jo girte din par negative badlav chhaapta hai.
- `min` ki jagah `max`.
- `abs(e) - abs(m)`, jo tab toot jaata hai jab readings zero ke alag-alag taraf hon.
- `15°C` chhapna, ya numbers ke beech comma.

> **Note:** Jab problem "size", "gap", "difference" ya "kitna door" kahe, to subtraction ka `abs` socho. Jab wo "thanda", "pehle", "sasta" ya "kam" kahe, to `min` socho.

**Related problems.** `smaller-and-larger` 2 values par `min` aur `max` practice karwata hai. `minutes-rounded-hours` is chapter ka doosra hissa use karta hai: `/` ke saath integer rounding.

**Interview follow-up.** Agar readings 2·10^9 jitni badi aur −2·10^9 jitni chhoti ho sakti? Tab `e - m` khud 4·10^9 tak pahunch sakta hai, jo `int` me fit nahi hota, `abs` se pehle hi. Aap dono ko pehle `long long` / `long` me padhoge aur tab ghataoge.

**Pehle ghatao, phir `abs` se sign hatao; "thanda" ya "chhota" ke liye `min` par bharosa karo, zero se neeche bhi.**
