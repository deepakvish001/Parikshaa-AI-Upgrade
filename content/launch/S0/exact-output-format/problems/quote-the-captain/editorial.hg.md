## Samasya

**District kabaddi final se pehle school newsletter team captain ki ek line chhaapta hai: naam, phir ` said `, phir double quotes ke andar `We will win`.**

```text
Input:  Pranali
Output: Pranali said "We will win"
```

Naam har test me badalta hai. Line ka baaki hissa, quotes samet, kabhi nahi badalta.

## Samasya samjho

Output saadhe text jaisa dikhta hai, aur hai bhi. Mushkil output nahi hai. Mushkil hai apne code ke andar double quote likhna, kyunki C, C++, Java aur JavaScript me `"` wahi nishaan hai jo string ko khatam karta hai.

> **Note:** Quote characters expected output ka hissa hain. Judge unhe letters ki tarah milaata hai. Single quote `'` double quote `"` se alag character hai, chahe dono ek jaise dikhen.

**Input.** Ek shabd: captain ka naam. Starter ne ise pehle hi `name` me padh liya hai.

- Kya naam me 1 letter ho sakta hai? **Haan.** Isme 1 se 20 letters hain.
- Kya ye kisi bhi case me ho sakta hai, jaise `MEHUL` ya `dEvAnSh`? **Haan.** Hum ise waisa hi chhaapte hain jaisa type hua.
- Kya isme space ho sakte hain? **Nahi.** Ye English letters ka ek shabd hai.

**Output.** Ek line. Ise tukde-tukde dekho:

1. Naam, bina badle.
2. Ek space, shabd `said`, ek space.
3. Ek double quote `"`.
4. 3 shabd `We will win`, beech me single space.
5. Ek double quote `"`, `win` ke turant baad.

Khulne wale quote aur `We` ke beech koi space nahi, aur `win` aur band hone wale quote ke beech bhi nahi.

**Process.** Kuch nahi. Hum naam ko ek fixed text ke tukde se jodte hain.

Solution ki shakal ye hai:

```text
READ name                       (already done by the starter)
PRINT name + the fixed text: said "We will win"
```

## Hal tak pahuncho

Nayi skill hai **escape sequence** `\"`. String ke andar backslash ke baad quote ka matlab hai "yahan ek quote character rakho, aur string khatam mat karo". Backslash khud nahi chhapta.

**Udaharan 1:** `Pranali` → `Pranali said "We will win"`

Kyun ye example? Ye sample hai. Ye `said` se pehle ka space dikhata hai, aur ye ki dono quotes apne andar ke shabdon ko chhoote hain.

**Udaharan 2:** `Q` → `Q said "We will win"`

Kyun ye example? Ye sabse chhota naam hai. Fixed hissa har naam ke liye ek hi lambai ka hai, isliye chhote naam me line ka zyaadatar hissa fixed hota hai. Uska har quote aur space sahi hona chahiye.

**Udaharan 3:** `dEvAnSh` → `dEvAnSh said "We will win"`

Kyun ye example? Ye case ka niyam jaanchta hai. Hum naam nahi badalte, aur `We` ya `win` bhi nahi badalte.

**Udaharan 4:** `We` → `We said "We will win"`

Kyun ye example? Naam pehle quoted shabd jaisa hi hai. Sirf exact quote marks aur spaces 2 hisson ko alag karte hain, isliye line character-by-character copy honi chahiye.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Output hamesha naam plus wahi 19 characters hai: ` said `, 2 quotes, aur `We will win`.
- Code me har quote 2 characters leta hai (`\"`), par output me wo 1 character hai.
- Python aur JavaScript text ko single quotes me lapetne dete hain, jaise `' said "We will win"'`, taaki double quotes ko backslash na chahiye. C, C++ aur Java strings ke liye ye nahi karne dete.

### Brute force

Ek seedha tareeka escape se poori tarah bachta hai. Line ek-ek character karke banao, aur quote uske character code se jodo, Python me `chr(34)`.

