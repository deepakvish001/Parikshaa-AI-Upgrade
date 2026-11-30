## Samasya

**Ek class register me students records ki tarah likhe hain: naam aur marks. Topper ka naam aur marks print karo. Agar top marks barabar hon, to jo student pehle aata hai use print karo. `topperIndex` likho, jo topper ka index lautata hai.**

```text
Input          Output
5              Meher 88
Ishaan 67
Meher 88
Tanvi 54
Rohan 88
Zoya 71
```

Sabse zyada marks `88` hain. Meher aur Rohan dono ke `88` hain, aur register me Meher pehle aati hai, isliye topper Meher hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jawab se data type, loop aur tie ka niyam tay hote hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **students** milte hain, har line me ek, register ke kram me.
- Har student **ek record** hai jisme do fields hain: `name` aur `marks`.
- Hum **ek hi student ki do cheezein** print karte hain: topper ka naam aur marks. Dono **ek hi** record se aani chahiye. Ye zaroori hai.
- Tie par top marks wale students me se **pehla** student print hota hai.
- Function ek **index** lautata hai, marks nahi aur naam bhi nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
struct Student {
    string name;
    int marks;
};

int topperIndex(const vector<Student>& cls) {
    // return the index of the student with the highest marks
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (records ki list), bahar kya aata hai (ek index), aur index hi sahi jawab kyun hai: index `b` mil jaaye to `main` `cls[b].name` aur `cls[b].marks` print kar sakta hai, aur dono fields pakka ek hi student ki hain.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam `1` student hota hai.
- Kitni lambi ho sakti hai? **2·10^4 students tak.**
- Kya ye marks ke hisaab se sorted hai? **Nahi**. Topper kahin bhi ho sakta hai.
- Kya do students ke marks barabar ho sakte hain? **Haan**, aur kai students top share kar sakte hain.

### Fields ke baare me sawaal

- Kya marks `0` ho sakte hain? **Haan**. Marks `0` se `100` tak hain.
- Kya naam me space ho sakta hai? **Nahi**. Ye `1` se `20` letters ka ek shabd hai, isliye `cin >> name` use poora padh leta hai.
- Kya do students ka naam same ho sakta hai? **Haan**, isse farak nahi padta: topper ka jo bhi naam hai wahi print karte hain.

> **Note:** "Tie par kaunsa?" yahi sawaal tulna ka chinh tay karta hai. Jab bhi problem "sabse best" kahe, ye zaroor poochho.

### Output ke baare me sawaal

- Ek line: naam, ek space, marks.
- Jawab hamesha hota hai, kyunki kam se kam ek student hamesha hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Priya 90, Sonu 60, Tara 30   ->  Priya 90
```

**Kyun ye example?** Topper pehla student hai. Jo loop index `0` se shuru hota hai, use ye student khona nahi chahiye.

```text
Gopal 10, Hema 20, Indu 30   ->  Indu 30
```

**Kyun ye example?** Topper aakhri student hai. Loop ko index `n - 1` tak pahunchna chahiye.

```text
Ishaan 67, Meher 88, Tanvi 54, Rohan 88, Zoya 71   ->  Meher 88
```

**Kyun ye example?** Isme top par tie hai, aur tie wale students kinaron par nahi hain. Ye tie ka niyam jaanchta hai, aur ye bhi ki hum sahi student ka naam print karein, aakhri padhe gaye student ka nahi.

Haath se chalane ke liye hum aakhri example lenge: paanch students, ek tie, aur jawab beech me.

Kuch observations:

- Hume **har** student dekhna hai. Topper kahin bhi ho sakta hai.
- Hume ek student ka naam **aur** marks chahiye. Ek index rakhne se dono mil jaate hain.
- Tie par pehla student rukna chahiye. Isliye baad wala student best ko tabhi badle jab wo **strictly** behtar ho.

### Brute force

Sabse seedha idea do pass leta hai. Pehle sabse zyada marks dhoondho. Phir register ko dobara chalo aur un marks wale pehle student par ruk jao.

```python
def topper_index(cls):
    top = max(s.marks for s in cls)
    for i in range(len(cls)):
        if cls[i].marks == top:
            return i
```

Ye sahi hai. Par ye list do baar padhta hai, aur tie par pehla student paane ke liye jaldi wala `return` zaroori hai.

### Optimal

Chalo ise ek pass me karte hain. `best` rakho, yaani **ab tak ke best student ka index**. `best = 0` se shuru karo: kisi aur ko dekhne se pehle, pehla student hi ab tak ka best hai. Phir har agle student ke liye ek sawaal poochho: kya `cls[i].marks > cls[best].marks`?

```python
def topper_index(cls):
    best = 0
    for i in range(1, len(cls)):
        cur = cls[i].marks
        best_marks = cls[best].marks
        if cur > best_marks:
            best = i
    return best
```

Chalo teesre example par haath se chalate hain, index `0` se shuru karke:

- `best = 0`: Ishaan, `67`.
- `i = 1`: Meher ke `88` hain. Kya `88 > 67`? Haan. `best = 1`.
- `i = 2`: Tanvi ke `54` hain. Kya `54 > 88`? Nahi. `best` `1` hi rehta hai.
- `i = 3`: Rohan ke `88` hain. Kya `88 > 88`? Nahi. `best` `1` hi rehta hai. Yahi tie hai, aur strict `>` Meher ko rakhta hai.
- `i = 4`: Zoya ke `71` hain. Kya `71 > 88`? Nahi.
- Function `1` lautata hai, aur `main` `cls[1].name` aur `cls[1].marks` print karta hai: `Meher 88`.

> **Note:** Hum `best` ko ek asli student, index `0`, se shuru karte hain, "marks 0" se nahi. Yahan marks kabhi negative nahi hote, par asli record se shuru karna wo aadat hai jo kabhi nahi tootti.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar sirf best **marks** rakhte hain, jaise `best_marks = max(best_marks, s.marks)`, aur phir `s.name` print karte hain. Loop ke baad `s` **aakhri** student hai, isliye output `Zoya 88` aata hai: marks sahi, naam galat. **Seekh: jab jeetne wale ki kai fields chahiye, to jeetne wale ka index (ya poora record) rakho, sirf ek field nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `best` `0` se aur `i` `1` se shuru hota hai? Haan, isliye pehla student gina jaata hai.
- Kya loop aakhri index `n - 1` tak pahunchta hai? Haan: `i < n`.
- Kya tulna strict `>` hai? Haan, isliye tie par pehla student rukta hai.
- Java me kya har object `new Student(...)` se banaya? Haan: khaali `Student[]` me sirf `null` hota hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har student, `best` kya hai, aur kya print hua.

[[visual:class-topper-dry-run]]

### Time complexity kya hai?

Hum har student ko ek baar dekhte hain, aur har kadam ek tulna hai, isliye time complexity `O(n)` hai. Input padhna bhi `O(n)` hai.

### Space complexity kya hai?

Records ki list `O(n)` leti hai. Search ko sirf `O(1)` extra chahiye: do integers, `best` aur `i`.

### Dilchasp observations

- Record naam aur marks ko **saath** rakhta hai. Do alag arrays ke saath tum galti se `names[i]` aur `marks[j]` utha sakte ho; `cls[best]` ke saath ye ho hi nahi sakta.
- Tie ka niyam ek character me hai: `>` pehle wale ko rakhta hai, `>=` aakhri wale ko.
- Marks lautane se index lautana zyada kaam ka hai: bulane wala jo field chahe padh sakta hai.

### Aam galtiyan

- `>=` lagana, jisse tie wale students me aakhri jeet jaata hai.
- Sirf best marks rakhna aur naam aakhri student se print karna.
- Loop `i = 1` se shuru karna par `best` ko kisi aur value se, ya bhool jaana ki `best` ek index hai.
- Java me `cls[i] = new Student(...)` bhool jaana, jisse `NullPointerException` aata hai.

### Edge cases jo hamare tests jaanchte hain

`0` marks wala ek student, sabke barabar marks, topper pehla, topper aakhri, beech me teen students ka tie, `20` letters wale naam, aur `2·10^4` students.

### Interview follow-ups

- "Tie par aakhri topper print karo." `>` ko `>=` karo, aur batao kyun.
- "Do sabse best students print karo." Do indexes rakho, aur tie ke baare me phir socho.

**Reflection naye idea ko purane se jodta hai: topper record dhoondhna wahi chalta-hua-best loop hai jo sabse bada number dhoondhta hai, bas hum index rakhte hain, isliye jeetne wale ki har field saath aa jaati hai.**
