## Samasya

**Har words ke pair ke liye lamba word print karo. Agar dono ki length barabar ho, to wo print karo jo dictionary order me pehle aata hai. Function `longerWord(a, b)` likho.**

```text
Input            Output
5                jalebi
laddoo jalebi    coffee
chai coffee      apple
mango apple      Zebra
Zebra apple      rice
rice rice
```

`laddoo` aur `jalebi` ki length barabar hai, aur `jalebi` pehle aata hai. `coffee`, `chai` se lamba hai. `Zebra`, `apple` ko harata hai kyunki capital letters small letters se pehle aate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab samasya me tie-break ho, to theek-theek poochho ki tie kaun tay karta hai, aur kya capitals aur small letters ek jaise maane jaate hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **rounds** milte hain, har ek me do words `a` aur `b`.
- **Pehla niyam:** lamba word jeetta hai.
- **Doosra niyam, sirf barabar length par:** jo word **dictionary order me pehle** aata hai wo jeetta hai.
- Dictionary order **character codes** use karta hai, isliye har capital letter har small letter se pehle aata hai.
- Agar dono words same hain, to jawab wahi word hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string longerWord(const string& a, const string& b) {
    // compare lengths first;
    // only on a tie, compare the words in dictionary order
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do words), bahar kya aata hai (unme se ek), aur ye ki dono niyamon ka kram tay hai.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Har word me kam se kam 1 letter hai.
- Word kitna lamba ho sakta hai? **30 letters tak.**
- Kaunse characters? **Capital aur small English letters.** Digits nahi.
- Kya dono words same ho sakte hain? **Haan.** Tab koi bhi ek jawab hai.
- Kya `Kite` barabar `kite` hai? **Nahi.** Ye alag words hain, aur `Kite` pehle aata hai.

> **Note:** "Kya capitals ginte hain?" yahan jawab badal deta hai. `Zebra`, `apple` se pehle aata hai kyunki `'Z'` ka code 90 hai aur `'a'` ka 97. Agar samasya case ko nazarandaaz karna chahti, to use ye kehna padta.

### Output ke baare me sawaal

- Har round ka ek word, bilkul waisa hi likha jaisa diya gaya tha.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
chai coffee     ->  coffee
```

**Kyun ye example?** Sabse aasan case: lengths alag hain, to pehla niyam tay karta hai. Dhyan do ki `chai` dictionary me pehle aata hai, par isse farq nahi padta.

```text
laddoo jalebi   ->  jalebi
```

**Kyun ye example?** Lengths barabar, to doosra niyam tay karta hai, aur jawab diya gaya **doosra** word hai. Jo hal tie par pehla word rakhta hai wo yahan fail hota hai.

```text
Zebra apple     ->  Zebra
```

**Kyun ye example?** Barabar lengths, ek capital letter ke saath. Ye jaanchta hai ki hum asli character codes use karte hain, wo tareeka nahi jisse insaan dictionary padhta hai.

Haath se hum `laddoo jalebi` chalayenge, kyunki sochne ka kaam tie me hai.

Kuch observations:

- Length check `O(1)` hai: dono lengths pata hain.
- Dictionary check sirf tie par chalta hai, aur us **pehli** jagah par rukta hai jahan words alag hote hain.
- Dono niyam kabhi nahi ladte: jab bhi pehla tay kar sakta hai, wahi karta hai.

### Brute force

Sabse seedha idea: lengths milao, aur tie par dono words ko index `0` se khud chalo.

```python
def longer_word(a, b):
    if len(a) != len(b):
        return a if len(a) > len(b) else b
    for i in range(len(a)):
        if a[i] != b[i]:
            return a if a[i] < b[i] else b
    return a
```

Ye sahi hai. Theek yahi built-in string compare andar karta hai, to ye kaam hum bhasha ko de sakte hain.

### Optimal

Lesson ne hume compare diya tha: C++ (aur Python) me `a < b`, Java me `a.compareTo(b)`, jo **negative** hota hai jab `a` pehle aata hai.

```python
def longer_word(a, b):
    if len(a) != len(b):
        if len(a) > len(b):
            return a
        return b
    if a < b:
        return a
    return b
