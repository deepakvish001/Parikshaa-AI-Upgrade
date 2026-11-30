## Samasya

**Har line ek poora naam hai, shayad extra spaces ke saath. Har word ka pehla letter capital me print karo, dots se jodkar. Function `initialsOf(name)` likho.**

```text
Input                 Output
2                     R.K.S
ravi kumar sharma     A.K
Anita  Kulkarni
```

`ravi kumar sharma` me teen words hain, to teen initials: `R`, `K`, `S`. `Anita  Kulkarni` ke beech do spaces hain, par phir bhi do hi words hain, to jawab ek dot ke saath `A.K` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab input text ki ek line ho, to theek-theek poochho ki hisson ko kya alag karta hai: ek space, kai spaces, ends par spaces? Text wali samasyaon ke zyadatar bugs wahin rehte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **naam** milte hain, har ek **apni poori line** par. Naam ke andar spaces hain, isliye poori line padhni hogi, ek word nahi.
- Naam me **2 se 10 words** hain. Do words ke beech **ek ya zyada** spaces hain, aur line spaces se **shuru** ho sakti hai.
- Har word ka **pehla letter** lete hain aur use **capital** banate hain.
- Initials ke beech **ek dot** hota hai, aur ends par koi dot nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string initialsOf(const string& name) {
    // walk the line, find where each word starts,
    // and build "R.K.S" from those letters
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek line), bahar kya aata hai (capitals aur dots ki chhoti string), aur ye ki mushkil hissa hai ye dhoondhna ki har word kahan shuru hota hai.

### Line ke baare me sawaal

- Kya line khaali ho sakti hai? **Nahi**. Usme hamesha kam se kam 2 words hain.
- Kya words ke beech do ya zyada spaces ho sakte hain? **Haan.**
- Kya line spaces se shuru ho sakti hai? **Haan.** Kya space par khatam ho sakti hai? **Nahi.**
- Word me kaunse characters ho sakte hain? **Sirf letters**, small ya capital.
- Line kitni lambi hai? **Zyada se zyada 200 characters.**

> **Note:** "Poori line padhna" apne aap me ek hunar hai. C++ me `cin >> t` ke baad us pehli line ka baaki hissa abhi bhi intezaar me hai, isliye naam padhne se pehle use khatam karne ke liye ek baar `getline` bulao. Java me `BufferedReader.readLine()` ek poori line deta hai.

### Output ke baare me sawaal

- Har naam ke liye initials ki ek line, kram se.
- Hamesha capitals, chahe word small letter se shuru hua ho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
ravi kumar sharma   ->  R.K.S
```

**Kyun ye example?** Sabse aasan case: single spaces, small letters. Ye capital wala niyam aur dots dikhata hai.

```text
Anita  Kulkarni     ->  A.K
```

**Kyun ye example?** Words ke beech do spaces. Jo hal sochta hai "har space naya word shuru karta hai", wo yahan tootta hai.

```text
  kavya rao         ->  K.R
```

**Kyun ye example?** Line spaces se shuru hoti hai. Line ka pehla character letter nahi hai, isliye "pehla initial `name[0]` hai" galat hai.

Haath se hum `Anita  Kulkarni` chalayenge. Isme double space hai, jo samasya ka dil hai.

Kuch observations:

- Word ek aise **letter** par shuru hota hai jiska baayan padosi **space** ho, ya **index 0** wale letter par.
- Is niyam se extra spaces koi farq nahi daalte: space ke baad wala space kuch shuru nahi karta.
- Dots ki ginti hamesha initials ki ginti se ek kam hoti hai.

### Brute force

Pehla idea: line ko words me kaato, phir har ek ka pehla letter lo. Kaat ko spaces ki **kisi bhi run** ko chhodna chahiye. Python ka bina argument wala `split()` theek yahi karta hai.

```python
def initials_of(name):
    words = name.split()
    return ".".join(w[0].upper() for w in words)
```

Ye sahi hai. Par ye sirf ek letter padhne ke liye har word ko nayi string banata hai. Aur doosri bhashaon me "kisi bhi spaces par split" wali call galat hona aasan hai: Java ka `split(" ")` double spaces par **khaali words** banata hai.

### Optimal

Chalo kuch bhi na kaatein. Line ko ek baar chalo aur har index `i` par poochho: **kya yahan word shuru hota hai?** Hota hai jab `name[i]` space nahi hai aur ya to `i == 0` hai ya `name[i − 1]` space hai.

```python
def initials_of(name):
    r = ""
    for i in range(len(name)):
        if name[i] != " " and (i == 0 or name[i - 1] == " "):
            ch = to_upper(name[i])
            if r != "":
                r += "."
            r += ch
    return r
