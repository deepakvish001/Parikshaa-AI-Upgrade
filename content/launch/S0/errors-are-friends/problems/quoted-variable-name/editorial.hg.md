## Samasya

**Ganga Hostel ke Wi-Fi login page ko har student ka swagat ek line me karna hai: `Welcome, <name>!`. Starter wala program chalta hai, par sabko `Welcome, name!` dikhata hai. Hume galti dhoondh kar theek karni hai.**

```text
Input:  Farhan
Output: Welcome, Farhan!
```

Starter khaali nahi hai. Ye bina kisi error ke chalta hai. Bas galat cheez chhapta hai, isliye judge Wrong Answer kehta hai.

## Samasya samjho

Padhne ko koi error message nahi hai, to hum lesson wala method use karte hain: chalao, milao, dhoondho, theek karo, phir chalao.

> **Note:** Jab output galat ho, to code ko andaaze se badalna shuru mat karo. Pehle galat output apni aankhon se sahi output ke bagal me dekho. Bug lagbhag hamesha usi tulna me dikh jaata hai.

**Input.** Ek line me ek shabd: student ka naam. Starter ne ise pehle hi variable `name` me padh liya hai.

- Kya naam khaali ho sakta hai? **Nahi.** Isme 1 se 20 letters hain.
- Kya isme space ya digit ho sakte hain? **Nahi.** Sirf English letters.
- Kya hum iska case badalte hain? **Nahi.** Hum ise bilkul waisa hi chhaapte hain jaisa type hua.

**Output.** Ek line, 3 tukdon me:

1. Fixed text `Welcome, ` (aakhir me ek comma aur ek space).
2. Naam, bina badle.
3. Nishaan `!`, usse pehle koi space nahi.

**Starter ko sample par chalao.** Input `Farhan` ke saath 2 output bagal-bagal rakho:

| Line | Expected | Starter chhapta hai |
|---|---|---|
| 1 | `Welcome, Farhan!` | `Welcome, name!` |

Ab character-by-character chalo. `W`, `e`, `l`, `c`, `o`, `m`, `e`, comma aur space sab match karte hain. Pehla farak space ke turant baad hai: expected line me `F` hai, starter me `n`. Uske baad starter 4 letters n, a, m, e aur phir `!` chhapta hai.

To shuruaat aur ant sahi hain. Sirf beech galat hai. Aur beech koi bhi random text nahi hai: ye **variable ka naam** hai, spell karke. Ye ek bada suraag hai.

```text
RUN the program on the sample input
COMPARE its output with the expected output, character by character
FIND where the wrong characters come from in the code
FIX one thing
RUN again and compare again
```

## Hal tak pahuncho

**Line dhoondho.** Starter me sirf ek print statement hai, to bug usi me hona chahiye. Python me ye `print("Welcome, " + "name" + "!")` hai. Beech wala tukda dekho: `"name"` ke aas-paas quotes hain.

Quotes matlab poori tarah badal dete hain:

- Quotes wala `"name"` **text** hai. Computer 4 letters n, a, m, e bilkul waise hi chhapta hai jaise likhe hain.
- Bina quotes ka `name` **variable** hai. Computer uske andar dekhta hai aur uski value chhapta hai, jaise `Farhan`.

Starter ko value chahiye thi par usne text likh diya. Ab kuch inputs ka sahi output nikaalte hain.

**Udaharan 1:** `Farhan` → `Welcome, Farhan!`

Kyun ye example? Ye sample hai, jahan humne bug dekha. Fix ke baad ise dobara chalayenge.

**Udaharan 2:** `A` → `Welcome, A!`

Kyun ye example? Ye sabse chhota allowed naam hai. Ek letter wala naam bhi `Welcome, ` aur `!` ke beech hi baithna chahiye.

**Udaharan 3:** `name` → `Welcome, name!`

Kyun ye example? Ye ek jaal hai. Student ka naam khud shabd `name` hai. Bug wala starter yahan kismat se sahi jawab chhapta hai. To ek pass hua test ye saabit nahi karta ki program sahi hai.

**Udaharan 4:** `Subramanyaprasadarao` → `Welcome, Subramanyaprasadarao!`

Kyun ye example? Ye sabse lamba allowed naam hai (20 letters). C me char array kaafi bada hona chahiye.

**Observations.**

- Starter me fixed text sahi hai. Use chhoona nahi hai.
- Input badle to output badalna chahiye. Starter ka output kabhi nahi badalta. Sirf isi se pata chalta hai ki wo input use nahi kar raha.
- Udaharan 3 dikhata hai ki judge ek nahi, bahut se tests kyun chalata hai.

### Brute force