```

Chalo ise `laddoo jalebi` par haath se chalate hain:

- `len(a) = 6`, `len(b) = 6`. Barabar, to pehla niyam tay nahi karta.
- `a < b`? Index `0`: `'l'` ke saamne `'j'`. Alag hain, aur `'j'` (106), `'l'` (108) se chhota hai, to `jalebi` pehle aata hai. `a < b` false hai.
- `b` lautao, jo `jalebi` hai.

Aur `chai coffee`: lengths `4` aur `6` alag hain, `6` bada hai, `coffee` lautao. Dictionary compare kabhi chalta hi nahi.

> **Note:** Java me `compareTo` pehle do alag characters ka **farq** lautata hai (ya lengths ka, agar ek word doosre ki shuruaat ho). `dosa` aur `idli` ke liye ye `'d' − 'i' = −5` hai. To hamesha `< 0`, `== 0` ya `> 0` jaancho, kabhi `== −1` nahi.

Ek galat raasta jo dekhne layak hai: "dictionary order to pehle se cheezon ko kram me rakhta hai, to `return a < b ? a : b` kaafi hai". `chai coffee` par ye `chai` lautata hai, chhota word. **Seekh: jab do niyam hon, to har ek ko apna check milna chahiye, sahi kram me.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya length **pehle** milayi jaati hai?
- Tie par kya hum wo word lautate hain jo pehle aata hai, chahe wo kisi bhi jagah diya gaya ho?
- Java me kya hum `compareTo(...) < 0` use karte hain, aur Strings par kabhi `==` ya `<` nahi?
- Kya barabar words par bhi ek word lautta hai? Haan: `a < b` false hai, to `b` lautta hai, aur wo wahi word hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har round ki do lengths aur jeetne wala.

[[visual:longer-word-dry-run]]

### Time complexity kya hai?

Length check `O(1)` hai. Dictionary compare zyada se zyada poora word padhta hai, isliye ek round `O(length)` hai. Saare rounds par Time complexity `O(total input size)` hai.

### Space complexity kya hai?

`O(1)` extra. Hum un do words me se ek lautate hain jo pehle se hamare paas hain.

### Dilchasp observations

- Tie-break ek doosri tulna hai jo sirf tab chalti hai jab pehli "barabar" kahe. Kai samasyaein ek key se, phir doosri se, sort ya chunaav karti hain.
- Capitals aate hi dictionary order aur "insaan dictionary kaise padhta hai" ek nahi rehte.
- `compareTo` "chhota ya nahi" se zyada batata hai: uski value ek asli farq hai. Sirf uska sign use karna surakshit hai.

### Aam galtiyan

- Tie par diya gaya pehla word print karna.
- Sirf dictionary order se milana aur lengths bhool jaana.
- Java me `a.compareTo(b) == -1` jaanchna.
- Java me `==` se milana, jo text nahi, objects milata hai.
- `Kite` aur `kite` ko ek hi word samajhna.

### Hamare tests kaunse edge cases jaanchte hain

Aise words jahan ek doosre ki shuruaat hai, aise words jo sirf aakhri letter par alag hain, ek hi word ke capital aur small roop, ek hi word do baar, length 1 ke saamne length 30, aise ties jahan jeetne wala doosra word hai, aur 10,000 rounds.

### Interview follow-ups

- "Tie-break me case ko nazarandaaz karo." Dono words ki lowercase copies banao, unhe milao, par asli word lautao.
- "`n` words me sabse lamba dhoondho, usi tie-break ke saath." Ek chalta hua best rakho aur har naye word ke liye `longerWord(best, next)` bulao.

**Reflection naye idea ko purane se jodta hai: tie-break ke saath lamba word chunna wahi chalte hue best wala idea hai jo `maxOfTwo` me tha, par ab tulna ki do keys hain, pehle length aur phir dictionary order.**
