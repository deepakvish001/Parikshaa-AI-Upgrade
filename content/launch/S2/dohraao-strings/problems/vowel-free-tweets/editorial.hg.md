## Samasya

**Text ki ek line. Har vowel hatao, chhota ho ya capital, aur baaki har character ko apni jagah rakho. Nayi line print karo aur phir hate hue vowels ki ginti.**

```text
Input          Output
Chai, yaar?    Ch, yr?
               4
```

Vowels `a`, `i`, `a`, `a` hat jaate hain. `y`, comma, space aur `?` rehte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. Yahan teen chhote shabd niyam batate hain: "chhote aur capital", "`y` rehta hai" aur "lagaatar do spaces bhi". Code se pehle har ek ke baare me poochho.

Chalo statement ko uske **key hisson** me todte hain:

- Input **ek line** hai, **poori line** ki tarah padhi hui. Uske andar ke spaces asli characters hain.
- Vowel in **10 characters** me se ek hai: `a e i o u A E I O U`. `y` nahi.
- Baaki har character **kram me rehta hai**: letters, digits, punctuation aur spaces.
- Hum **do lines** print karte hain: naya text, phir hate vowels ki **ginti**.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read the whole line with getline
    // kept = empty string, removed = 0
    // for each character c of the line:
    //     if c is one of the 10 vowels: removed++
    //     else: kept += c
    // print kept, then removed
    return 0;
}
```

### Input ke baare me sawaal

- Kya line me capital letters ho sakte hain? **Haan**. `A` bhi vowel hai.
- Kya yahan `y` vowel hai? **Nahi**. Statement yahi kehta hai.
- Kya lagaatar do spaces ho sakte hain? **Haan**. Dono rehne chahiye.
- Line kitni lambi ho sakti hai? **2·10^5 characters tak**. To jawab banana `O(n)` hona chahiye.

### Output ke baare me sawaal

- Kya nayi line khaali ho sakti hai? **Nahi**. Pehla aur aakhri character kabhi vowel ya space nahi hota.
- Kya ginti `0` ho sakti hai? **Haan**, jab tweet me koi vowel na ho.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Chai, yaar?            ->  Ch, yr?        4
```

**Kyun ye example?** Ye chhota hai aur isme ek `y` hai. `y` vowel jaisa lagta hai, par use rehna hai.

```text
GO INDIA, GO!          ->  G ND, G!       5
```

**Kyun ye example?** Yahan har vowel capital hai. Sirf `a e i o u` wala check kuch nahi hatayega.

```text
B  O  B                ->  B    B         1
```

**Kyun ye example?** `O` ke dono taraf do-do spaces hain. Jab `O` hat-ta hai, chaar spaces saath khade hote hain, aur chaaron print hone chahiye.

Kuch observations:

- Har character ka faisla **akela** hota hai: vowel hai ya nahi. Koi character apne padosi par nirbhar nahi.
- To ye line par ek walk hai, module ka **build** tareeka: khaali jawab se shuru karo aur jo rakhna hai wo jodte jao.
- Hate vowels ki ginti bas `line ki length − jawab ki length` hai, par chalte-chalte ginna bhi utna hi aasan hai.

### Brute force

Sabse seedha idea: 10 vowels me se har ek ke liye line par chalo aur uski har copy kaat do, har baar nayi string banakar.

```python
for v in "aeiouAEIOU":
    rebuilt = ""
    for c in tweet:
        if c == v:
            removed += 1
        else:
            rebuilt = rebuilt + c
    tweet = rebuilt
```

Ye sahi hai. Par ye line par 10 baar chalta hai, aur `rebuilt = rebuilt + c` har character par poori string copy kar sakta hai. Java ya C++ me `s = s + c` ke saath ye lagbhag `n² / 2` copies hain, `2·10^5` ke liye bahut dheema.

### Optimal

