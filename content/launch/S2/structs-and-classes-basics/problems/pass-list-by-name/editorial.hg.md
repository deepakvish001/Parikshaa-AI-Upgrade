## Samasya

**Ek class list me students records ki tarah hain: naam aur marks. Input ke kram me har us student ka naam print karo jiske marks kam se kam `p` hain, phir unki ginti. Agar koi pass nahi hota, to `NONE` aur `0` print karo. `passIndexes` likho, jo pass hone wale students ke indexes lautata hai.**

```text
Input          Output
6 40           Aman
Aman 72        Chetan
Bhumi 39       Divya
Chetan 40      Farid
Divya 85       4
Ekta 12
Farid 40
```

Chetan aur Farid ke theek `40` hain, isliye wo pass hain. Bhumi ke `39` hain aur wo bahar hai. Chaar naam, phir ginti `4`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya theek `p` ginta hai?" aur "agar koi pass na ho to?" yahi do sawaal is problem ko tay karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **students** aur ek **pass mark** `p` milta hai.
- Har student **ek record** hai jisme do fields hain: `name` aur `marks`.
- Student tab pass hai jab **`marks ≥ p`**. "Kam se kam" me barabar bhi shaamil hai. Ye zaroori hai.
- Hum **naam** print karte hain, marks nahi, aur **input ke kram** me.
- Naamon ke baad hum **ginti** print karte hain.
- Agar list **khaali** hai, to `NONE` aur phir `0` print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
struct Student {
    string name;
    int marks;
};

