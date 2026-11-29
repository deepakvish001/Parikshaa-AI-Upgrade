## Samasya

**Hume `n` students ke mess balance milte hain. Function `resetNegatives(a)` ko caller ke apne array ke andar har negative balance ko 0 karna hai, aur lautana hai ki kitne badle. `main` ginti aur phir array print karta hai.**

```text
Input                       Output
8                           5
120 -45 0 -3 60 -200 -1 -7  120 0 0 0 60 0 0 0
```

Paanch balance negative hain aur 0 ban jaate hain. Jo balance pehle se 0 tha, wo gina nahi jaata.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya yahan 0 negative hai?" bachkana lagta hai, aur yahi is problem ka asli test hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **balances** milte hain. Wo negative, zero ya positive ho sakte hain.
- **Negative** ka matlab **sakhti se 0 se neeche**. Khud 0 negative nahi hai.
- Function ke **do kaam** hain: ye **caller ka array badalta hai** aur **ginti return karta hai**.
- Ginti **pehle** print hoti hai, array **baad me**. Print harness karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int resetNegatives(vector<int>& a) {
    int count = 0;
    // every negative box becomes 0 and is counted
    return count;
}
```

Loop abhi nahi pata. Par ye pata hai ki `&` ki wajah se `a` **`main` ka apna vector** hai, aur ginti `return` se wapas jaati hai.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam 1 student.
- Kitni lambi? **5·10^4 tak.**
- Kya do balance barabar ho sakte hain? **Haan**. Har ek apna box hai aur alag gina jaata hai.

### Balances ke baare me sawaal

- Kya balance negative ho sakta hai? **Haan**. Poori baat yahi hai.
- Kya balance theek 0 ho sakta hai? **Haan**. Use ginna nahi hai.
- Range? **-10^9 se 10^9 tak.** `int` kaafi hai; hum balances jodte nahi.

> **Note:** Jo values kisi niyam ki line par hi baithi hon, jaise yahan 0 ya pass mark me 40, zyadatar galat jawab wahin se aate hain. Apne pehle test me ek aisi value daalo.

### Output ke baare me sawaal

- Line 1: ginti, jo 0 bhi ho sakti hai. Line 2: balances, single spaces.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
120 -45 0 -3 60 -200 -1 -7   ->  5 / 120 0 0 0 60 0 0 0
```

**Kyun ye example?** Ek hi list me positive, negative aur ek 0. Paanch boxes badalte hain aur ek box aisa dikhta hai jaise badal sakta ho.

```text
0 0 0 0                      ->  0 / 0 0 0 0
```

**Kyun ye example?** Har balance 0 hai. Kuch nahi badalta aur kuch gina nahi jaata. Jo code `<= 0` use karta hai wo yahan 4 print karta hai.

```text
5 10 15                      ->  0 / 5 10 15
```

**Kyun ye example?** Kisi par udhaar nahi. Ginti 0 hai aur list waisi hi wapas aati hai.

Haath se chalane ke liye hum pehla example lenge. Ye aath boxes me teeno tarah ke balance dhak leta hai.

Kuch observations:

- Har box ka faisla sirf uski apni value se hota hai.
- Jo box badalta hai, wahi gina bhi jaata hai. Isliye badlaav aur ginti **ek hi `if`** me jaate hain.
- Box 0 hone ke baad use dobara nahi dekhte, isliye yahan `if` ke andar badlaav aur ginti ka kram fark nahi daalta.

### Brute force

Sabse seedha idea: ek loop me negatives gino, phir doosre loop me ek nayi list banao.

```python
count = 0
for b in balances:
    if b < 0:
        count += 1
cleaned = []
for b in balances:
    if b < 0:
        cleaned.append(0)
    else:
        cleaned.append(b)
```

Ye sahi hai. Par ye list par do baar chalta hai, `n` balances ki doosri list rakhta hai, aur caller ka apna array kabhi nahi badalta.

### Optimal

Caller ke array par ek pass, badlaav aur ginti saath me:

