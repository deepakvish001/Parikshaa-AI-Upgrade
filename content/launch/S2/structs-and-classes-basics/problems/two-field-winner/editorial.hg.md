## Samasya

**Runners records hain: naam, points aur time. Vijeta wo hai jiske sabse zyada points hon; points barabar hon to sabse kam time; phir bhi barabar to input me pehla. Vijeta ka naam print karo. `beats` aur `winnerIndex` likho.**

```text
Input          Output
5              Tanya
Ritu 8 540
Sahil 10 600
Tanya 10 575
Uday 9 500
Vani 10 575
```

Sahil, Tanya aur Vani ke sabse zyada points hain, `10`. Tanya aur Vani ka time sabse kam hai, `575`. Ab bhi barabar hain, isliye unme pehli, Tanya, jeetti hai.

## Samasya samjho

Turant code par mat koodo. Pehle problem ko ek system se samjho, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle sawaal poochho. Do fields hon to poochho "pehle kaunsa field faisla karta hai, aur har field me kaunsi disha behtar hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **runners** milte hain. Har runner **ek record** hai jisme teen fields hain: `name`, `points` aur `time`.
- Pehle **points** faisla karte hain, aur **zyada** behtar hai.
- **Time** tabhi faisla karta hai jab points barabar hon, aur **kam** behtar hai. Ye zaroori hai: dono fields ulti dishaon me chalte hain.
- **Full tie** (same points, same time) me jo runner **pehle** aata hai wo jeetta hai.
- Hum sirf **naam** print karte hain, aur function ek **index** lautata hai.

Koi logic likhne se pehle, code ka dhaancha likh lete hain:

```cpp
struct Runner {
    string name;
    int points;
    int time;
};

bool beats(const Runner& a, const Runner& b);
int winnerIndex(const vector<Runner>& runners);
```

Body abhi nahi pata. Par plan saaf hai: `beats` do records ki tulna ke **saare** niyam rakhta hai, aur `winnerIndex` wahi topper loop hai jo use bulata hai.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam `1` runner hota hai.
- Kitni lambi ho sakti hai? **2·10^4 runners tak.**
- Kya ye sorted hai? **Nahi**. Vijeta kahin bhi ho sakta hai.

### Fields ke baare me sawaal

- Kya points `0` ho sakte hain? **Haan**. Points `0` se `1000` tak hain.
- Kya time `0` ho sakta hai? **Nahi**. Time `1` se `10^5` seconds tak hai.
- Kya do runners ke points aur time dono same ho sakte hain? **Haan**. Wahi full tie hai.

> **Note:** Pehle do records ka niyam ek function ki tarah likho. Jab "a, b se behtar hai" bilkul sahi ho jaaye, to list par loop aasan hai.

### Output ke baare me sawaal

- Ek line: vijeta ka naam. Vijeta hamesha hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Priya 9 500, Sonu 8 100, Tara 7 50   ->  Priya
```

**Kyun ye example?** Priya sabse dheemi hai, par uske points sabse zyada hain. Time tabhi maayne rakhta hai jab points barabar hon.

```text
Gopal 5 300, Hema 5 200, Indu 5 100   ->  Indu
```

**Kyun ye example?** Sabke points same hain, isliye time faisla karta hai, aur sabse tez runner aakhri hai. Jo code sirf points dekhta hai wo Gopal print karta hai.

```text
Ritu 8 540, Sahil 10 600, Tanya 10 575, Uday 9 500, Vani 10 575   ->  Tanya
```

**Kyun ye example?** Isme ek hi list me teeno niyam hain: Ritu aur Sahil ke beech points faisla karte hain, Sahil aur Tanya ke beech time, aur Tanya aur Vani ke beech input ka kram. Haath se chalane ke liye hum isi ko lenge.

Kuch observations:

- Hume **har** runner ko dekhna hai.
- Do runners ki tulna me **do** checks lagte hain, ek tay kram me: points, phir time.
- Agar `beats` dono fields par strict hai, to full tie par `false` aata hai, aur pehla runner apne aap reh jaata hai.

### Brute force

Sabse seedha idea: ek runner vijeta hai agar **koi use beat nahi karta**. Har runner ko baaki har runner se check karo, aur jise koi beat nahi karta, aisa pehla runner print karo.

```python
for i in range(n):
    beaten = False
    for j in range(n):
        if beats(runners[j], runners[i]):
            beaten = True
    if not beaten:
        print(runners[i].name)
        break
