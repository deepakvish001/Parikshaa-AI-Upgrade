## Samasya

**Ek school 0 se 100 tak ke marks ko ek grade letter me badalta hai. Har student ka grade print karo, aur iske liye function `gradeOf(marks)` likho jo ek character lautata hai.**

```text
Input   Output
5       A
92      B
75      C
74      D
40      F
39
```

92 A band ke bilkul andar hai. 75 sabse kam marks hain jin par abhi bhi B milta hai, jabki 74 thode se chook jaata hai aur use C milta hai. 40 sabse kam D hai, aur 39 ko F milta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal band ke kinaaron ka hai: 90 A hai ya B? Ek galat jawab har us student ka output badal deta hai jo theek kinaare par baitha hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **students** milte hain, har line me ek ke marks.
- Har mark **0 se 100 tak ka poora number** hai.
- **Paanch bands** hain, aur har mark **theek ek** band me aata hai:

| Marks | Grade |
|---|---|
| 90 se 100 | A |
| 75 se 89 | B |
| 60 se 74 | C |
| 40 se 59 | D |
| 0 se 39 | F |

- Band ke dono kinaare band ke **andar** hain. 90 A hai aur 89 B hai.
- Hum **sirf letter** print karte hain, har line me ek.
- Samasya **ek function** maangti hai, `gradeOf`, jo marks leta hai aur ek letter wapas deta hai. Students wala loop `main` me hi rehta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
char gradeOf(int marks) {
    // return 'A', 'B', 'C', 'D' or 'F'
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek poora number), bahar kya aata hai (ek character), aur `main` har student ke liye ise ek baar bulayega.

### Marks ke baare me sawaal

- Kya marks negative ho sakte hain? **Nahi**. Sabse kam mark 0 hai.
- Kya marks 100 se zyada ho sakte hain? **Nahi**.
- Kya marks me dashamlav ho sakta hai, jaise 89.5? **Nahi**. Ye poore numbers hain, isliye `int` kaafi hai.
- Kitne students? **5·10^4 tak**, isliye har student ke liye ek tez faisla chahiye.

### Output ke baare me sawaal

- Kya letter capital me hai? **Haan**: `A`, `B`, `C`, `D` ya `F`.
- Kya koi grade `E` hai? **Nahi**. School use chhod deta hai, isliye `D` ke baad seedha `F` aata hai.
- Har student ke liye ek line, input ke kram me.

> **Note:** "Kya kinaara band ke andar hai?" chhota sa sawaal lagta hai. Is samasya me yahi lagbhag poori samasya hai. Aage jo bhi bug dekhenge, wo kinaare ka hi bug hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
92   ->  A
```

**Kyun ye example?** Ye aasan case hai: mark A band ke beech me hai, har kinaare se door, to koi bhi samajhdaar code ise sahi kar dega.

```text
75   ->  B
74   ->  C
```

**Kyun ye example?** Ye do marks ek hi kinaare ke dono taraf hain. Agar code dono sahi de, to B aur C ke beech ka kinaara sahi hai.

```text
100  ->  A
0    ->  F
```

**Kyun ye example?** Ye poori range ke do sire hain. Jo code bhool jaata hai ki 100 allowed hai, ya 0 allowed hai, wo yahin tootta hai.

Kuch observations:

- Bands ek doosre par **chadhte nahi** aur beech me **koi khaali jagah nahi** chhodte. 0 se 100 tak har mark ka theek ek letter hai.
- To asli kaam bas ye dhoondhna hai ki mark **kis band** me hai.
- Sirf 5 bands hain, to har student ke liye zyada se zyada 4 tulna chahiye. Ye constant kaam hai.

### Brute force

Sabse seedha idea: table ko code me utaar do. Har band ke liye uske dono kinaare jaancho:

```python
def grade_of(marks):
    if 90 <= marks <= 100:
        return "A"
    if 75 <= marks <= 89:
        return "B"
    if 60 <= marks <= 74:
        return "C"
    if 40 <= marks <= 59:
        return "D"
    return "F"
```

Ye sahi hai, aur kyunki har check me dono kinaare hain, checks ka kram zaroori nahi. Par humne har kinaara do baar likha: 89 aur 90, 74 aur 75, aur aage bhi. Har copy galat number type karne ka ek aur mauka hai. Pehli line me 100 ki jagah 99 likh do, aur class ke topper ko F mil jaayega.

### Optimal

Chalo bands ke kram ka faayda uthaate hain. Agar hum **upar wale band se neeche** ki taraf jaanchein, to kisi check tak pahunchte waqt hume pehle se pata hai ki mark upar ke har band se neeche hai. Isliye har band ko sirf apna **neeche ka kinaara** chahiye:

```python
def grade_of(marks):
    if marks >= 90:
        return "A"
    if marks >= 75:
        return "B"
    if marks >= 60:
        return "C"
    if marks >= 40:
        return "D"
    return "F"
