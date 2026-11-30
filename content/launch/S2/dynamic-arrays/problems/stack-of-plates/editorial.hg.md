## Samasya

**Numbered plates ka ek stack vector ya ArrayList me rakho. `q` operations sambhaalo: `push x`, `pop` (uthayi plate print karo, ya `EMPTY`), `top` (upar wali plate print karo, ya `EMPTY`) aur `size`.**

```text
Input       Output
9           12
push 5      3
push 12     7
top         12
push 7      5
size        5
pop
pop
top
pop
```

Sabse nayi plate hamesha upar hoti hai. To `top` `12` dikhata hai, aur pops pehle `7`, phir `12`, phir `5` uthate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Stack khaali ho to `pop` par kya hota hai?" Yahan jawab hai "`EMPTY` print karo", aur is sawaal ke bina code crash ho jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Ek **stack**: plates **ek hi sire** se aati aur jaati hain, top se.
- `push x` plate `x` ko upar rakhta hai. Ye kuch print nahi karta.
- `pop` upar wali plate **hatata** hai aur print karta hai. `top` sirf **dekhta** hai.
- **Khaali** stack par `pop` aur `top` `EMPTY` print karte hain aur kuch nahi badalte.
- `size` print karta hai ki kitni plates hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void pushPlate(vector<long long>& s, long long x);
string popPlate(vector<long long>& s);
string topPlate(const vector<long long>& s);
```

`pushPlate` aur `popPlate` stack badalte hain, isliye `s` reference se lete hain. `topPlate` sirf padhta hai, to `const &` kaafi hai.

### Operations ke baare me sawaal

- Kitne operations? **1 se 5·10^4 tak.**
- Kya `pop` kisi `push` se pehle aa sakta hai? **Haan.**
- Kya do plates ka number ek ho sakta hai? **Haan**, aur wo phir bhi do plates hain.
- Plate number kitna bada? **10^9 tak**, isliye `long long` / `long`.

> **Note:** List ka kaunsa sira top hai? Ye hamara faisla hai, samasya ka nahi. **Ant** chuno: vector ya ArrayList ke ant me jodna aur hatana `O(1)` hai.

### Output ke baare me sawaal

- Har `pop`, `top` aur `size` ke liye kram se ek line. `push` kuch print nahi karta.
- Print karne ke liye hamesha kam se kam ek line hoti hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
push 5, push 12, top, push 7, size, pop, pop, top, pop
  ->  12 / 3 / 7 / 12 / 5 / 5
```

**Kyun ye example?** Isme chaaron operations mile hue hain, aur pops sabse-nayi-pehle wala kram saaf dikhate hain.

```text
pop, push 9, top, pop, pop, top, size   ->  EMPTY / 9 / 9 / EMPTY / EMPTY / 0
```

**Kyun ye example?** Ye khaali stack se shuru hota hai aur khaali par khatam, to har `EMPTY` case aur `0` ka `size` jaanchta hai.

```text
push 1, push 2, push 3, top   ->  3
```

**Kyun ye example?** Top **aakhri** push ki gayi plate hai, pehli nahi. Ye chhota case galat sira padhne wale code ko pakad leta hai.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Sirf upar wali plate hi padhi ya hatayi jaati hai. Beech wali kabhi nahi chahiye.
- Sabse nayi plate pehle jaati hai: jo aakhir me aaya, wo pehle nikla.
- Size badh bhi sakta hai aur ghat bhi, aur pata nahi stack kitna ooncha hoga, isliye andaaze ke size ka fixed array jokhim hai.

### Brute force

Ek pehla idea: top ko **aage**, index 0 par rakho, kyunki "top" sunne me "pehla" lagta hai.

```python
s.insert(0, x)      # push
s.pop(0)            # pop
s[0]                # top
```

Isse sahi jawab milte hain. Par index 0 par jodna ya hatana **har plate ko** ek box khiskata hai. Oonche stack par `5·10^4` operations me ye lagbhag `10^9` tak moves hain.

### Optimal

