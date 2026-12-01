## Samasya

**Ek class register students ko records ki tarah likhta hai: roll number, naam aur marks. Har poochhe gaye roll number ke liye student ka naam aur rank print karo, jahan rank = `1` + un students ki ginti jinke marks strictly zyada hain, isliye barabar marks ki rank same hoti hai. Agar kisi student ka wo roll number nahi, to `NOT FOUND` print karo. `findRoll` aur `rankOf` likho.**

```text
Input          Output
5              Chetan 3
101 Aman 72    Ekta 1
102 Bina 85    NOT FOUND
103 Chetan 72
104 Disha 60
105 Ekta 85
3
103
105
110
```

Chetan ke `72` hain. Do students, Bina aur Ekta, ke zyada hain (`85`), isliye uski rank `1 + 2 = 3` hai. Ekta se zyada kisi ke nahi, isliye wo rank `1` hai. Roll number `110` kisi student ka nahi hai.

## Samasya samjho

Turant code par mat koodo. Pehle problem ko ek system se samjho, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle sawaal poochho. "Do students ke marks barabar hon to rank kya hogi?" yahi sawaal poori problem tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **students** milte hain. Har student **ek record** hai jisme teen fields hain: `roll`, `name` aur `marks`.
- Phir `q` **queries** milti hain. Har query bas ek roll number hai.
- Har query ke liye pehle us roll number wale student ko **dhoondhna** hai. Roll number ek **key** hai jo ek record ka naam batata hai; rank se iska koi lena-dena nahi.
- **Rank** = `1` + un students ki ginti jinke marks **strictly zyada** hain. Ye zaroori hai: barabar marks **nahi** gine jaate, isliye tie wale students ki rank same hoti hai, aur agli rank chhoot jaati hai. Marks `90, 75, 75, 60` se ranks `1, 2, 2, 4` banti hain.
- Jo roll number register me nahi, uske liye `NOT FOUND` print hota hai.
- Register **kisi kram me nahi** hai: na marks ke, na roll number ke.

Koi logic likhne se pehle, code ka dhaancha likh lete hain jise hum bharenge:

```cpp
struct Student {
    int roll;
    string name;
    int marks;
};

int findRoll(const vector<Student>& cls, int roll) {
    // index of the student with this roll, or -1
}

int rankOf(const vector<Student>& cls, int idx) {
    // 1 + number of students with strictly more marks than cls[idx]
}
```

Body abhi nahi pata. Par ek query ka plan pata hai: `findRoll` ek index deta hai (ya `-1`), aur agar wo asli index hai, to `rankOf` use rank me badal deta hai. Dono functions list ko sirf **padhte** hain, isliye C++ me dono use `const&` se lete hain.

`findRoll` student ka naam kyun nahi, index kyun lautata hai? Kyunki caller ko do cheezein chahiye: print karne ke liye naam, aur `rankOf` ko batane ka tareeka ki hum **kaunse** student ki baat kar rahe hain. Ek index dono kaam karta hai, aur `-1` aisi value hai jo kabhi asli index nahi ho sakti, isliye wo bina khatre ke "nahi mila" ka matlab deti hai.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam `1` student hota hai.
- Kitni lambi ho sakti hai? **2000 students tak.**
- Kya ye marks ke hisaab se sorted hai? **Nahi**.
- Kya ye roll number ke hisaab se sorted hai? **Nahi**. Isliye hum na beech me ruk sakte hain, na beech me kood sakte hain.
- Kya do students ka roll number same ho sakta hai? **Nahi**. Roll numbers sab alag hain, isliye ek query se zyada se zyada ek student match karta hai.
- Kya do students ke marks same ho sakte hain? **Haan**, bahut saare.

### Fields ke baare me sawaal

- Kya marks `0` ho sakte hain? **Haan**. Marks `0` se `100` tak hain.
- Roll number kitna bada ho sakta hai? **10^9 tak**, jo phir bhi `int` me samaata hai.
- Kya naam me space ho sakta hai? **Nahi**. Wo `1` se `20` letters ka ek shabd hai.

### Queries ke baare me sawaal

- Kitni? **2000 tak.**
- Kya query aisa roll number ho sakti hai jo list me nahi? **Haan**. Tab hum `NOT FOUND` print karte hain.
- Kya ek hi roll number do baar poocha ja sakta hai? **Haan**. Har query apni line print karti hai.

> **Note:** Sawaal chhote hain, par har ek maayne rakhta hai. Agar "kya marks sorted hain?" ka jawab haan hota, to rank ek position hoti; jawab nahi hai, isliye hume ginna padega.