```

Ye sahi hai: pehla bina-haara runner theek full tie wale best runners me pehla hai. Par ye har jodi ki tulna karta hai, `O(n^2)`, jo `2·10^4` runners ke liye lagbhag `4·10^8` kadam hai.

### Optimal

Chalo topper ki tarah ek pass me karte hain. Pehle tulna:

```python
def beats(a, b):
    if a.points != b.points:
        return a.points > b.points
    return a.time < b.time
```

Phir `best` rakho, **ab tak ke best runner ka index**, `0` se shuru, aur use tabhi badlo jab naya runner best ko beat kare.

```python
def winner_index(runners):
    best = 0
    for i in range(1, len(runners)):
        if beats(runners[i], runners[best]):
            best = i
    return best
```

Chalo teesre example par haath se chalate hain, index `0` se shuru karke:

- `best = 0`: Ritu, `8` points, `540` seconds.
- `i = 1`: Sahil, `10` aur `600`. Points alag hain: kya `10 > 8`? Haan. `best = 1`. Uska bada time maayne nahi rakhta.
- `i = 2`: Tanya, `10` aur `575`. Points barabar hain, to time dekho: kya `575 < 600`? Haan. `best = 2`.
- `i = 3`: Uday, `9` aur `500`. Points alag hain: kya `9 > 10`? Nahi. `best` `2` hi rehta hai, bhale hi Uday sabse tez hai.
- `i = 4`: Vani, `10` aur `575`. Points barabar, kya `575 < 575`? Nahi. `best` `2` hi rehta hai. Yahi full tie hai.
- Function `2` lautata hai, aur hum `Tanya` print karte hain.

Ek galat raasta dekhne laayak hai: pehli koshish aksar `if (!beats(runners[best], runners[i])) best = i;` likhti hai, jo padhne me lagta hai "agar best behtar nahi hai, to naya le lo". Par full tie par best behtar nahi hai, isliye `best` Vani par chala jaata hai. **Seekh: "kharab nahi" aur "behtar" ek baat nahi hai. Sirf strictly behtar par badlo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `beats` pehle points check karta hai, aur time sirf tab jab points barabar hon? Haan.
- Kya ye `a.points > b.points` hai par `a.time < b.time`? Haan: zyada points, kam time.
- Kya dono tulna strict hain? Haan, isliye full tie par `false` aata hai.
- Kya loop `best = 0` ke saath `i = 1` se shuru hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte hue dekhte hain: har runner, kya wo best ko beat karta hai, aur `best` ka har badlav.

[[visual:two-field-dry-run]]

### Time complexity kya hai?

Pehle ke baad har runner ke liye hum `beats` ek baar bulate hain, aur `beats` zyada se zyada do tulna karta hai. Isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

Records ki list `O(n)` leti hai. Search ko sirf `O(1)` extra chahiye: index `best` aur loop ka index.

### Dilchasp observations

- Saare niyam ek chhote function me rehte hain. Niyam badalne ho to sirf `beats` badlo.
- Yahi shakal kitne bhi fields ke liye kaam karti hai: pehla field dekho; barabar ho to doosra; barabar ho to teesra.
- Input kram ke niyam ke liye koi code nahi chahiye: wo strict tulna se muft me milta hai.

### Aam galtiyan

- Sirf points ki tulna karna.
- `a.time > b.time` likhna, jaise time koi score ho jise bada karna hai.
- `!beats(best, i)` ya `>=` use karna, jisse aakhri full tie wala runner jeet jaata hai.

### Edge cases jo hamare tests check karte hain

Ek runner, sabka full tie, zyada points ke saamne bahut tez time, sabse tez runner aakhri, `20`-letter naam, aur `2·10^4` runners.

### Interview follow-ups

- "Saare runners ki rank banao." `beats` ko ek sort ki tulna ki tarah use karo; custom sorting tum agle stage me dekhoge.
- "Teesra field jodo, umar, kam wala jeete." `beats` me aakhri line se pehle ek aur `if` jodo.

**Reflection naye idea ko purane se jodta hai: ye phir wahi topper loop hai, aur naya bas itna hai ki "behtar" ke liye ab ek chhota apna function chahiye.**
