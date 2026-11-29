## Samasya

**`n` marks ki har class list ke liye teen marks print karo: pehla, aakhri aur beech ka, jahan beech ka box `(n - 1) / 2` hai. Har jawab apne chhote function se aata hai: `firstMark`, `lastMark` aur `middleMark`.**

```text
Input                Output
3                    67 74 93
5                    40 70 55
67 81 93 58 74       99 99 99
4
40 55 61 70
1
99
```

Pehli list me 5 marks hain: box `0` me `67`, box `4` me `74` aur beech ke box `2` me `93`. Doosri list me 4 marks hain, to beech ka box `1` hai, jisme `55` hai. Teesri list me ek hi mark hai, aur wahi teeno jawab hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal, "even list ka beech kya hai?", poora jawab tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **class lists** milti hain. Har list me pehle ek number `n` aur phir `n` marks.
- Har list ke liye hum **teen marks** print karte hain, is kram me: **pehla, aakhri, beech ka**. Marks print karne hain, box numbers nahi.
- Beech ka box **`(n - 1) / 2` hai, neeche round karke**. Ye niyam hume diya gaya hai, aur even `n` par ye maayne rakhta hai.
- Hum **teen functions** likhte hain, aur har ek ek index ke saath ek chhota sa kaam karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int firstMark(const vector<int>& a)  { /* one box */ }
int lastMark(const vector<int>& a)   { /* one box */ }
int middleMark(const vector<int>& a) { /* one box */ }
```

Indexes abhi nahi pata. Par ye pata hai ki har function theek **ek** box padhta hai aur use lautata hai. Inke andar koi loop nahi chahiye.

### Har list ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Har list me kam se kam 1 mark hai.
- List kitni lambi ho sakti hai? **10^5 marks tak**, aur saari lists milakar bhi zyada se zyada 10^5 marks.
- Kya `n` even ho sakta hai? **Haan**. Tab beech me do boxes hote hain.
- Kya list sorted hai? **Nahi**. Ye roll number ke kram me hai, marks ke kram me nahi.

### Marks ke baare me sawaal

- Range kya hai? **0 se 100 tak.** Seedha `int` kaafi hai.
- Kya marks dohra sakte hain? **Haan**. Koi baat nahi: hum mark ko uske box se print karte hain, value se nahi.

> **Note:** "Kya list me sirf ek item ho sakta hai?" ye sawaal har baar poochhne layak hai. `n = 1` par pehla, aakhri aur beech ka box ek hi box `0` hai, aur ek se galat formula turant pakda jaata hai.

### Output ke baare me sawaal

- Har list ke liye ek line: `first last middle`, single spaces.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
67 81 93 58 74   ->  67 74 93
```

**Kyun ye example?** Odd size, 5. Beech aankh se saaf hai: `93` ke dono taraf do-do marks.

```text
40 55 61 70      ->  40 70 55
```

**Kyun ye example?** Even size, 4. Beech me do boxes hain, `1` aur `2`. Niyam baayan wala chunta hai, box `1`, jisme `55` hai, `61` nahi.

```text
99               ->  99 99 99
```

**Kyun ye example?** Sabse chhoti list. Ek box teeno sawaalon ka jawab hai.

Haath se chalane ke liye hum doosra example lenge, kyunki even case me hi log fisalte hain.

Kuch observations:

- Pehla box **hamesha `0`** hai, `n` kuch bhi ho.
- Aakhri box **hamesha `n - 1`** hai. Box `n` hota hi nahi.
- Beech ka box `n` par nirbhar hai, aur formula `(n - 1) / 2` ko `n = 5` par `2`, `n = 4` par `1` aur `n = 1` par `0` dena chahiye.

### Brute force

Sabse seedha idea: list par ek roll counter ke saath chalo jo `1` se shuru ho, aur jab counter `1`, `n` ya `(n + 1) / 2` ke barabar ho, wo mark yaad rakh lo.

```python
roll = 1
for m in marks:
    if roll == 1:
        first = m
    if roll == n:
        last = m
    if roll == middle_roll:
        middle = m
    roll += 1
```