### Output ke baare me sawaal

- Har query ki ek line, queries ke kram me.
- Mila hua student `name rank` print karta hai. Rank `1` se `n` ke beech hai.
- Kya print karne ko hamesha kuch hota hai? **Haan**: naam aur rank, ya `NOT FOUND`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek me hum ek roll number poochhte hain.

```text
Students: 11 Ravi 50, 12 Sita 60, 13 Tara 70, 14 Uma 90
Ask 11   ->  Ravi 4
```

**Kyun ye example?** Ye bina tie ka sabse aasan case hai. Ravi list me pehla hai par uske marks sabse kam hain, aur teeno behtar students uske **baad** aate hain. Jo idea sirf pehle wale students dekhta hai wo yahan fail hota hai.

```text
Students: 21 P 90, 22 Q 75, 23 R 75, 24 S 75, 25 T 60
Ask 24   ->  S 2
Ask 25   ->  T 5
```

**Kyun ye example?** Isme teen-taraf tie hai. Q, R aur S sabke `75` hain, aur sirf P ke zyada hain, isliye teeno rank `2`. T ke upar chaar students hain, isliye T rank `5` hai, aur ranks `3` aur `4` chhoot jaati hain.

```text
Students: 1 X 10, 2 Y 20
Ask 3   ->  NOT FOUND
```

**Kyun ye example?** Roll number gayab hai. Ye check karta hai ki jab koi match na kare, tab hum kabhi koi student print na karein.

```text
Students: 101 Aman 72, 102 Bina 85, 103 Chetan 72, 104 Disha 60, 105 Ekta 85
Ask 103, 105, 110   ->  Chetan 3, Ekta 1, NOT FOUND
```

**Kyun ye example?** Isme sab kuch ek saath hai: beech me tie (Aman aur Chetan), top par tie (Bina aur Ekta), aakhir ke paas mila student, aur ek gayab roll. Ye itna chhota hai ki dimaag me rakh sako, isliye haath se chalane ke liye hum isi ko lenge.

Kuch observations:

- Student dhoondhne ke liye, sabse bure case me, hume **har** record dekhna padta hai: list roll number se sorted nahi, isliye match kahin bhi ho sakta hai, ya kahin nahi.
- Rank nikalne ke liye bhi hume **har** record dekhna hai: behtar student list me kahin bhi ho sakta hai, pehle ya baad me.
- Rank sirf student ke **marks** par nirbhar hai, naam, roll number ya list me position par nahi.
- Same marks wale do students ki rank hamesha same hoti hai, kyunki unke upar bilkul wahi students hain.

### Brute force

Pehle waise sochte hain jaise kaagaz par sochte. Haath se class ki rank banane ke liye hum marks bade se chhote likhte hain aur position padh lete hain:

```text
85 85 72 72 60
 1  2  3  4  5
```

Tab `72` wala Chetan position `3` ya `4` par hota, aur Aman doosri par. **Lekin ye galat jawab hai!** Aman aur Chetan ke marks barabar hain, isliye unki rank bhi same honi chahiye, `3`. Sorted list ki position tie wale students ko alag numbers de deti hai.

Iska ilaaj hai sorted list me us mark ki **pehli** position lena. Us pehli position se pehle ka har mark strictly bada hai, isliye pehli position theek `1` + zyada marks wale students ki ginti hai.

```python
desc = sorted((s.marks for s in cls), reverse=True)
rank = desc.index(cls[idx].marks) + 1
```

Ye sahi hai, aur hamara `brute.py` jawab isi se check karta hai. Par iske do kharche hain. Ye sort karta hai, jo agle stage ka auzaar hai. Aur `desc.index` sorted list ko phir bhi aage se chalta hai, isliye har query ab bhi ek scan hai; sort ne hume wo nahi bachaya.

**Seekh: rank ke liye sort karne se pehle poochho ki rank asal me kya ginti hai. Yahan wo zyada marks wale students ginti hai, aur ginne ke liye kisi kram ki zaroorat nahi.**

Chalo sochte hain ye kitna tez hona chahiye. List par ek scan lagbhag `2000` kadam hai. Ek query ko do scan chahiye (dhoondhna aur rank), yaani lagbhag `4000` kadam. `2000` queries ke saath ye lagbhag `8·10^6` kadam hai, jo Python me bhi ek second se kaafi kam me chal jaata hai. Isliye is stage par hume har query par scan se tez kuch nahi chahiye. Agar `n` aur `q` `10^5` hote, to wahi plan `2·10^10` kadam hota, bahut dheema, aur tab ek baar sort karna faayde ka hota. Wo seekh baad ke liye hai.