Line par **ek baar** chalo. Har character se ek sawaal poochho: kya ye 10 vowels me se ek hai? Haan to `removed` me ek jodo. Nahi to use `kept` ke end me jodo.

Chalo `Chai, yaar?` par haath se chalate hain, index 0 se shuru karke:

- Index 0 hai `C`. Vowel nahi. `kept = C`.
- Index 1 hai `h`. Rakho. `kept = Ch`.
- Index 2 hai `a`. Vowel. `removed = 1`.
- Index 3 hai `i`. Vowel. `removed = 2`.
- Index 4 hai `,` aur index 5 ek space. Dono rakho. `kept = Ch, ` (space ke saath).
- Index 6 hai `y`. Yahan vowel nahi. `kept = Ch, y`.
- Indices 7 aur 8 hain `a`, `a`. `removed = 4`.
- Index 9 hai `r` aur index 10 hai `?`. Dono rakho. `kept = Ch, yr?`.

Hum `Ch, yr?` aur phir `4` print karte hain, expected output.

> **Note:** C++ me `kept += c` ya Java me `StringBuilder` se jodo. Dono end me ek character jodte hain, poori string copy kiye bina. Loop me Java ka `String +=` har baar nayi string banata hai.

Ek galat raasta dekhne laayak hai: vowel jaanchne ka jaldi tareeka hai `c == 'a' || c == 'e' || ...` sirf chhote letters ke saath. Ye `Chai, yaar?` paas kar deta hai. `GO INDIA, GO!` par ye tweet bina badle aur `0` print karta hai. **Seekh: jab statement "chhote aur capital" kahe, to submit se pehle apne test me ek capital letter daalo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya line `getline` (C++) ya `nextLine()` (Java) se padhte hain, taaki spaces rahein? Haan.
- Kya vowel check saare 10 characters dekhta hai, aur `y` nahi? Haan. C++ me pehle `tolower` se chhota karke 5 letters se milate hain.
- Kya jawab `+=` ya `StringBuilder` se banate hain? Haan.
- Kya `removed` text ke baad apni alag line me print hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko character-dar-character dekhte hain: kya rakha gaya aur kya gina gaya.

[[visual:vowel-free-tweets-dry-run]]

### Time complexity kya hai?

Har character ek baar dekha jaata hai, aur vowel check kuch comparisons hai, to `n` characters ki line ke liye Time complexity `O(n)` hai. `+=` ya `StringBuilder` se ek character jodna average me `O(1)` hai.

### Space complexity kya hai?

Line aur jawab ke liye `O(n)`.

### Dilchasp observations

- Tareeka hai "ek baar chalo aur banao": har character ka faisla karo, jo rahe use jodo.
- Case ke niyam statement se aate hain. Yahan dono case ginte hain; kisi aur problem me sirf chhote letters gin sakte hain.
- Ginti doosre tareeke se bhi jaanch sakte ho: `input ki length − output ki length`.

### Aam galtiyan

- Sirf chhote vowels hatana.
- `y` ko bhi hata dena.
- Tweet ko word-dar-word padhna aur ek space se jodna, jisse do spaces ek ban jaate hain.
- Loop me Java `String +=` se jawab banana, jo lambi line par bahut dheema hai.

### Edge cases jo hamare tests jaanchte hain

Ek character ka tweet, bina vowels ka tweet, aisa tweet jisme pehle aur aakhri character ke beech sab vowels hain, sirf capital vowels, bahut saare `y` aur `Y`, lagaatar do aur teen spaces, aur `2·10^5` characters ki line.

### Interview follow-ups

- "Agar vowels hatane ki jagah `*` se badalne hote?" Wahi walk; skip karne ki jagah `*` jodo.
- "Agar hate hue vowels kram se print karne hote?" Unke liye ek doosra builder rakho.

**Reflection nayi seekh ko purane idea se jodta hai: ye pehle strings chapter ka character-dar-character walk hai, aakhri chapter ke building niyam ke saath.**
