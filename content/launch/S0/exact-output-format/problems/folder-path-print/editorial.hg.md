## Samasya

**ITI ke lab assistant Mr. Yadav har naye trainee ke folder ka path ek parchi par likhte hain. Path hai `D:\Projects\`, phir user name, phir `\code`.**

```text
Input:  Nandini
Output: D:\Projects\Nandini\code
```

Output me 3 backslash hain. Har ek single character hai, aur yahi baat is sawaal ko tricky banati hai.

## Samasya samjho

Pichhle sawaal me humne `\"` se quote chhapa tha. Yahan backslash khud chhapna hai. Backslash hi wo character hai jo har escape sequence shuru karta hai, isliye use apna alag escape chahiye.

> **Note:** C, C++, Java, JavaScript aur Python me string ke andar `\\` **ek** backslash chhaapta hai. Code me 2 characters hain; output me 1. Agar aap sirf ek likhte ho, to language use kisi aur escape ki shuruaat samajhti hai.

**Input.** Ek shabd: user name. Starter ne ise pehle hi `name` me padh liya hai.

- Kya naam me 1 letter ho sakta hai? **Haan.** Isme 1 se 15 letters hain.
- Kya ye kisi bhi case me ho sakta hai, jaise `SHRADDHA` ya `arjunK`? **Haan.** Hum ise waisa hi chhaapte hain jaisa type hua.
- Kya ye `code` ya `Projects` jaisa shabd ho sakta hai? **Haan.** Hum phir bhi ise uski jagah chhaapte hain.

**Output.** Ek line, in tukdon se bani:

1. `D:`
2. ek backslash
3. `Projects`
4. ek backslash
5. naam
6. ek backslash
7. `code`, aur phir newline.

Line me kahin bhi space nahi, aur koi forward slash nahi.

**Process.** Kuch nahi. Hum naam ko 2 fixed text ke tukdon se jodte hain.

Solution ki shakal ye hai:

```text
READ name                       (already done by the starter)
PRINT the fixed start + name + the fixed end
```

## Hal tak pahuncho

Asli baat ye jaanna hai ki har backslash code me kaisa dikhta hai aur output me kaisa.

