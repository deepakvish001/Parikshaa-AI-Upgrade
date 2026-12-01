## Samasya

**School cricket match ke har over ke baad scorer ke app ko 2 line chhapni hain: `Runs: <runs>` aur phir `Balls: <balls>`. Starter wala program chalta hai, par dono values ek hi line par aa jaati hain. Hume galti dhoondh kar theek karni hai.**

```text
Input:  120 80
Output: Runs: 120
        Balls: 80
```

Starter har sahi shabd aur har sahi number chhapta hai. Kuch aisa gayab hai jo dikhta nahi.

## Samasya samjho

Judge ne Wrong Answer kaha, to padhne ko koi message nahi hai. Hum lesson wala method use karte hain: sample par chalao, line-by-line milao, line dhoondho, ek cheez theek karo, phir chalao.

> **Note:** Newline bhi ek character hai, bilkul letter ya comma ki tarah. Screen par wo dikhta nahi, par judge use dekhta hai. Gayab newline utna hi galat hai jitna gayab shabd.

**Input.** Ek line me 2 poore number. Starter ne unhe pehle hi padh liya hai:

- `runs` 0 se 400 tak hai. Ye 0 ho sakta hai, pehla run banne se pehle.
- `balls` 1 se 300 tak hai.
- Kya dono ek line par hain? **Haan**, space se alag. Unhe padhna pehle hi ho chuka hai, to fix ke liye isse farak nahi padta.

**Output.** 2 line:

1. `Runs: ` (ek colon aur ek space) aur phir `runs`.
2. `Balls: ` (ek colon aur ek space) aur phir `balls`.

**Starter ko sample par chalao.** Input `120 80` ke saath output bagal-bagal rakho. Starter ke output me sirf 1 line hai, to uski line 2 khaali hai:

| Line | Expected | Starter chhapta hai |
|---|---|---|
| 1 | `Runs: 120` | `Runs: 120Balls: 80` |
| 2 | `Balls: 80` | – |

Pehle lines gino: 2 expected, 1 chhapi. Phir line 1 par character-by-character chalo. `Runs: 120` match karta hai. `120` ke turant baad expected line **khatam** ho jaati hai. Starter `Balls: 80` ke saath aage chalta rehta hai. To 2 line aapas me chipak gayi hain, aur jod ki jagah `120` aur `Balls` ke beech hai.

```text
RUN the program on the sample input
COUNT the lines: expected 2, printed 1
COMPARE line 1 character by character
FIND the glue point: right after the runs
FIX the print that should end there, and RUN again
```

## Hal tak pahuncho

**Line dhoondho.** Line 2 wahin shuru hoti hai jahan line 1 khatam hoti hai, matlab line 1 kabhi khatam hui hi nahi. Line 1 kaunsa print banata hai? Pehla. Har language yahi bug apne tareeke se dikhati hai:

- C++: `cout << "Runs: " << runs;` ke aakhir me `"\n"` nahi hai.
- C: `printf("Runs: %d", runs);` ke format me `\n` nahi hai.
- Java: `System.out.print` line khatam kiye bina chhapta hai. `System.out.println` line khatam karta hai.
- Python: `print(..., end="")` Python ko line khatam **na** karne ko kehta hai.
- JavaScript: `process.stdout.write` line khatam nahi karta. `console.log` karta hai.

Har language me doosra print theek hai: wo apni line khatam karta hai. Ab kuch inputs ka sahi output nikaalte hain.

**Udaharan 1:** `120 80` → `Runs: 120`, phir `Balls: 80`

Kyun ye example? Ye sample hai, jahan humne chipki line dekhi. Fix ke baad ise dobara chalayenge.

**Udaharan 2:** `0 1` → `Runs: 0`, phir `Balls: 1`

Kyun ye example? Isme sabse chhoti values hain. 0 runs ka score bhi `Runs: 0` chhapna chahiye, chhoda nahi jaana chahiye.

**Udaharan 3:** `400 300` → `Runs: 400`, phir `Balls: 300`

Kyun ye example? Isme sabse badi values hain. Bug ke saath chipki line `Runs: 400Balls: 300` hogi, sabse lambi galat line.

**Udaharan 4:** `50 50` → `Runs: 50`, phir `Balls: 50`

Kyun ye example? Dono values same hain. Ye jaanchta hai ki newline theek karte waqt bhi har label ko apna variable mil raha hai.

**Observations.**

- Har example me shabd aur number sahi hain. Sirf line break gayab hai.
- Jod ki jagah hamesha runs ke turant baad hai. To fix pehle print ke aakhir me jaata hai.
- Is bug ke liye numbers se koi farak nahi padta. Koi bhi input ise dikha deta hai.

### Brute force

