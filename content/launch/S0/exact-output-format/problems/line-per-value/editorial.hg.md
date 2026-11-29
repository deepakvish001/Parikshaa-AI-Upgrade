## Samasya

**Sakina ek line me 3 fruits ke naam type karti hai. Uske juice corner ki screen 4 line ka board dikhati hai: har naam apni line me, aur phir saare 3 naam ek line me, beech me single space.**

```text
Input:  Mango Papaya Chikoo
Output:
Mango
Papaya
Chikoo
Mango Papaya Chikoo
```

Wahi 3 shabd 2 baar aate hain, 2 shakal me. Pehli shakal list hai. Doosri shakal ek vaakya hai.

## Samasya samjho

Ye sawaal newlines ke baare me hai. Aapko bilkul pata hona chahiye ki har line kahan khatam hoti hai, aur jo line maangi nahi gayi wo nahi jodni.

> **Note:** Humara judge output ke bilkul **end** ke extra newlines maaf karta hai. **Beech** ki blank line maaf **nahi** karta. List aur line 4 ke beech blank line output ko 5 line ka bana deti hai, aur wo Wrong Answer hai.

**Input.** Ek line me 3 shabd. Starter ne inhe pehle hi `f1`, `f2` aur `f3` me padh liya hai.

- Kya naam me sirf 1 letter ho sakta hai? **Haan.** Har naam me 1 se 12 letters hain.
- Kya case ajeeb ho sakta hai, jaise `kela` ya `AMROOD`? **Haan.** Hum har naam bilkul waisa hi chhaapte hain jaisa type hua.
- Kya 2 naam same ho sakte hain? **Haan.** Hum phir bhi saare 3 chhaapte hain.

**Output.** 4 line:

1. `f1`, phir newline.
2. `f2`, phir newline.
3. `f3`, phir newline.
4. `f1`, ek space, `f2`, ek space, `f3`, phir newline.

Gino: 4 line, 4 newline, 2 space. Koi line khaali nahi.

**Process.** Kuch nahi. Hum wahi 3 values 2 shakal me chhaapte hain.

Solution ki shakal ye hai:

```text
READ f1, f2, f3                 (already done by the starter)
PRINT f1, newline
PRINT f2, newline
PRINT f3, newline
PRINT f1, " ", f2, " ", f3, newline
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `Mango Papaya Chikoo` → 4 line: `Mango`, `Papaya`, `Chikoo`, `Mango Papaya Chikoo`

Kyun ye example? Ye sample hai. Ye board ke dono hisse dikhata hai, aur ye baat ki line 4 line 3 ke turant baad aati hai.

**Udaharan 2:** `A B C` → `A`, `B`, `C`, `A B C`

Kyun ye example? Naam jitne chhote ho sakte hain utne hain. Agar line 4 ke space chhoot gaye to `ABC` milega, aur agar newline chhoota to `AB` ya usse bura. Chhote naam har galti aasaani se dikhate hain.

**Udaharan 3:** `Anar kela AMROOD` → `Anar`, `kela`, `AMROOD`, `Anar kela AMROOD`

Kyun ye example? Ye case ka niyam jaanchta hai. Kisi bhi line par `kela` ko `Kela` ya `AMROOD` ko `Amrood` nahi banana.

**Udaharan 4:** `Aam Aam Aam` → `Aam`, `Aam`, `Aam`, `Aam Aam Aam`

Kyun ye example? Naam dohraaye gaye hain. Program ko phir bhi 4 line chhapni hain. Same dikhne ki wajah se kuch chhoda nahi jaata.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Line 1 se 3 me har ek me ek value hai. Line 4 me saari 3 values hain.
- Poore output me sirf 2 space hain, dono line 4 par.
- Bilkul 4 newline hain: har line ke end me ek, aur koi nahi.

### Brute force

Ek dheema aur seedha tareeka hai poora board ek lambe text me banana, letter-letter karke, aur aakhir me ek baar likhna.

```text
board ← empty
FOR each word w in [f1, f2, f3]:
    FOR each letter c in w: board ← board + c
    board ← board + newline