Dheema tareeka hai starter mita kar program shuru se dobara likhna: `Welcome` likho, phir comma, phir space, phir naam, phir `!`, phir newline.

```text
DELETE the print statement
WRITE "Welcome"
WRITE ","
WRITE " "
WRITE name
WRITE "!"
WRITE a newline
```

Agar har tukda sahi type kiya to ye sahi hai. Par ab aapne 1 theek karne ki jagah 6 tukde type kiye, aur har ek fisalne ki nayi jagah hai. Aur asli seekh bhi nahi mili, jo quotes ke baare me hai.

### Optimal

Targeted fix ek badlav hai: `name` ke aas-paas ke 2 quote nishaan hata do. Line me baaki sab waisa hi rehta hai.

```text
BEFORE: PRINT "Welcome, " + "name" + "!"
AFTER:  PRINT "Welcome, " + name + "!"
```

C me yahi idea thoda alag dikhta hai. Starter me `printf("Welcome, %s!\n", "name")` hai. `%s` me wo bharta hai jo comma ke baad aata hai, aur wo text `"name"` hai. Fix phir se quotes hatana hai, taaki `%s` me variable bhare.

**Ek galat raasta.** Python me kuch learners quotes hatate hain aur saath me commas par chale jaate hain: `print("Welcome,", name, "!")`. `print` me commas items ke beech space daalte hain, to output `Welcome, Farhan !` banta hai, `!` se pehle space ke saath. Ye naya Wrong Answer hai. **Seekh: jo ek cheez mili wahi theek karo, baaki bilkul waisa rakho.**

**Ek aur galat raasta.** Kuch log `"name"` ko `"Farhan"` se badal dete hain, jo sample ka naam hai. Ab sample pass hota hai, aur doosra sample `Pooja` fail. Ek bug ke badle doosra le liya.

## Code likho

Submit se pehle check karo:

- Kya print me `name` **bina** quotes ke likha hai?
- Kya fixed text ab bhi bilkul `Welcome, ` hai, capital `W`, ek comma aur ek space ke saath?
- Kya `!` naam ke turant baad hai, bina space?
- Kya maine sirf sample nahi, ek doosra naam bhi try kiya?
- C me, kya `%s` ko variable `name` mil raha hai, text `"name"` nahi?

[[code-tabs]]

> **Note:** Har language me quotes ka matlab hai "yahi exact characters". Jab program variable ki value ki jagah uska naam chhape, to sabse pehle quotes dhoondho.

## Jaancho aur seekho

Theek kiya program sample `Farhan` par chalao aur phir se milao.

[[visual:welcome-fix-dry-run]]

| Kadam | name | line | chhapa |
|---|---|---|---|
| read | `Farhan` | – | – |
| build | `Farhan` | `Welcome, Farhan!` | – |
| print | `Farhan` | `Welcome, Farhan!` | `Welcome, Farhan!` |

Chhapi line ab expected line ke barabar hai, character-by-character. Phir ise ek baar `Pooja` ke saath chalao. Aapko `Welcome, Pooja!` milta hai, to output input ke saath badalta hai, jaisa hona chahiye.

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 20). Hum har character ek baar chhaapte hain.

**Space complexity kya hai?** Judi hui line ke liye O(L). 3 tukde ek-ek karke chhapne me extra jagah nahi lagti.

**Dilchasp observations.**

- Bug wala output input ke saath nahi badla. "Har input ke liye same output" jaldi pehchaan hai ki input use nahi ho raha.
- Bug 2 characters lamba tha: quotes ki ek jodi. Chhote bug bhi poora galat output de sakte hain.
- Udaharan 3 bug wale code ke saath pass ho gaya. Hamesha ek se zyada input se test karo.

**Aam galtiyan.**

- Variable chahiye tha par quotes me `"name"` likh diya.
- Python `print` me commas par jaana aur `!` se pehle space paana.
- Sample ka naam code me type kar dena.
- Theek karte waqt `Welcome` ko `welcome` kar dena.

**Related sawaal.** `greeting-lines-swapped` try karo (sahi lines, galat order) aur phir `sample-value-hardcoded` (sample ka number code me type kiya hua).

**Interview follow-up.** "Teammate ko bug kaise dikhaoge?" Ek input dikhao jahan output galat hai (`Farhan`), aur ek jahan sirf kismat se sahi lagta hai (`name`). Ye jodi kisi bhi lambe message se behtar bug samjhati hai.

> **Note:** Galti-diary: kya hua (WA, har student ke liye same line), kyun (variable quotes me tha, to text ban gaya), aur agli baar kya check karoge (jo variable chhapna hai uske aas-paas quotes na hon).

**Quotes me variable bas text hai: value chhapne ke liye variable ka naam bina quotes ke likho.**