Dheema tareeka hai starter mita kar program shuru se dobara likhna: poora scoreboard ek text me banao, `Runs: `, runs, ek newline, `Balls: `, balls, ek newline, aur chhapo.

```text
DELETE both print statements
BUILD "Runs: " + runs + newline + "Balls: " + balls + newline
PRINT the whole text
```

Ye chalta hai. Par starter ka doosra print pehle se sahi tha, aur dono labels bhi sahi the. Unhe phenk kar dobara type karna extra kaam hai, aur dobara type kiya label, jaise chhote b wala `balls:`, ek naya Wrong Answer hai.

### Optimal

Targeted fix pehle print ke aakhir me ek badlav hai: use apni line khatam karne do. Aur kuch nahi hilta.

```text
BEFORE: PRINT "Runs: " + runs     (line is not ended)
AFTER:  PRINT "Runs: " + runs     (line is ended with a newline)
        PRINT "Balls: " + balls   (not touched)
```

C++ me `<< "\n"` jodo. C me format ke andar `\n` jodo. Java me `print` ko `println` karo. Python me `end=""` hatao. JavaScript me `console.log` use karo.

**Ek galat raasta.** Kuch learners values ko chipka dekh kar space jod dete hain: `cout << "Runs: " << runs << " ";`. Ab screen par `Runs: 120 Balls: 80` dikhta hai, jo saaf lagta hai, par ab bhi 1 line hai. Judge ko 2 line chahiye. **Seekh: space aur newline alag characters hain. Wahi use karo jo output maange.**

**Ek aur galat raasta.** Kuch log newline jodte hain, par shuru me: Python me `print("\nRuns: " + str(runs), end="")`. Ab output ek khaali line se shuru hota hai, aur runs aur balls ab bhi chipke hain. Newline `runs` ke **baad** aani chahiye, us jod ki jagah par jo aapne dhoondhi.

## Code likho

Submit se pehle check karo:

- Kya pehla print apni line khatam karta hai, aapki language ke tareeke se?
- Kya maine newline joda, space nahi?
- Kya newline line 1 ke aakhir me hai, shuru me nahi?
- Kya labels bilkul `Runs: ` aur `Balls: ` hain, dono capital letter aur colon ke baad ek space ke saath?
- Kya maine apne output ki lines gini: bilkul 2?

[[code-tabs]]

> **Note:** Output milate waqt pehle lines gino. Agar ginti galat hai, to kuch aur dekhne se pehle gayab ya extra newline dhoondho.

## Jaancho aur seekho

Theek kiya program sample `120 80` par chalao.

[[visual:score-fix-dry-run]]

| Kadam | runs | balls | ab tak chhapa |
|---|---|---|---|
| read | 120 | 80 | – |
| first | 120 | 80 | `Runs: 120`, phir ek newline |
| second | 120 | 80 | `Runs: 120`, `Balls: 80` |

Phir se milao. Lines ki ginti: 2 aur 2. Line 1 dono me `Runs: 120` hai. Line 2 dono me `Balls: 80` hai. Phir doosra sample, `37 25`, chalao aur ek baar aur check karo.

**Time complexity (samay) kya hai?** O(1). Hum 2 chhoti line chhaapte hain, aur har number me zyada se zyada 3 digits hain.

**Space complexity kya hai?** O(1). Hum sirf 2 number rakhte hain.

**Dilchasp observations.**

- Bug 1 na dikhne wala character tha. Comparison table ne ye dikha kar use dikhne wala banaya ki line kahan khatam honi chahiye thi.
- Alag languages newline ko alag jagah chhupati hain: `\n`, `println`, `end`. Seekho ki aapki language me ye kahan rehta hai.
- Jod ki jagah ne theek bataya ki kaunsa print theek karna hai.

**Aam galtiyan.**

- Java me `println` ki jagah `print` use karna.
- Newline ki jagah space jodna.
- Newline ko line ke aakhir ki jagah shuru me rakhna.
- Python print me `end=""` chhod dena.

**Related sawaal.** Wapas `wrong-variable-printed` par jao (ek line galat variable chhapti hai), phir `prompt-text-removed` try karo (ek extra line jo judge nahi chahta).

**Interview follow-up.** "Aapka output screen par sahi dikhta hai par judge Wrong Answer kehta hai. Kya na dikhne wala ho sakta hai?" Gayab newline, extra newline, ya extra spaces. Lines gino aur lines ke aakhir dhyaan se milao.

> **Note:** Galti-diary: kya hua (WA, 2 ki jagah 1 line), kyun (pehle print ne apni line khatam nahi ki), aur agli baar kya check karoge (lines gino, aur dekho har print kaise khatam hota hai).

**Newline ek asli character hai: apni lines gino, aur har line theek wahin khatam karo jahan output kehta hai.**
