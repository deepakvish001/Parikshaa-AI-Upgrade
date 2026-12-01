## Samasya

**Coach Desai academy board par har batter ki aakhri 4 innings ke score likhte hain. Scores order me rehte hain, har 2 ke beech ek comma aur ek space, aur aakhri score ke baad kuch nahi.**

```text
Input:  34 101 0 57
Output: 34, 101, 0, 57
```

Input me scores ke beech ek single space hai. Output me scores ke beech `, ` hai. Yahi chhota badlaav poora sawaal hai.

## Samasya samjho

Output format 2 baar padho. Pehli baar dekho wo kaisa dikhta hai. Doosri baar har wo character gino jo digit nahi hai.

> **Note:** Judge line ke bilkul end ka space maaf karta hai, par comma kabhi maaf nahi karta. Jo line `57,` par khatam hoti hai wo Wrong Answer hai, chahe usse pehle sab sahi ho.

**Input.** Ek line me 4 poore numbers. Starter ne inhe pehle hi `r1`, `r2`, `r3` aur `r4` me padh liya hai.

- Kya score 0 ho sakta hai? **Haan.** Batter 0 par out ho sakta hai, aur board `0` dikhata hai.
- Kya score 300 ho sakta hai? **Haan.** Isliye score me 1, 2 ya 3 digits hote hain.
- Kya score 0 se shuru ho sakta hai, jaise `07`? **Nahi.** Hum har number waisa hi chhaapte hain.

**Output.** Ek line, 7 tukdon se bani:

1. `r1`
2. ek comma aur ek space
3. `r2`
4. ek comma aur ek space
5. `r3`
6. ek comma aur ek space
7. `r4`, aur phir newline.

Yaani 4 values ke 3 separator. Har separator 2 character ka hai: `,` phir ek space.

**Process.** Kuch nahi. Hum bas 4 values ko unke beech sahi separator ke saath chhaapte hain.

Solution ki shakal ye hai:

```text
READ r1, r2, r3, r4             (already done by the starter)
PRINT r1, ", ", r2, ", ", r3, ", ", r4, newline
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `34 101 0 57` → `34, 101, 0, 57`

Kyun ye example? Ye sample hai. Isme beech me ek 0 hai, aur line 57 ke turant baad khatam hoti hai.

**Udaharan 2:** `0 0 0 0` → `0, 0, 0, 0`

Kyun ye example? Ye sabse chhota case hai. Har value chhapti hai, 0 bhi, aur phir bhi 3 separator hain.

**Udaharan 3:** `300 12 8 250` → `300, 12, 8, 250`

Kyun ye example? Chaudai badalti hai, separator nahi. Chhote numbers ko line me laane ke liye hum spaces nahi bharte.

**Udaharan 4:** `57 0 101 34` → `57, 0, 101, 34`

Kyun ye example? Ye sample ke hi numbers hain, doosre order me. Output input ka order rakhta hai. Jo program sample ratt kar chhaapta hai wo yahan fail hota hai.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Separators ki ginti = values ki ginti minus 1. 4 values ke liye 3.
- Har separator 2 values ke **beech** baithta hai. Pehli value se pehle ya aakhri ke baad koi nahi.
- Output hamesha digits se 6 character lamba hota hai: 3 comma aur 3 space.

### Brute force

Ek seedha tareeka hai har tukda ek list me likhna, phir tukdon ko ek-ek karke line me jodna.

```text
pieces ← [r1, ", ", r2, ", ", r3, ", ", r4]
line ← empty
FOR each piece p in pieces: line ← line + p
PRINT line
```

Ye sahi hai. List haath se likhne par dikhta hai ki 7 tukde hain, aur list score par khatam hoti hai, separator par nahi. Par ye zaroorat se zyada code hai.

### Optimal

7 tukdon ko ek statement me chhapo. C++ me unhe `<<` se `cout` me chain karo. Java me `+` se jodo. Dono languages me separator text `", "` hai.

```text
PRINT r1 + ", " + r2 + ", " + r3 + ", " + r4
```

**Ek galat raasta.** Ek aam idea hai "har score ke baad comma aur space chhapo". Aasaan lagta hai: ek hi cheez 4 baar. Par ye `34, 101, 0, 57, ` chhaapta hai. Judge aakhri space hata deta hai, aur line phir bhi comma par khatam hoti hai. Wrong Answer. **Seekh: separator values ke beech jaata hai. 4 values, 3 separator.**

**Ek aur galat raasta.** Kuch learners bina space ke `","` likhte hain aur `34,101,0,57` paate hain. Saaf dikhta hai, par statement comma **aur** space maangta hai.

**Python ka jaal.** `print(r1, ",", r2, ",", r3, ",", r4)` sahi lagta hai, par `print` apne items ke beech space daalta hai. Milta hai `34 , 101 , 0 , 57`, har comma se pehle ek space. Text khud jodo, ya `print` ko batao kaunsa separator use kare.

## Code likho

Submit se pehle ye check karo:

- Kya line me bilkul 3 comma hain?
- Kya har comma ke baad bilkul ek space hai?
- Kya kisi comma se pehle space nahi hai?
- Kya line aakhri score par khatam hoti hai, comma par nahi?
- Kya maine input ka order rakha?

[[code-tabs]]

> **Note:** Java me `r1 + ", " + r2` safe hai kyunki `", "` text hai, isliye uske baad har `+` text jodta hai. Agar aap `r1 + r2 + ", "` likhte, to Java pehle `r1` aur `r2` ko numbers ki tarah jod deta.

## Jaancho aur seekho

Chalo sample `34 101 0 57` par code ka dry run karte hain.

[[visual:runs-dry-run]]

| Kadam | r1 | r2 | r3 | r4 | line |
|---|---|---|---|---|---|
| read | 34 | 101 | 0 | 57 | – |
| build | 34 | 101 | 0 | 57 | `34, 101, 0, 57` |
| print | 34 | 101 | 0 | 57 | `34, 101, 0, 57` |

**Time complexity (samay) kya hai?** O(1). Input me hamesha 4 chhote numbers hain, aur hum ek chhoti line chhaapte hain.

**Space complexity kya hai?** O(1). Hum 4 numbers aur ek line rakhte hain.

**Dilchasp observations.**

- Input ka separator (space) aur output ka separator (`, `) alag hain. Bahut se sawaal aise hi hote hain: ek shakal me padho, doosri me chhapo.
- Aakhri comma asli character hai, isliye judge use dekhta hai. Aakhri space sirf narm judges maaf karte hain. Dono se bacho.
- Tests me `0 0 0 1` jaisa case hai, jahan comma ke baad chhoota space ya end ka extra comma turant pakda jaata hai.

**Aam galtiyan.**

- Aakhri score ke baad comma.
- Comma ke baad space nahi.
- Comma se pehle space, Python ke kai items wale `print` se.
- Scores ka order gadbad.

**Related sawaal.** Agar simple space wala version abhi aasaan nahi laga to `marks-on-one-line` par wapas jao. Phir `date-three-formats` try karo, jahan ek date 3 alag separators ke saath chhapti hai.

**Interview follow-up.** Agar coach ko scores square brackets me chahiye, jaise `[34, 101, 0, 57]`? Sirf 2 tukde badalte hain: pehle score se pehle `[` aur aakhri ke baad `]`. Values ke beech ke separator wahi rehte hain.

> **Note:** Pehle sample ka expected output kaagaz par likho, aur har comma aur space par gola banao. Phir apna code padho aur har gole wala character usme dhoondho.

**Separator values ke beech rehte hain: 4 values, 3 separator, aur line ek value par khatam hoti hai.**