vector<int> passIndexes(const vector<Student>& cls, int p) {
    // return the index of every student with marks >= p, in input order
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (records aur `p`) aur bahar kya aata hai (indexes ki list). Us list se `main` ko naam (`cls[i].name`) aur ginti (list ka size) mil jaate hain.

### List ke baare me sawaal

- Kya class khaali ho sakti hai? **Nahi**. Kam se kam `1` student hota hai.
- Kya koi bhi pass na ho, aisa ho sakta hai? **Haan**. Tab hum `NONE` aur `0` print karte hain.
- Kya sab pass ho sakte hain? **Haan**, jaise jab `p = 0` ho.
- Kya do students ka naam same ho sakta hai? **Haan**. Har pass hone wale ko apni line milti hai.

### Numbers ke baare me sawaal

- Marks kya hain? **0 se 100 tak.**
- `p` kya hai? **0 se 100 tak.** `p = 0` par har student pass hai; `p = 100` par sirf poore marks wale.

> **Note:** `if` likhne se pehle shabdon ko chinh me badlo: "kam se kam" yaani `>=`, "se zyada" yaani `>`, "zyada se zyada" yaani `<=`. Filter problems me zyaadatar galat jawab isi ek character se aate hain.

### Output ke baare me sawaal

- Har line me ek naam, phir ginti.
- Jab koi pass na ho: shabd `NONE`, phir `0`. Output kabhi khaali nahi hota.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
p = 35: Komal 35, Laksh 35, Mansi 35   ->  Komal, Laksh, Mansi, 3
```

**Kyun ye example?** Har student ke theek pass mark hain. `>` ke saath list khaali hoti; `>=` ke saath sab usme hain.

```text
p = 50: Ganesh 49, Heena 0, Irfan 35   ->  NONE, 0
```

**Kyun ye example?** Koi pass nahi hota. Ye khaali case jaanchta hai, jo ek normal loop khud kabhi print nahi karta.

```text
p = 40: Aman 72, Bhumi 39, Chetan 40, Divya 85, Ekta 12, Farid 40   ->  Aman, Chetan, Divya, Farid, 4
```

**Kyun ye example?** Isme mark se upar, neeche aur theek mark par students hain, mile-jule kram me. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Hume **har** student dekhna hai, kyunki koi bhi pass ho sakta hai.
- Output ka kram input ka kram hai, isliye hum index `0` se upar chalte hain aur kabhi kram nahi badalte.
- Ginti bas itni hai ki humne kitne indexes rakhe.

### Brute force

Seedha idea do alag lists rakhta hai, ek naamon ki aur ek marks ki, aur pass hone wale naam ikatthe karta hai.

```python
passed = [names[k] for k in range(n) if marks[k] >= p]
```

Ye sahi hai. Par ek student ka naam aur marks do alag lists me rehte hain, aur galti se `names[k]` ke saath `marks[k + 1]` padhna aasan hai. Record unhe saath rakhta hai.

### Optimal

Chalo records ko ek baar chalte hain aur har pass hone wale student ka index rakhte hain:

```python
def pass_indexes(cls, p):
    idx = []
    for i in range(len(cls)):
        cur = cls[i].marks
        if cur >= p:
            idx.append(i)
    return idx
```

Chalo teesre example par haath se chalate hain, index `0` se shuru karke, `p = 40` ke saath:

- `i = 0`: Aman, `72`. Kya `72 >= 40`? Haan. `idx = [0]`.
- `i = 1`: Bhumi, `39`. Kya `39 >= 40`? Nahi.
- `i = 2`: Chetan, `40`. Kya `40 >= 40`? Haan. `idx = [0, 2]`.
- `i = 3`: Divya, `85`. Haan. `idx = [0, 2, 3]`.
- `i = 4`: Ekta, `12`. Nahi.
- `i = 5`: Farid, `40`. Haan. `idx = [0, 2, 3, 5]`.
- `main` `cls[0].name`, `cls[2].name`, `cls[3].name`, `cls[5].name` print karta hai, phir `4`.

Ek galat raasta jo dekhna chahiye: pehli koshish me aksar `if (cls[i].marks > p)` likha jaata hai. Is example par ye Chetan aur Farid ko chhod deta hai aur sirf do naam print karta hai. **Seekh: statement me tulna wala shabd padho aur theek wahi chinh likho. Phir ek aisi value test karo jo theek seema par ho.**

> **Note:** Java me array ka size fixed hota hai, isliye `passIndexes` pehle pass hone wale students gin leta hai, phir `new int[count]` banata hai aur use bharta hai. C++ me `vector<int>` `push_back` se badhta hai, aur Python me list `append` se.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya test `marks >= p` hai, `>` nahi? Haan.
- Kya loop `0` se shuru hokar `n - 1` tak jaata hai? Haan, har student jaancha jaata hai.
- Kya naam input ke kram me print hote hain? Haan, indexes usi kram me jude.
- Kya khaali case sambhala: `NONE`, phir `0`? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har student, `p` se tulna, aur indexes ki badhti list.

[[visual:pass-list-dry-run]]

### Time complexity kya hai?

Har student par ek jaanch, isliye time complexity `O(n)` hai.

### Space complexity kya hai?

Records `O(n)` lete hain. Indexes ki list `O(k)` leti hai, jahan `k` pass hone wale students ki ginti hai.

### Dilchasp observations

- Indexes lautane se function chhota rehta hai. Bulane wala naam, marks, ya dono print kar sakta hai.
- Ginti ke liye alag variable nahi chahiye: wo list ka size hai.
- Khaali case koi alag loop nahi hai. Wo loop ke baad ek `if` hai.

### Aam galtiyan

- `>=` ki jagah `>` lagana, jisse theek `p` wale students chhoot jaate hain.
- List khaali hone par `NONE` bhool jaana, aur sirf `0` print karna.
- Naam ki jagah marks print karna, ya ginti pehle print karna.
- Java me index array ko size `n` ka banana aur bache hue zero print kar dena.

### Edge cases jo hamare tests jaanchte hain

`p = 0` (sab pass), `p = 100` (sirf poore marks), sab theek `p` par, koi pass nahi, ek hi naam kai baar, `20` letters wale naam, aur `2·10^4` students.

### Interview follow-ups

- "Pass hone wale students ka class average bhi print karo." Rakhe gaye indexes ke `cls[i].marks` jodo, aur zero se bhaag ka dhyan rakho.
- "Pass list marks ke hisaab se sorted print karo." Iske liye records ko comparator se sort karna padta hai, jo aage ke stage me aata hai.

**Reflection naye idea ko purane se jodta hai: pass list arrays wala filter-aur-ginti loop hai, records par, ek dhyan wale chinh aur ek dhyan wale khaali case ke saath.**
