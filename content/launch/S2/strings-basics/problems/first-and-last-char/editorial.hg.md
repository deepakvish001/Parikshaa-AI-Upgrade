## Samasya

**Har code word ke liye uska pehla character, aakhri character aur length print karo. Functions `firstChar(s)` aur `lastChar(s)` likho.**

```text
Input          Output
3              k a 6
kavita         Z Z 1
Z              b 2 5
bus42
```

`kavita` `k` se shuru hota hai, `a` par khatam hota hai aur usme `6` characters hain. `Z` me ek hi character hai, isliye wahi pehla aur wahi aakhri hai. `bus42` digit `2` par khatam hota hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Strings ke liye pehle sawaal hamesha yahi hain: kya ye khaali ho sakti hai, aur kitni lambi ho sakti hai?

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **code words** milte hain, har line me ek.
- Har word ke liye hum **teen cheezein** print karte hain: pehla character, aakhri character, aur **length**.
- Length matlab word me **kitne characters** hain. Ye aakhri index nahi hai. Is problem ka poora jaal isi farak me hai.
- Characters **waise hi** print hote hain jaise hain. Capital `M` aur small `m` alag characters hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
char firstChar(const string& s) {
    // return the character at the front of s
}

char lastChar(const string& s) {
    // return the character at the back of s
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek word), bahar kya aata hai (ek character), aur length `s.size()` se milti hai.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Har word me kam se kam 1 character hai.
- Word kitna lamba ho sakta hai? **50 characters tak.**
- Kaunse characters aa sakte hain? **Letters aur digits.** Space nahi, isliye `cin >> s` ek poora word padh leta hai.
- Kya word ki length 1 ho sakti hai? **Haan**, aur tab pehla aur aakhri character ek hi box hai.

> **Note:** Strings me "kya ye khaali ho sakti hai?" bahut zaroori sawaal hai. Agar word khaali ho sakta, to `s[0]` hota hi nahi. Yahan jawab nahi hai, isliye `s[0]` hamesha safe hai.

### Output ke baare me sawaal

- Har word ke liye ek line, input ke kram me.
- Teen values single spaces ke saath: character, character, number.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
kavita   ->  k a 6
```

**Kyun ye example?** Ye ek normal word hai. Hum boxes aankh se gin sakte hain: index 0 par `k`, index 5 par `a`, aur kul 6 boxes.

```text
Z        ->  Z Z 1
```

**Kyun ye example?** Sabse chhota word. Index 0 aur aakhri index ek hi box hain, isliye wahi character do baar print hota hai.

```text
Madam    ->  M m 5
```

**Kyun ye example?** Dono sire ek jaise dikhte hain par ek character nahi hain. Ye jaanchta hai ki hum characters waise hi print karein aur case na badlein.

Chalo `kavita` ko haath se chalate hain, index 0 se shuru karke:

- index 0: `k`, index 1: `a`, index 2: `v`, index 3: `i`, index 4: `t`, index 5: `a`.
- Indices `0` se `5` tak jaate hain. Ye 6 hain, isliye length `6` hai.
- Aakhri index `5` hai, jo `6 - 1` hai.

Kuch observations:

- Pehla character **hamesha index 0 par** hota hai.
- Aakhri character **hamesha index `n - 1` par** hota hai, jahan `n` length hai.
- Length aur aakhri index me theek 1 ka farak hai. **Length boxes ginti hai; index ek box ka naam hai.**

### Brute force

Sabse seedha idea: poora word chalo, jo pehla character dikhe use yaad rakho, ek variable `last` ko har baar badalte raho, aur kadam gino.

```python
first = None
last = None
count = 0
for ch in s:
    if first is None:
        first = ch
    last = ch
    count += 1
```

Ye sahi hai. Par ye teen cheezein jaanne ke liye har character dekhta hai, jabki wo teeno aisi jagah par hain jo hume pehle se pata hai.

### Optimal

Hume dono siron ki jagah pata hai, to hum unhe seedha padhte hain. Har read `O(1)` hai.

```python
def first_char(s):
    return s[0]


def last_char(s):
    return s[len(s) - 1]
```

Ek galat raasta jo dekhna chahiye: bahut log pehli baar aakhri character ke liye `s[len(s)]` likhte hain, kyunki "aakhri wala number `n` hai". `kavita` ke liye ye index 6 maangta hai, aur box 6 hai hi nahi. Java me `s.charAt(s.length())` program ko `StringIndexOutOfBoundsException` ke saath rok deta hai. C++ me `s[s.size()]` chhupa hua end marker `'\0'` deta hai, to program ek na dikhne wala character print karta hai aur Wrong Answer aata hai. Python `IndexError` deta hai. **Seekh: aakhri index `n - 1` hai. Ise niyam ki tarah likho aur length 1 wale word par jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya aakhri character ka index `n - 1` hai, `n` nahi? Haan.
- Kya hum length `n` print karte hain, `n - 1` nahi? Haan.
- C++ me kya ghataane se pehle `(int)s.size()` cast kiya? Haan, kyunki `s.size()` unsigned hai.
- Kya length 1 wala word chalta hai? `s[0]` aur `s[1 - 1]` ek hi box hain, to haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: word, uski length, dono sire, aur print hui line.

[[visual:first-last-dry-run]]

### Time complexity kya hai?

Har word ke liye teen `O(1)` reads chahiye, to logic ki time complexity `O(t)` hai. Input padhna `O(total length)` hai, kyunki program ko har character ek baar padhna hi padta hai.

### Space complexity kya hai?

Logic ke liye `O(1)` extra, plus padha ja raha word aur output ka text.

### Dilchasp observations

- Yahi niyam arrays par bhi chalta hai: pehla `a[0]`, aakhri `a[n - 1]`. String characters ki ek line hai.
- Length string ke kisi box me nahi rakhi hoti. Hum use `s.size()` ya `s.length()` se poochhte hain.
- C++ me `s.back()` aur `s.front()` bhi dono sire dete hain, par sirf non-empty string par.

### Aam galtiyan

- `s[n - 1]` ki jagah `s[n]` padhna.
- Length ki jagah `n - 1` print karna.
- Galti se kisi letter ka case badal dena, jaise pehle poore word ko lowercase kar dena.
- Java me brackets ke bina `s.length` likhna. `String` ke liye `length()` ek method hai.

### Edge cases jo hamare tests jaanchte hain

Length 1 wale words, length 2 wale words, 50 characters wale sabse lambe words, sirf digits wale words, aise words jinke dono sire barabar hain, aur aise words jinke sire ek hi letter ke capital aur small roop hain.

### Interview follow-ups

- "Agar word khaali ho sakta to?" Pehle length jaancho aur `s[0]` padhne se pehle kuch khaas print karo.
- "Doosra aur aakhri se pehle wala character print karo." Wo `s[1]` aur `s[n - 2]` hain, aur ab word me kam se kam 2 characters chahiye.

**Reflection naye idea ko purane se jodta hai: string characters ka ek array hai, isliye pehla box 0 hai aur aakhri box `n - 1`, bilkul pehle jaisa.**