> **Note:** Optimise karne se pehle hamesha guna karo. Dono `2000` par `q · n` chhota hai; dono `10^5` par wahi formula chhota nahi. Constraints ke numbers batate hain ki tumhe kitna chaalak hona hai.

### Optimal

Chalo observation ko code me badalte hain. Hume do chhote scans chahiye.

**Scan 1: student dhoondho.** List par chalo, aur us index par ruko jiska roll number match kare. Agar loop bina match ke khatam ho jaaye, to jawab `-1` hai.

```python
def find_roll(cls, roll):
    at = -1
    for i in range(len(cls)):
        if cls[i].roll == roll:
            at = i
            break
    return at
```

**Scan 2: gino kaun strictly behtar hai.** Mile hue student ke marks ko `mine` lo, **poori** list par chalo, aur `marks > mine` wale students gino. Rank wo ginti plus ek hai.

```python
def rank_of(cls, idx):
    mine = cls[idx].marks
    more = 0
    for j in range(len(cls)):
        if cls[j].marks > mine:
            more += 1
    return more + 1
```

Dhyaan do ki student khud ko kabhi nahi ginta: `mine > mine` false hai. Tie wale students bhi isi wajah se nahi gine jaate. Wahi ek strict `>` poora tie ka niyam hai.

Phir har query aisi hai:

```text
at = findRoll(cls, roll)
if at == -1: print NOT FOUND
else:        print cls[at].name, rankOf(cls, at)
```

Chalo aakhri example par haath se chalate hain, har scan me index `0` se shuru karke.

**Query `103`:**

- `findRoll`: `i = 0`, roll `101`, nahi. `i = 1`, roll `102`, nahi. `i = 2`, roll `103`, haan. `at = 2`.
- `rankOf(cls, 2)`: `mine = 72`.
- `j = 0`: Aman `72 > 72`? Nahi. `more = 0`.
- `j = 1`: Bina `85 > 72`? Haan. `more = 1`.
- `j = 2`: Chetan khud, `72 > 72`? Nahi.
- `j = 3`: Disha `60 > 72`? Nahi.
- `j = 4`: Ekta `85 > 72`? Haan. `more = 2`.
- Rank `2 + 1 = 3` hai. Hum `Chetan 3` print karte hain.

**Query `105`:**

- `findRoll`: index `0` se `3` match nahi karte; `i = 4` ka roll `105` hai. `at = 4`.
- `rankOf(cls, 4)`: `mine = 85`. Kisi ke `marks > 85` nahi; Bina ka `85 > 85` false hai. `more = 0`.
- Rank `1` hai. Hum `Ekta 1` print karte hain.

**Query `110`:**

- `findRoll`: koi index match nahi karta, loop khatam, `at` `-1` hi rehta hai.
- Hum `NOT FOUND` print karte hain aur `rankOf` kabhi nahi bulate.

Output `Chetan 3`, `Ekta 1`, `NOT FOUND` hai, expected jaisa hi.

Chalo do aur galat raaste dekhte hain, kyunki dono bahut aam hain.

**Galat raasta 1: `>` ki jagah `>=`.** "Jo students mere jitne achhe ya behtar hain" gin kar use rank kehna swabhavik lagta hai. Chetan ke liye ye Aman, Bina, khud Chetan aur Ekta ko ginta hai: `4`. Aman ke liye bhi `4`. To tie wale dono students aapas me sahmat hain, par dono ek se galat hain, aur doosri lists me tie wale students ko aisi rank bhi mil sakti hai jo sahi wali ko poori tarah chhod de: upar wale teen-taraf tie me Q, R aur S sabko `2` ki jagah `4` milta hai. **Seekh: jab barabar values ko ek jagah baantni ho, to sirf strictly behtar walon ko gino.**

**Galat raasta 2: `at` ko `0` se shuru karna.** Pehli koshish aksar `int at = 0;` likhti hai aur loop ke andar use set karti hai. Jab roll number mil jaata hai, to kuch galat nahi lagta. Par roll `110` ke liye loop `at` ko kabhi set nahi karta, isliye `findRoll` `0` lautata hai, aur hum ek aise student ke liye Aman ka naam aur rank print kar dete hain jo hai hi nahi. **Seekh: "nahi mila" wali value aisi ho jo kisi asli jawab ki na ho sake. Index ke liye wo `-1` hai.**

Chalo jo mila uska recap karte hain:

1. Ek query pehle **key se search** hai (roll number), phir ek **ginti** (zyada marks wale students).
2. Dono ek unsorted list ke poore scans hain, har ek `O(n)`.
3. Strict `>` tie wale students ki rank same rakhta hai, aur `-1` gayab roll ko pakadna surakshit banata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `findRoll` `-1` se shuru hota hai, aur kuch match na ho to `-1` lautata hai? Haan.
- Kya `findRoll` `cls[i].roll` ki tulna karta hai, `cls[i].marks` ki nahi? Haan: hamare ek test me ek roll number kisi doosre student ke marks ke barabar hai.
- Kya `rankOf` **poori** list par chalta hai, `j = 0` se `n - 1` tak, sirf `idx` se pehle wale students par nahi? Haan.
- Kya `rankOf` me tulna strict hai, `cls[j].marks > mine`? Haan.
- Kya rank `more + 1` hai, `more` nahi? Haan: jiske upar koi nahi wo rank `1` hai.
- Kya hum `rankOf` sirf tab bulate hain jab `at != -1` ho? Haan, warna C++ aur Java me `cls[-1]` galat hota.
- Java me kya har object `new Student(...)` se banaya? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko query-dar-query chalte hue dekhte hain: har roll number kahan mila, kaunse students behtar gine gaye, aur har print hui line.

[[visual:student-rank-dry-run]]

### Time complexity kya hai?

Ek query ke liye `findRoll` zyada se zyada `n` students dekhta hai aur `rankOf` theek `n` students, isliye ek query `O(n)` hai. `q` queries ke saath Time complexity `O(q · n)` hai, zyada se zyada lagbhag `2 × 2000 × 2000 = 8·10^6` seedhe kadam. Input padhna `O(n + q)` hai.

### Space complexity kya hai?

Records ki list `O(n)` leti hai. Har query ko sirf `O(1)` extra chahiye: index `at`, value `mine` aur counter `more`. Output hum saath-saath banate hain, jo `O(q)` lines hai.

### Dilchasp observations

- Roll number aur marks ke kaam alag hain. Roll number ek **key** hai: wo sirf batata hai **kaunsa** record. Marks ek **value** hain: wo rank tay karte hain.
- Student ki rank sirf uske marks par nirbhar hai, isliye barabar marks wale students ki do queries hamesha same rank print karti hain, chahe wo list me kitne bhi door hon.
- Sorting swabhavik auzaar laga, par tie par galat jawab deta raha jab tak humne use theek nahi kiya. Ginti ko na kram chahiye tha, na ilaaj.
- Agar ek badi list par bahut saari queries aatin, to hum ek baar sort karte aur har query ka jawab tez dete. Yahan constraints jaan-boojh kar chhote hain, isliye abhi seedha scan hi sahi auzaar hai.

### Aam galtiyan

- `>=` se ginna, jisse tie wale students ko jitni honi chahiye usse badi rank milti hai.
- Mile hue index ko `0` se shuru karna, jisse gayab roll number par pehla student print hota hai.
- Sirf poochhe gaye student se **pehle** wale students ginna, jaise register marks se sorted ho.
- `+ 1` bhoolna, jisse best student ko rank `0` milti hai.
- Query ki tulna roll number ki jagah marks se karna.

### Edge cases jo hamare tests check karte hain

Ek student mila aur ek nahi mila, sabke same marks (sab rank `1`), teen-taraf tie ke baad chhooti hui rank, behtar students list me baad me, ek hi roll do baar, har query gayab, marks jaise dikhne wale roll numbers, aakhri mumkin rank `2000`, aur `2000` queries ke saath `2000` students.

### Interview follow-ups

- "Ranks chhootni nahi chahiye: `90, 75, 75, 60` se `1, 2, 2, 3` aana chahiye." Tab `mine` se bade **alag** marks values gino, students nahi. Marks sirf `0` se `100` tak hain, isliye `101` booleans ka ek chhota array ye kar deta hai.
- "`10^5` students aur `10^5` queries hain." Marks ek baar sort karo, phir pehli position ek tez search se dhoondho. Dono auzaar tum agle stage me dekhoge.
- "Ye bhi print karo ki kitne students is rank ko share karte hain." Usi scan me `marks == mine` gino.

**Reflection naye idea ko purane se jodta hai: ek query do aise loops hai jo tum pehle se jaante ho, ek linear search jo kuch match na ho to `-1` lautata hai, aur strict `>` ke saath ek ginti; record bas ek student ki key, naam aur marks ko saath rakhta hai.**