Ye sahi hai, par teen boxes padhne ke liye **poori** list par chalta hai. Array me hum index se seedhe kisi bhi box par kood sakte hain, to ye chalna bekaar kaam hai.

### Optimal

Har jawab ek index hai:

- pehla: `a[0]`;
- aakhri: `a[n - 1]`;
- beech ka: `a[(n - 1) / 2]`. C++ aur Java me do integers par `/` in sizes ke liye pehle se neeche round karta hai. Python me hum `//` likhte hain.

```python
def first_mark(a):
    return a[0]

def last_mark(a):
    n = len(a)
    return a[n - 1]

def middle_mark(a):
    n = len(a)
    mid = (n - 1) // 2
    return a[mid]
```

Chalo `40 55 61 70` par haath se chalate hain, jahan `n = 4`, index 0 se shuru karke:

- `first_mark`: box `0` me `40` hai.
- `last_mark`: `n - 1 = 3`, aur box `3` me `70` hai.
- `middle_mark`: `mid = (4 - 1) // 2 = 3 // 2 = 1`, aur box `1` me `55` hai.

Line hai `40 70 55`. Ab `n = 5` jaancho: `(5 - 1) // 2 = 2`, asli beech. Aur `n = 1`: `(1 - 1) // 2 = 0`. Formula teeno examples par chalta hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `mid = n / 2` likhte hain. `n = 5` par ye `2` deta hai, jo sahi hai, to code theek lagta hai. Par `n = 4` par ye `2` deta hai, yaani **daayan** beech ka box, aur `61` print karta hai. Ek aur galti hai aakhri mark ko `a[n]` likhna: size `4` ke array me box `4` nahi hota. **Seekh: kisi index formula par bharosa karne se pehle use odd size, even size aur size 1 par jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `firstMark` box `0` leta hai, box `1` nahi? Haan.
- Kya `lastMark` `n - 1` leta hai, `n` nahi? Haan.
- Kya `middleMark` `(n - 1) / 2` leta hai, aur kya `n = 4` par `1` deta hai? Haan.
- Kya hum kram pehla, aakhri, beech ka me print karte hain? Haan, harness karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har list ke liye har function kaunsa box padhta hai.

[[visual:first-last-middle-dry-run]]

### Time complexity kya hai?

Har function ek box padhta hai, to har jawab `O(1)` hai. Input padhna har list ke liye `O(n)` hai, to kul time complexity `O(total marks)` hai.

### Space complexity kya hai?

Abhi ki list ke array ke liye `O(n)`. Teeno functions `O(1)` extra lete hain.

### Dilchasp observations

- Array me kisi box tak chal kar jaana nahi padta. Har box apne index se ek kadam door hai.
- Ek formula, `(n - 1) / 2`, odd `n`, even `n` aur `n = 1` teeno ko sambhalta hai. Teeno par jaanchne se hi bharosa aata hai.
- Brute force roll `1` se ginta hai, code boxes `0` se. In dono ko milana hi zyaadatar off-by-one bugs ki jad hai.

### Aam galtiyan

- Aakhri mark ke liye `a[n]`. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai; C++ kachra padhta hai.
- Beech ke liye `a[n / 2]`. Ye har odd list pass karta hai aur even lists par fail hota hai.
- Pehle mark ke liye `a[1]`, roll number 1 soch kar. Box `1` doosra student hai.

### Edge cases jo hamare tests jaanchte hain

Size 1 ki lists, size 2 (beech ka box hi pehla box hai), size 3 aur 4, lambi even lists, bahut saari chhoti lists, marks `0` aur `100`, aur aisi lists jinme har mark barabar hai.

### Interview follow-ups

- "Even `n` par daayan beech lautao." Box `n / 2` lo.
- "Even `n` par beech ke dono students ke marks print karo." Boxes `(n - 1) / 2` aur `n / 2`; odd `n` par dono ek hi box hain.

**Reflection naye idea ko purane se jodta hai: array ka har box ek index door hai, to asli hunar hai "pehla", "aakhri" aur "beech" ke liye sahi index likhna.**