```text
out ← empty
FOR each letter c in name: add c to out
FOR each character c in " said ": add c to out
add the quote character to out
FOR each character c in "We will win": add c to out
add the quote character to out
PRINT out
```

Ye sahi hai, par lamba hai, aur ek simple idea ko bahut se kadmon ke peeche chhupa deta hai. Ye itna zaroor dikhata hai ki har quote line me bas ek aur character hai.

### Optimal

Fixed hissa ek string me likho, andar ke har quote ke liye `\"`, aur naam aur us string ko saath me chhapo.

```text
line ← name + " said \"We will win\""
PRINT line
```

**Ek galat raasta.** Jis learner se double quote nahi chalta wo single quotes par chala jaata hai: `said 'We will win'`. Program ab chalta hai, par ek alag character chhaapta hai. Wrong Answer. **Seekh: apne code ke hisaab se output mat badlo. Output ke hisaab se code badlo.**

**Ek aur galat raasta.** Kuch learners khulne wala `\"` likhte hain aur band hone wala bhool jaate hain: `" said \"We will win"`. Program compile hota hai, aur line `win` par khatam hoti hai. Doosra quote gayab hai, aur judge ise dekhta hai.

**Teesra galat raasta.** `" said \" We will win \""` har quote ke andar ek space daal deta hai. Screen par dostana lagta hai. Judge ke liye isme 2 extra characters hain.

## Code likho

Submit se pehle ye check karo:

- Kya `said` se pehle ek space aur uske baad ek space hai?
- Kya mere code me andar ke har quote se pehle backslash hai?
- Kya output me bilkul 2 quotes hain, ek khulne wala aur ek band hone wala?
- Kya quotes ke andar koi space nahi?
- Kya maine naam waisa hi chhapa jaisa type hua?

[[code-tabs]]

> **Note:** C me wahi `\"` `printf` ke andar bhi chalta hai. Line `printf("%s said \"We will win\"\n", name)` me 3 escape sequences hain: 2 quote aur 1 newline.

## Jaancho aur seekho

Chalo sample `Pranali` par code ka dry run karte hain.

[[visual:captain-dry-run]]

| Kadam | name | line | chhapa |
|---|---|---|---|
| read | `Pranali` | – | – |
| build | `Pranali` | `Pranali said "We will win"` | – |
| print | `Pranali` | `Pranali said "We will win"` | `Pranali said "We will win"` |

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 20). Fixed hisse ki lambai hamesha same hai.

**Space complexity kya hai?** Judi hui line ke liye O(L), ya O(1) extra agar naam aur fixed hissa ek ke baad ek chhaapo.

**Dilchasp observations.**

- Jo aap code me type karte ho aur jo output me aata hai, wo hamesha same nahi hota. `\"` code me 2 characters hai aur output me 1.
- Backslash compiler ke liye ek ishaara hai, text ka hissa nahi.
- Single aur double quotes alag characters hain. Seedhe quotes aur wo ghumaavdaar quotes bhi alag hain jo kuch word processors jod dete hain. Quotes hamesha code editor me type karo, document me nahi.

**Aam galtiyan.**

- Double quotes ki jagah single quotes.
- Band hone wala quote gayab.
- Quotes ke andar spaces.
- `said` se pehle ya baad me space nahi.

**Related sawaal.** Agla `folder-path-print` try karo, jahan backslash khud chhapna hai. Phir newlines ke liye `line-per-value` dobara dekho.

**Interview follow-up.** Aisi line kaise chhapoge jisme backslash aur quote saath-saath hon, jaise `\"`? Har ek ko apna escape chahiye: backslash ke liye `\\` aur quote ke liye `\"`, yaani output ke 2 characters ke liye code me 4.

> **Note:** Quotes jodne ke baad program compile na ho to editor ke rang dekho. Agar aapke quote ke baad ka text rang badal le, to string jaldi khatam ho gayi, aur ek `\` chhoot gaya hai.

**Escape sequence aapko wo character chhaapne deta hai jo warna string tod deta: `\"` ek double quote chhaapta hai.**