```

`to_upper` characters wale chapter ki trick hai: small letter `c` ban jaata hai `c − 'a' + 'A'`.

Chalo ise `Anita  Kulkarni` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: `'A'`, aur `i == 0`. Word shuru hota hai. `r` khaali hai, to dot nahi. `r = "A"`.
- `i = 1` se `4`: letters, par baayan padosi letter hai. Kuch nahi.
- `i = 5`: space. Kuch nahi.
- `i = 6`: phir space. Letter nahi. Kuch nahi. (Yahin laaparwaah hal dot jod deta hai.)
- `i = 7`: `'K'`, aur `name[6]` space hai. Word shuru hota hai. `r` khaali nahi, to dot jodo, phir `K`. `r = "A.K"`.
- `i = 8` se end tak: letters ke baad letters. Kuch nahi. `A.K` lautao.

> **Note:** Shart `i == 0 || name[i − 1] == ' '` kram ki wajah se surakshit hai. Jab `i` `0` hai, pehla hissa true hai aur `name[−1]` kabhi padha nahi jaata.

Ek galat raasta jo dekhne layak hai: "pehla initial `name[0]` hai, aur har space ke baad agla character initial hai". `Anita  Kulkarni` par index 5 wala pehla space dot aur `name[6]` deta hai, jo ek space hai; agla space ek aur dot aur `K` deta hai. Jawab ban jaata hai `A. .K`. **Seekh: faisla is baat se karo ki position kya hai (space ke baad letter), is baat se nahi ki abhi kya paar kiya.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **poori line** padhte hain, shuru wale spaces samet?
- C++ me kya `cin >> t` ke baad ek `getline` se pehli line khatam ki?
- Kya dot pehle ko chhodkar har initial se **pehle** juda hai, taaki ends par koi na ho?
- Kya hum sirf small letters ko capital banate hain, aur capitals ko waisa hi chhodte hain?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har index jahan word shuru hota hai, capital letter, aur badhta hua jawab.

[[visual:initials-dry-run]]

### Time complexity kya hai?

Hum line ka har character ek baar dekhte hain aur uske liye `O(1)` kaam karte hain, isliye ek naam `O(line length)` leta hai. Saare naamon par Time complexity `O(total input size)` hai.

### Space complexity kya hai?

Jawab ke liye `O(words ki ginti)`. Aur kuch nahi badhta.

### Dilchasp observations

- "Word kahan shuru hota hai?" **do padosiyon**, `name[i − 1]` aur `name[i]`, ka sawaal hai. Kai text samasyaein (words gino, har word capital karo) yahi test use karti hain.
- Splits ke bajaye positions dekhne se extra spaces special case nahi rehte.
- "Pehle ko chhodkar, pehle dot" se jawab banana wahi trick hai jo list ko beech me spaces ke saath, par end me bina space, print karne me lagti hai.

### Aam galtiyan

- Double spaces ke saath Java `split(" ")` khaali words deta hai, aur `"".charAt(0)` exception deta hai.
- Har space ke liye dot jodna, jisse extra dots print hote hain.
- Line spaces se shuru ho tab bhi `name[0]` ko pehla initial maanna.
- Letter ko capital banana bhoolna.
- C++ me naam `cin >> name` se padhna, jo poori line nahi, ek word padhta hai.

### Hamare tests kaunse edge cases jaanchte hain

Pehle word se pehle spaces, spaces ki lambi runs, lagbhag sirf spaces wali lines, ek letter ke words, poore capital aur poore small letters wale naam, dohraaye initials, 18 letters ke 10 words, aur ek test me 2,000 naam.

### Interview follow-ups

- "Line me words gino." Usi test se un positions ko gino jahan word shuru hota hai.
- "Har word ka pehla letter capital karo aur baaki waisa rakho." Wahi test; C++ me letter ko in place badlo, ya Java me nayi string banao.

**Reflection naye idea ko purane se jodta hai: word ki shuruaat bas "ye box letter hai aur isse pehle wala box space hai" hai, wahi padosi dekhne wala check jo humne arrays par lagaya tha.**