| Code me | Output me |
|---|---|
| `\\` | `\` |
| `\n` | nayi line |
| `\"` | `"` |

**Udaharan 1:** `Nandini` → `D:\Projects\Nandini\code`

Kyun ye example? Ye sample hai. Ye saare 3 backslash dikhata hai: 2 naam se pehle aur 1 uske baad.

**Udaharan 2:** `B` → `D:\Projects\B\code`

Kyun ye example? Ye sabse chhota naam hai. Lagbhag poori line fixed text hai, isliye fixed text ka har backslash sahi hona chahiye.

**Udaharan 3:** `n` → `D:\Projects\n\code`

Kyun ye example? Output me ek backslash ke baad `n` aata hai. Output me ye bas 2 saadhe characters hain. Code me string `"\n"` newline hoti, aur isi wajah se aapko `"\\"` likhna hai aur naam alag se jodna hai.

**Udaharan 4:** `code` → `D:\Projects\code\code`

Kyun ye example? Naam ek fixed shabd jaisa hai. Program ko ise kisi khaas tarah se treat nahi karna.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Output hamesha naam plus wahi 17 characters hai.
- Naam kabhi escape ko nahi chhoota: hum use fixed strings ke bahar `+` ya `%s` se jodte hain. Isliye `n` jaisa naam newline nahi ban sakta.
- Forward slash `/` ko escape nahi chahiye. Isiliye wo lubhata hai, aur isiliye yahan galat hai.

### Brute force

Ek seedha tareeka escapes se poori tarah bachta hai. 4 hisse ek list me rakho, aur unhe backslash character se jodo, jo Python me uske code `chr(92)` se likha jaata hai.

```text
parts ← ["D:", "Projects", name, "code"]
path ← parts[0]
FOR each later part p: path ← path + backslash + p
PRINT path
```

Ye sahi hai, aur asli dhaancha dikhata hai: 4 hisse aur unke beech 3 backslash. Par ye us kaam ke liye list aur loop use karta hai jo ek print kar sakta hai.

### Optimal

Fixed hisse strings me likho, har backslash ke liye `\\`, aur naam unke beech rakho.

```text
path ← "D:\\Projects\\" + name + "\\code"
PRINT path
```

**Ek galat raasta.** Kuch learners forward slash type karte hain, `D:/Projects/Nandini/code`, kyunki wo bina dikkat compile hote hain. Judge characters milaata hai, aur `/` `\` nahi hai. **Seekh: jab koi character type karna mushkil ho, uska escape seekho. Use kisi doosre character se mat badlo.**

**Ek aur galat raasta.** Python me learner sunta hai "backslash double karne hain" aur saath me raw string bhi use karta hai, `r"D:\\Projects\\"`. Raw string escapes band kar deti hai, isliye dono backslash reh jaate hain, aur output `D:\\Projects\\Nandini\\code` aata hai. Ek hi cheez use karo: normal string me `\\`, ya single backslash wali raw string, dono kabhi saath nahi.

**Teesra galat raasta.** JavaScript me `"D:\Projects\\"` me `P` se pehle ek akela backslash hai. JavaScript `\P` ko bas `P` padhta hai, aur `D:Projects\Nandini\code` chhaapta hai. C aur C++ compilers isi galti par warning dete hain. Warnings padho; wo aksar theek isi jagah ishaara karti hain.

## Code likho

Submit se pehle ye check karo:

- Kya mere output me bilkul 3 backslash hain?
- Kya mere code me har backslash `\\` likha hai?
- Kya maine forward slash aur raw strings se parhez kiya?
- Kya `D` ke turant baad colon hai?
- Kya line me koi space nahi hai?

[[code-tabs]]

> **Note:** C me `printf("D:\\Projects\\%s\\code\n", name)` me 4 escape sequences hain: 3 backslash aur 1 newline. `%s` escape nahi hai; ye wo jagah hai jahan `printf` naam rakhta hai.

## Jaancho aur seekho

Chalo sample `Nandini` par code ka dry run karte hain.

[[visual:folder-path-dry-run]]

| Kadam | name | path | chhapa |
|---|---|---|---|
| read | `Nandini` | – | – |
| build | `Nandini` | `D:\Projects\Nandini\code` | – |
| print | `Nandini` | `D:\Projects\Nandini\code` | `D:\Projects\Nandini\code` |

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 15). Fixed hisson ki lambai hamesha same hai.

**Space complexity kya hai?** Jude hue path ke liye O(L), ya O(1) extra agar tukde ek ke baad ek chhaapo.

**Dilchasp observations.**

- Memory ki string me har type kiye `\\` ke liye 1 backslash hota hai. Doubling sirf source code me hoti hai.
- Debugger ya editor ka "inspect" view string ko phir se `\\` ke saath dikha sakta hai. Wo editor use wapas code ki tarah likh raha hai; asli text me abhi bhi ek hi hai.
- `\\` ka niyam is course ki saari 5 languages me same hai, isliye ek aadat sab par chalti hai.
- Windows paths backslash use karte hain, aur web addresses forward slash. Jo programs inhe mila dete hain wo asli bugs ki aam wajah hain.

**Aam galtiyan.**

- Backslash ki jagah forward slash.
- Code me akela backslash, isliye ek escape galat.
- Raw string aur double backslash ek saath.
- Naam ke aas-paas space.

**Related sawaal.** Is chapter ke doosre escape ke liye `quote-the-captain` dobara dekho. Phir `tab-separated-bill` try karo, jahan `\t` ek tab chhaapta hai jise spaces se nahi badalna.

**Interview follow-up.** C string `"\\\\"` kitne characters chhaapti hai? Ye 2 backslash chhaapti hai. Code ka har jodi `\\` output me 1 character banta hai.

> **Note:** Backslash wala koi bhi text chhapne se pehle apni string baayen se daayen padho aur har `\` ko uske baad wale character ke saath jodi banao. Har jodi ek escape hai aur output me ek character banti hai.

**Backslash chhapne ke liye escape character ko hi escape karo: code ka `\\` output me ek `\` hai.**