board ← board + f1 + " " + f2 + " " + f3 + newline
WRITE board
```

Ye sahi hai. Text khud banane par har newline aapko haath se rakhna padta hai, isliye dikhta hai ki wo 4 hain. Par ye sawaal ki zaroorat se bahut zyada kaam hai.

### Optimal

Har line ke liye ek print use karo. C++ me har naam aur `"\n"` ko `cout` me bhejo. Java me `System.out.println` use karo, jo value aur phir newline chhaapta hai. Phir line 4 naamon ke beech spaces ke saath chhapo.

```text
PRINT f1 + newline
PRINT f2 + newline
PRINT f3 + newline
PRINT f1 + " " + f2 + " " + f3 + newline
```

**Ek galat raasta.** Java me learner list ke liye `System.out.print(f1)` likhta hai. `print` newline nahi jodta. Output ek line me `MangoPapayaChikooMango Papaya Chikoo` ban jaata hai. **Seekh: Java me `println` line khatam karta hai aur `print` nahi. List me har value ko `println` chahiye.**

**Ek aur galat raasta.** Kuch learners list aur line 4 ke beech `cout << "\n"` jod dete hain "taaki saaf dikhe". Screen par gap dikhta hai, aur judge ko 4 ki jagah 5 line dikhti hain. Jo blank line statement me nahi dikhti, wo kabhi mat jodo.

**Teesra galat raasta.** Line 4 par `f1 + f2 + f3` chhaapta hai `MangoPapayaChikoo`. `+` se jude strings ko space muft me nahi milte.

## Code likho

Submit se pehle ye check karo:

- Kya main bilkul 4 line chhaap raha hoon?
- Kya list me `f1`, `f2` aur `f3` ke baad newline hai?
- Kya line 3 aur line 4 ke beech koi blank line nahi hai?
- Kya line 4 me har 2 naamon ke beech bilkul ek space hai?
- Kya maine har naam ka case waisa hi rakha jaisa type hua?

[[code-tabs]]

> **Note:** C me ek `printf` kai line chhaap sakta hai. `"%s\n%s\n%s\n"` 3 line chhaapta hai, kyunki text ke andar har `\n` ek line khatam karta hai. Line ginni hon to `\n` ke nishaan gino.

## Jaancho aur seekho

Chalo sample `Mango Papaya Chikoo` par code ka dry run karte hain.

[[visual:fruit-board-dry-run]]

| Kadam | ab tak chhapa | line |
|---|---|---|
| read | – | 0 |
| first | `Mango` | 1 |
| list-done | `Mango`, `Papaya`, `Chikoo` | 3 |
| print | `Mango`, `Papaya`, `Chikoo`, `Mango Papaya Chikoo` | 4 |

**Time complexity (samay) kya hai?** O(L), jahan L 3 naamon ki kul lambai hai (zyada se zyada 36 letters). Har letter 2 baar chhapta hai, ek baar list me aur ek baar line 4 par.

**Space complexity kya hai?** Agar har tukda seedha chhaapo to O(1) extra. Line 4 ko ek string me jodne par O(L) lagta hai.

**Dilchasp observations.**

- Ek input kai shakal me chhap sakta hai. Values same hain; sirf separator badalte hain. Yahan list me separator newline hai aur line 4 par space.
- Java me `println` aur C++ me `"\n"` ek hi kaam karte hain. Jaano aapki language kaunsa use karti hai, aur `print` aur `println` kabhi mat milao.
- Blank line wo newline hai jiske pehle kuch nahi. Ye galti se aasaani se jud jaati hai, aur output ke beech me kabhi ignore nahi hoti.

**Aam galtiyan.**

- Java me `println` ki jagah `print`, isliye lines chipak jaati hain.
- 2 hisson ke beech extra blank line.
- Line 4 par space nahi.
- Naam ka case badal diya.

**Related sawaal.** Ek line me values ke liye `marks-on-one-line` par wapas jao. Phir `blank-line-letter` try karo, jahan blank line expected output ka hissa **hai** aur chhapni hi hai.

**Interview follow-up.** Agar board ko list ulte order me dikhani ho, par line 4 type wale order me rakhni ho to? Sirf pehle 3 prints ka order badalta hai: `f3`, `f2`, `f1`. Format dhyaan se padhna hi poora kaam hai.

> **Note:** Run ke baad output ko mouse se select karo. Line gino aur gap dhoondho. Sirf screen par nazar daalne se blank line aasaani se chhoot jaati hai.

**Har line ke liye ek print, har line ke end me ek newline, aur koi aisi line nahi jo statement ne nahi maangi.**