```python
def reset_negatives(a):
    count = 0
    for i in range(len(a)):
        if a[i] < 0:
            a[i] = 0
            count += 1
    return count
```

Chalo `120 -45 0 -3 60 -200 -1 -7` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: `120 < 0` false hai. Chhodo.
- `i = 1`: `-45 < 0`, to `a[1] = 0`, `count = 1`.
- `i = 2`: `0 < 0` false hai. Chhodo, aur mat gino.
- `i = 3`: `-3 < 0`, to `a[3] = 0`, `count = 2`.
- `i = 4`: `60 < 0` false hai. Chhodo.
- `i = 5`: `-200 < 0`, to `a[5] = 0`, `count = 3`.
- `i = 6`: `-1 < 0`, to `a[6] = 0`, `count = 4`.
- `i = 7`: `-7 < 0`, to `a[7] = 0`, `count = 5`.

Function `5` lautata hai, aur `main` ka array `120 0 0 0 60 0 0 0` hai.

Ek galat raasta jo dekhna chahiye: ginti sahi ho sakti hai jabki array galat ho. C++ me `&` ke bina `int resetNegatives(vector<int> a)` 5 sahi ginta hai, par zeros ek copy me jaate hain aur `main` `120 -45 0 -3 60 -200 -1 -7` print karta hai. Java me yahi hota hai jab method ke shuru me `a = Arrays.copyOf(a, a.length);` likh do: method ab ek naye array par kaam karta hai, aur `main` ka teer abhi bhi purane ki taraf hai. Doosri fisalan `<= 0` hai: array sahi aata hai, kyunki 0 ka 0 hi banta hai, par box 2 gin liya jaata hai aur jawab 6 aata hai. **Seekh: jab function do jawab de, to dono jaancho; ek sahi hone se doosre ke baare me kuch saabit nahi hota.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya test `< 0` hai, `<= 0` nahi? Haan.
- Kya C++ parameter me `&` hai? Haan.
- Kya Java me hum kabhi `a = ...` nahi likhte? Haan.
- Kya `a[i] = 0` aur `count++` ek hi `if` me hain, aur `count` return hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har frame ek negative balance hai jo 0 banta hai, aur saath me ginti badhti hai. 0 wala box chhod diya jaata hai.

[[visual:reset-negatives-dry-run]]

### Time complexity kya hai?

`n` balances par ek loop, har ek par fixed kaam, to time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: `i` aur `count`. Brute force ek doosri list rakhta tha, `O(n)`.

### Dilchasp observations

- Ginti `return` se jaati hai, zeros shared array ke through. Do jawab, do raaste.
- Ek raaste ka bug doosre me nahi dikhta. Isliye hamare tests ginti aur array dono ek saath jaanchte hain.
- "Negative" aur "positive nahi" alag shabd hain: 0 doosre group me hai, pehle me nahi.

### Aam galtiyan

- C++ me `&` nahi, to array nahi badalta jabki ginti theek dikhti hai.
- Java me `a = ...`, jo sirf method ka apna teer badalta hai.
- `<= 0`, jo zeros ko bhi gin leta hai.

### Edge cases jo hamare tests jaanchte hain

Ek balance `-1`, ek balance `0`, har balance 0, koi negative nahi, har balance negative, beech me bahut se zeros, dono sire `-1000000000` aur `1000000000`, aur `50000` students.

### Interview follow-ups

- "Kul kitne paise maaf hue, ye bhi lautao." Ye doosra jawab hai: C++ me ek `int&` (behtar, `long long&`, kyunki jod `2·10^9` paar kar sakta hai), ya Java me do numbers ka array.
- "Array mat badlo; saaf ki hui copy lautao." `const vector<int>& a` lo, naya vector banao aur lautao.

**Reflection naye idea ko purane se jodta hai: ginti wala `if` purana hai, aur nayi aadat ye poochhna hai ki kaunse jawab `return` se jaate hain aur kaunse caller ke boxes ke through.**