Top ko list ke **ant** par rakho. Tab har operation `O(1)` hai:

| Kaam | C++ `vector<long long> s` | Java `ArrayList<Long> s` |
|---|---|---|
| push `x` | `s.push_back(x)` | `s.add(x)` |
| top | `s.back()` | `s.get(s.size() - 1)` |
| pop | `s.back()`, phir `s.pop_back()` | `s.remove(s.size() - 1)` |
| size | `s.size()` | `s.size()` |

Aur `pop` aur `top` se pehle **empty check** aata hai:

```cpp
string popPlate(vector<long long>& s) {
    if (s.empty()) return "EMPTY";
    long long x = s.back();
    s.pop_back();
    return to_string(x);
}
```

Chalo pehle example par haath se chalate hain:

- `push 5`: `s = [5]`. `push 12`: `s = [5, 12]`.
- `top`: aakhri value `12` hai. `12` print karo.
- `push 7`: `s = [5, 12, 7]`. `size`: `3` print karo.
- `pop`: `7` uthao, `s = [5, 12]`. `pop`: `12` uthao, `s = [5]`.
- `top`: `5` print karo. `pop`: `5` uthao, `s = []`.

> **Note:** C++ me **khaali** vector par `back()` aur `pop_back()` undefined behaviour hain: program crash ho sakta hai, kachra print kar sakta hai, ya chupchaap size tod sakta hai. Java me khaali list par `s.remove(s.size() - 1)` matlab `s.remove(-1)`, jo `IndexOutOfBoundsException` deta hai. Hamesha pehle `empty()` check karo.

Ek galat raasta jo dekhna chahiye: ek aam fisalan hai `top` ko `s[0]` / `s.get(0)` likhna. `push 1, push 2, push 3, top` par ye `1` print karta hai, sabse neeche wali plate. **Seekh: ek baar tay karo ki kaunsa sira top hai, aur har function me wahi sira lo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har jagah top list ka **ant** hai? Haan.
- Kya `pop` aur `top` padhne se **pehle** empty check karte hain? Haan.
- Kya `pop` value hatane se **pehle** padhta hai? Haan.
- Kya `s` badalne wale functions ko reference se bheja gaya? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par stack ko kadam-kadam dekhte hain: har push, top aur pop, aur uske baad list.

[[visual:stack-of-plates-dry-run]]

### Time complexity kya hai?

List ke ant par har operation `O(1)` hai, to time complexity `O(q)` hai.

### Space complexity kya hai?

Sabse bure case me `O(q)`, jab har operation `push` ho.

### Dilchasp observations

- Jab sirf ant ko chhuo, to vector ya ArrayList **khud** ek stack hai. Koi naya auzaar nahi chahiye.
- `pop` value lautata **aur** hatata hai; C++ me ye do calls hain, pehle `back()` phir `pop_back()`.
- Empty check hi sahi program aur crash ke beech ka poora fark hai.

### Aam galtiyan

- `pop` ya `top` se pehle empty check nahi.
- `top` ke liye index 0 padhna, jo sabse neeche wali plate hai.
- `back()` se pehle `pop_back()` bulana, jo galat plate padhta hai.
- Top ko aage rakhna, jo sahi hai par dheema.

### Edge cases jo hamare tests jaanchte hain

Kabhi na bhare gaye stack par `pop` aur `top`, abhi-abhi khaali hue stack par, barabar numbers wali plates, sirf pushes aur sizes, sabse bada plate number, aur `5·10^4` tak operations ki lambi kataar.

### Interview follow-ups

- "Kya 'stack ki sabse chhoti plate' bhi `O(1)` me bata sakte ho?" Ab tak ki sabse chhoti value ka ek doosra stack rakho.
- "Queue ke liye kya badlega, pehle aaya pehle gaya?" Vector ke aage se hatana dheema hai; tum ek chalta hua front index rakhoge.

**Reflection naye idea ko purane se jodta hai: stack bas ek sire par use hua dynamic array hai, saath me wahi empty check jo hum index padhne se pehle hamesha karte hain.**