```

**Key insight: `return` function ko khatam kar deta hai. Jaise hi koi check true hua, baad ke checks chalte hi nahi, isliye har baad wala check maan sakta hai ki "mark upar ke bands se neeche hai".** Har kinaara sirf ek baar aata hai, aur galat likhne ke liye koi upar ka kinaara bacha hi nahi.

Chalo 74 par haath se chalate hain, pehle check se shuru karke:

- `74 >= 90`? Nahi. Aage chalo.
- `74 >= 75`? Nahi. Aage chalo.
- `74 >= 60`? Haan. `C` lautao. Function yahin ruk jaata hai, aur `74 >= 40` kabhi poocha hi nahi jaata.

Aur 75 par: `75 >= 90` nahi hai, `75 >= 75` **haan** hai, to hum `B` lautate hain. `>=` ka `=` hi 75 ko B band ke andar rakhta hai.

> **Note:** `return` ka peecha karo. Ye sirf value wapas nahi deta; ye usi pal function se bahar bhi nikal jaata hai. Isiliye yahan `if` lines ka kram zaroori hai.

Ek galat raasta jo dekhna chahiye: `>=` ki jagah `>` likh do. Tab 90 par sawaal hota hai `90 > 90`, jo false hai, aur topper ko B mil jaata hai. 75, 60 aur 40 bhi isi tarah galat hote hain, aur baaki har mark sahi rehta hai. **Seekh: kinaare ka bug random tests se chhup jaata hai. Kinaare ko aur uske dono padosiyon ko khud test karo.**

Doosra galat raasta: unhi `>=` lines ke saath bands ko **neeche se upar** jaancho. Tab `marks >= 40` sabse pehle aata hai aur 40 se 100 tak har mark pakad leta hai, to lagbhag sabko D milta hai. **Seekh: jab har check me sirf ek kinaara ho, to checks ka kram bhi logic ka hissa hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `gradeOf` **har raaste** par letter lautata hai? Haan: chaar `return` lines `if` ke andar, aur 40 se neeche sab ke liye aakhri `return 'F'`.
- Kya checks upar ke band se neeche ke band ki taraf hain? Haan: 90, 75, 60, 40.
- Kya har check `>=` hai, `>` nahi? Haan.
- Kya saare `t` students ke liye har line me ek letter print hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam kinaaron ke baare me sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har padha gaya mark, `gradeOf` ka lautaya hua letter, aur kya print hua.

[[visual:report-card-dry-run]]

### Time complexity kya hai?

Har student ke liye zyada se zyada 4 tulna, to har student `O(1)` hai aur kul time complexity `O(t)` hai.

### Space complexity kya hai?

Logic ke liye `O(1)` extra. Hum output ka text rakhte hain, jo `O(t)` characters hai.

### Dilchasp observations

- `if` lines ka kram bhi jaankari rakhta hai. Pehle ki `return` lines ki wajah se check `marks >= 60` ka asli matlab hai "60 se 74".
- Code me kam numbers matlab typo ki kam jagah. Optimal version me 4 numbers hain; brute force me 8.
- `gradeOf` ko students, loops ya input ke baare me kuch nahi pata. Ye ek hi kaam karta hai, isliye hum ise akele kuch marks se test kar sakte hain.

### Aam galtiyan

- `>=` ki jagah `>`: theek 90, 75, 60 aur 40 par galat.
- Neeche ke band se upar ki taraf jaanchna: lagbhag har mark D ban jaata hai.
- A band ko 90 se 99 likhna: poore 100 wala student F me gir jaata hai.
- C++ ya Java me aakhri `return` bhool jaana. Java compile hi nahi karega; C++ compile ho sakta hai aur 40 se kam marks par kachra print kar sakta hai.

### Edge cases jo hamare tests jaanchte hain

Har kinaara (90, 75, 60, 40) aur uske dono padosi, dono sire 0 aur 100, ek akela student, aisi class jisme sabke poore marks hain, aur 50,000 students wale lambe input jinme sirf kinaare wale marks hain.

### Interview follow-ups

- "Agar school har saal bands badal de to?" Neeche ke kinaare ek list me rakho, `[90, 75, 60, 40]`, saath me unke letters, aur list par upar se loop chalao.
- "Agar marks 89.5 bhi ho sakte hon to?" Pehle tay karo ki 89.5 upar round hota hai ya nahi, phir wo niyam `gradeOf` me likho.

**Reflection naye idea ko purane se jodta hai: function ke andar upar se jaanchi gayi `if` chain wahi if-else seedhi hai jo tumne S1 me likhi thi, bas ab uska ek naam hai aur wo dobara use ho sakti hai.**
