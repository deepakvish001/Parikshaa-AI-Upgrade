## Samasya

**Hume `n` students milte hain, har ek ek record "name house points", aur `h` houses. House 1 se `h` tak har house ke top scorer ka naam aur points print karne hain, tie par register me pehle wala, ya agar house me koi nahi to `NONE`.**

```text
Input              Output
7 4                Isha 60
Kabir 2 45         Dev 72
Isha 1 60          NONE
Dev 2 72           Tara 60
Tara 4 60
Neel 1 60
Ritu 2 72
Om 4 15
```

House 1 me Isha aur Neel hain, dono ke 60, aur Isha pehle aati hai. House 2 me Dev aur Ritu 72 par barabar hain, aur Dev pehle aata hai. House 3 me koi nahi, isliye wo `NONE` print karta hai. House 4 me Tara 60 aur Om 15 hain.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Ye revision set ka aakhri problem hai, aur isme ek saath **do** auzaar lagte hain. Isiliye ye L1 problem hai. Jab statement me kai chhote niyam hon, to auzaar chunne se pehle har niyam likh lo; jo niyam chhoot jaata hai, wo galat jawab ban kar wapas aata hai.

Chalo statement ko uske **key parts** me todte hain:

- Hume `n` **students** milte hain. Har ek ke **teen fields** hain: ek naam (text), ek house (chhota number) aur points (number). Ye saath rehte hain, isliye har student **ek record** hai.
- `h` **houses** hain, jinke number **1 se `h`** tak hain. Output me **theek `h` lines** hoti hain, har house ki ek, house ke kram me. Ye zaroori hai: lines ki ginti students ki ginti par nirbhar nahi karti.
- Har house ke liye hume **sabse zyada points** wala student chahiye. Hum **naam aur points** print karte hain, index nahi aur house bhi nahi.
- House ke andar **tie** par wo student jeet-ta hai jo **register me pehle** aata hai.
- Koi house **khaali** ho sakta hai. Tab uski line `NONE` hai.
- **0 points** wala student bhi asli student hai. Agar wo apne house me akela hai, to wahi uska top scorer hai.

Starter sirf dhaancha deta hai, to pehle poore program ki shakal likhte hain:

```cpp
struct Student {
    string name;
    int house;
    int points;
};

vector<int> topPerHouse(const vector<Student>& cls, int h) {
    // for each house k, the index of its top student, or -1 if it has none
}

int main() {
    // read n and h, read n records into cls
    // best = topPerHouse(cls, h)
    // for k = 1 .. h: print the record at best[k], or NONE
    return 0;
}
```

`topPerHouse` ke andar kya hai, ye abhi nahi pata. Par do baatein pata hain. Ye **indexes** lautata hai, naam nahi, kyunki index poore record ki taraf ishaara karta hai aur baad me hum koi bhi field print kar sakte hain. Aur ise "is house me koi nahi" kehne ka tareeka chahiye, jo `0` se `n - 1` tak ka index nahi keh sakta. Isliye hum `-1` use karenge.

### Students ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. `n` kam se kam 1 hai.
- Kitne students? **2·10^5 tak.**
- Kya do students ka naam ek ho sakta hai? **Haan**. Isliye student ko naam se kabhi nahi dhoondh sakte; uska **index** rakhna padega.
- Kya students house ya points ke kram me hain? **Nahi**. Koi bhi kram. Ye sorting se pehle ka revision set hai, aur hume uski zaroorat bhi nahi padegi.

### Houses ke baare me sawaal

- Kitne houses? **1000 tak.** Ek chhota number.
- Kya koi house khaali ho sakta hai? **Haan**. Ek ko chhod kar saare houses bhi khaali ho sakte hain.
- Kya har house number 1 se `h` ke beech hai? **Haan**. To use seedhe box number ki tarah use kar sakte hain.

### Points ke baare me sawaal

- Range? **0 se 10^4.** `int` kaafi hai; hum sirf compare karte hain, kabhi jodte nahi.
- Kya points 0 ho sakte hain? **Haan**. Ye ek lalchane wala idea khatam kar deta hai: "best points 0 se shuru karo aur `>` lagao". Jis house me sabke 0 hain, use kabhi top scorer nahi milega.

> **Note:** "Kya value zero ho sakti hai?" aur "Kya group khaali ho sakta hai?" programming ke sabse kaam ke do sawaal hain. Yahan dono ke jawab milkar hamare boxes ki shuruaati value tay karte hain: `0` asli score hai, isliye "abhi koi nahi" kuch aisa hona chahiye jo kisi student ke paas na ho, jaise index ke liye `-1`.

### Output ke baare me sawaal

- Theek `h` lines? **Haan**, har house ki ek, house 1 se house `h` tak.
- Line par kya hai? **Naam, ek space, points**, ya shabd `NONE`.
- Kya hamesha koi line `NONE` ke alawa hogi? **Haan**, kyunki `n ≥ 1`, par hume is baat ki zaroorat nahi.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
7 4
Kabir 2 45
Isha 1 60
Dev 2 72
Tara 4 60
Neel 1 60
Ritu 2 72
Om 4 15            ->  Isha 60 / Dev 72 / NONE / Tara 60
```

**Kyun ye example?** Isme house 1 me tie hai (60 aur 60), house 2 me ek kamzor pehle student ke baad top ke liye tie hai (45, phir 72 aur 72), beech me ek khaali house hai (3), aur ek house hai jahan pehla student hi top hai (4). Alag-alag houses ke students mile-jule hain, jaise asli register me.

```text
3 3
Asha 3 0
Bina 3 0
Chirag 1 5         ->  Chirag 5 / NONE / Asha 0
```

**Kyun ye example?** House 3 me sirf 0 points hain, aur uski top Asha hai. Jo code best points 0 se shuru karke "0 se zyada?" poochhta hai, wo house 3 me kabhi kisi ko nahi chunta.

```text
4 2
Top 1 100
Low 2 1
Mid 1 50
Mid 2 50           ->  Top 100 / Mid 50
```

**Kyun ye example?** Poore school ka sabse accha student house 1 me hai. House 2 ko use "udhaar" nahi lena chahiye: uska apna top doosra `Mid` hai, 50 ke saath. Ye ye bhi dikhata hai ki student ko naam se kyun nahi dhoondh sakte: do `Mid` hain, alag houses me.

```text
1 5
Solo 3 7           ->  NONE / NONE / Solo 7 / NONE / NONE
```

**Kyun ye example?** Zyadatar houses khaali hain. Output me phir bhi paanch lines hain, aur unme se chaar `NONE` hain.

Haath se chalane ke liye hum pehla example lenge. Saat students aur chaar houses har niyam ko kam se kam ek baar dikhate hain, aur ye abhi bhi dimaag me aa jaata hai.

Kuch observations:

- Ek house ka jawab sirf **usi** house ke students par nirbhar hai. Houses aapas me baat nahi karte.
- Ek house ke andar ye traversal chapter ka **max ke saath index** pattern hai, strict `>` ke saath taaki tie par pehla bana rahe.
- House numbers chhote hain, 1 se `h`. Jo chhota number kisi group ka naam ho, wo **har group ka ek box** ki taraf ishaara karta hai, bilkul waise jaise count array me har value ka ek box hota hai.
- Hume kam se kam `O(n)` time chahiye, kyunki register ka aakhri student bhi apne house ka top ho sakta hai.

### Brute force

Sabse seedha idea: ek baar me ek house. House `k` ke liye poore register par chalo aur house `k` ke students me sabse zyada points dhoondho. Phir dobara chalo aur house `k` ke us **pehle** student par ruko jiske utne points hain. Agar house `k` kabhi nahi aaya, to `NONE` print karo.

```python
for k in range(1, h + 1):
    top = -1
    for name, house, pts in students:
        if house == k and pts > top:
            top = pts
    if top == -1:
        print("NONE")
        continue
    for name, house, pts in students:
        if house == k and pts == top:
            print(name, pts)
            break
```

Chalo pehle example ke house 2 par jaanchte hain, index 0 se shuru karke. Pehli walk: Kabir 45 house 2 me hai, to `top = 45`. Isha nahi hai. Dev 72 house 2 me hai aur `72 > 45`, to `top = 72`. Tara nahi. Neel nahi. Ritu 72 house 2 me hai, par `72 > 72` false hai. Om nahi. To `top = 72`. Doosri walk: Kabir ke 45 hain, 72 nahi. Isha house 2 me nahi. Dev ke 72 hain: `Dev 72` print karo aur ruko. Sahi, aur tie Dev ko mila.

Dhyaan do ki `top` `-1` se shuru hota hai, `0` se nahi. Isiliye doosre example me 0 points wali Asha bhi gini jaati hai. "Koi nahi" wali value har asli score se neeche honi chahiye.

Ye sahi hai. Par kaam gino: `h` houses me se **har ek** ke liye saare `n` students par do walks. Ye `2 · n · h` kadam hain, aur seemaon par `2 · 2·10^5 · 1000 = 4·10^8`. Python ye 3 second me nahi kar sakta. Usse bura, lagbhag har kadam bekaar hai: har walk me zyadatar students kisi aur house ke hain aur unhe sirf chhodne ke liye dekha jaata hai.

Ye dheema kyun hai? House wala loop student wale loop ke **bahar** hai, isliye har student `2h` baar padha jaata hai. Chalo ise ulat dete hain: har student ko **ek baar** padho, aur student ko **apne house** ko update karne do.

### Optimal

Hum har house ka ek box rakhte hain: `best[k]` house `k` ke ab tak dekhe gaye top student ka **index** hai, ya `-1` jab tak house `k` me koi nahi. Array me `h + 1` boxes hain taaki house `k` seedhe box `k` use kare; box 0 kabhi use nahi hota.

Phir students par ek walk. House `k` ke student `i` ke liye:

1. Agar `best[k] == -1`, to ye house `k` ka pehla student hai: `best[k] = i`.
2. Warna, agar `points[i] > points[best[k]]`, to student `i` ab tak ke top ko hara deta hai: `best[k] = i`.
3. Warna kuch nahi badalta. Khaas taur par, **tie** par pehle wala student bana rehta hai.

Walk ke baad har house ki ek line: agar `best[k] == -1` to `NONE` print karo, warna index `best[k]` wale record ka naam aur points.

Records ise saaf bana dete hain. `best[k]` bas ek index hai, aur `cls[best[k]]` hume poora student deta hai: naam, house aur points ek saath. Hum kabhi teen alag "best name", "best points" aur "best house" arrays nahi rakhte jo aapas me bigad sakte hain.

```python
def top_per_house(cls, h):
    best = [-1] * (h + 1)
    for i in range(len(cls)):
        house = cls[i].house
        pts = cls[i].points
        if best[house] == -1 or pts > cls[best[house]].points:
            best[house] = i
    return best
```

`if` ke andar ka kram maayne rakhta hai. `best[house] == -1` **pehle** jaancha jaata hai, aur `or` true milte hi ruk jaata hai, isliye hum kabhi `cls[-1]` nahi padhte. Python me `cls[-1]` chupchaap aakhri student de deta; C++ me ye vector ke bahar padhna hai. Dono bugs hain, aur do tests ka ye kram unse bachata hai.

Chalo pehle example par haath se chalate hain, index 0 se shuru karke. Shuru me boxes 0 se 4 ke liye `best = [-1, -1, -1, -1, -1]`.

- `i = 0`, Kabir, house 2, 45: `best[2] == -1`, to `best[2] = 0`.
- `i = 1`, Isha, house 1, 60: `best[1] == -1`, to `best[1] = 1`.
- `i = 2`, Dev, house 2, 72: `best[2] = 0`, aur `72 > 45` (Kabir), to `best[2] = 2`.
- `i = 3`, Tara, house 4, 60: `best[4] == -1`, to `best[4] = 3`.
- `i = 4`, Neel, house 1, 60: `best[1] = 1`, aur `60 > 60` (Isha) false hai. Koi badlav nahi.
- `i = 5`, Ritu, house 2, 72: `best[2] = 2`, aur `72 > 72` (Dev) false hai. Koi badlav nahi.
- `i = 6`, Om, house 4, 15: `best[4] = 3`, aur `15 > 60` (Tara) false hai. Koi badlav nahi.

Ab `best = [-1, 1, 2, -1, 3]`. House 1: index 1, Isha 60. House 2: index 2, Dev 72. House 3: `-1`, `NONE`. House 4: index 3, Tara 60. Yahi expected output hai.

Baaki examples bhi jaldi se jaanch lete hain. Doosra example: Asha (index 0) `best[3]` bharti hai kyunki box `-1` tha; Bina ka `0 > 0` false hai; Chirag `best[1]` bharta hai. Box 2 `-1` hi rehta hai. Output `Chirag 5`, `NONE`, `Asha 0`. Teesra example: Top `best[1]` bharta hai, Low `best[2]` bharta hai, pehla `Mid` house 1 me Top se haarta hai, aur doosra `Mid` house 2 me Low ko harata hai (`50 > 1`). Output `Top 100`, `Mid 50`. Dono houses ne kabhi ek doosre ke boxes ko nahi chhua.

> **Note:** Apne plan ko har example par chalana, sirf chune hue par nahi, ek minute leta hai aur zyadatar bugs ko paida hone se pehle pakad leta hai. Ye yaad rakhne me bhi madad karta hai: ek hal ko khud ko do baar, alag inputs par, samjhana use agle test tak yaad rakhne ke sabse pakke tareekon me se ek hai.

#### Teen galat mod

Inme se har ek asli aadat hai, to chalo dekhte hain ki ye theek kya todte hain.

- **`>` ki jagah `>=`.** `>=` ke saath Neel ka `60 >= 60` house 1 ko Isha se chheen leta hai, aur Ritu ka `72 >= 72` house 2 ko Dev se. Output `Neel 60`, `Ritu 72`, `NONE`, `Tara 60` ban jaata hai. **Seekh: strict `>` pehle ko rakhta hai; `>=` aakhri ko.**
- **`NONE` bhoolna.** Ek aam version do arrays rakhta hai, best name `""` se aur best points `-1` se shuru, aur har house ke liye dono print karta hai. Code saaf dikhta hai, aur har bhara house sahi hai. Par house 3 apni shuruaati values print karta hai: khaali naam, ek space aur `-1`. **Seekh: jo group khaali ho sakta hai, uske liye output me apni branch chahiye, aur shuruaati value ek nishaan hai, jawab nahi.**
- **Saare houses ke liye ek best.** Ek aur version houses ka loop bahar aur students ka andar rakhta hai (brute force jaisa), par `best` ko house loop se pehle **ek baar** declare karta hai. House 1 Isha par khatam hota hai. House 2 Isha ke 60 se shuru hota hai, Dev ke 72 paata hai, aur kismat se sahi hai. House 3 me koi student nahi, par `best` abhi bhi Dev hai, isliye wo `NONE` ki jagah `Dev 72` print karta hai. House 4: Tara ke 60 Dev ke 72 ko nahi harate, isliye wo phir `Dev 72` print karta hai, doosre house ka student. **Seekh: har group ka ek jawab matlab har group ka ek box. Jo cheez ek group ki hai, use us group ke liye naye sire se shuru hona chahiye.**

#### Index kyun, copy kyun nahi?

Har box me index ki jagah best record ki copy bhi rakh sakte the. Wo bhi chalta, par index chhota hai aur uske paas "koi nahi" ki apni value hai, `-1`. Java me `Student` ka array isi kaam ke liye `null` se bhara shuru hota, aur `null` se `.points` padhna crash hai. `-1` wala `int` array khaali case ko ek comparison me dikha deta hai.

#### Recap

1. Har student ek record hai: C++ me `struct Student`, Java me constructor ke saath `static class`.
2. Har house ka ek box, `best[1..h]`, shuru me sab `-1`.
3. Ek walk: `best[k] == -1 || points[i] > points[best[k]]` → `best[k] = i`. `-1` pehle jaancho.
4. Har house ki ek line: `-1` ke liye `NONE`, warna record ka naam aur points.

Pseudocode me:

```text
best[0..h] = -1
for i = 0 .. n-1:
    k = cls[i].house
    if best[k] == -1 or cls[i].points > cls[best[k]].points:
        best[k] = i
for k = 1 .. h:
    print NONE if best[k] == -1 else cls[best[k]].name, cls[best[k]].points
```

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har student **ek record** me padha gaya, naam text ki tarah? Haan.
- Kya `best` me `h + 1` boxes hain, taaki box `h` maujood ho? Haan.
- Kya har box `-1` se shuru hota hai, `0` se nahi? Haan. Index 0 ek asli student hai.
- Kya `cls[best[k]]` padhne se **pehle** `best[k] == -1` jaancha gaya? Haan, `||` me wo pehle aata hai.
- Kya comparison strict `>` hai? Haan.
- Kya theek `h` output lines hain, khaali houses ke liye `NONE`? Haan.
- Kya output ek baar banakar aakhir me print hota hai, taaki `2·10^5` records tez rahein? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har student apne house ke box se compare hota hai, aur phir har house apni line print karta hai.

[[visual:house-top-dry-run]]

### Time complexity kya hai?

Walk har student par `O(1)` kaam karti hai, aur output har house par `O(1)`, isliye Time complexity `O(n + h)` hai. Input padhna bhi `O(n)` hai. Brute force `O(n · h)` tha.

### Space complexity kya hai?

Records ke liye `O(n)` aur boxes ke liye `O(h)`. Records chahiye kyunki house ka top koi bhi ho sakta hai, aur aakhir me hum uska naam print karte hain.

### Dilchasp observations

- Brute force me group ka loop bahar tha aur har student `2h` baar padha jaata tha. Loops ulatne se (har student apne group par jaata hai) ek walk mili. Ye "loops badlo" wali tarkeeb kai dheeme group problems ko tez bana deti hai.
- Har house ka box naye kaam me count array wala idea hai: ginti ki jagah har box rakhta hai ki **kaun best hai**.
- `-1` ek **sentinel** hai: aisi value jo kisi asli jawab ki nahi ho sakti. Ise "abhi koi nahi" ke liye use karne se khaali group aur pehle student wale case ek hi test me aa jaate hain.
- Naam ki jagah index rakhne se poora record pahunch me rehta hai, aur naam dohrane par bhi sahi rehta hai.

### Aam galtiyan

- `>` ki jagah `>=`, jo tie par aakhri ko rakhta hai.
- Khaali house ko `NONE` ki jagah uski shuruaati values se print karna.
- Saare houses ke liye ek `best`.
- Best points 0 se shuru karna, jisse wo house khaali dikhta hai jahan sabke 0 points hain.
- `best[k] == -1` jaanchne se pehle `cls[best[k]]` padhna.

### Hamare tests kin edge cases ko jaanchte hain

Ek student, pehla house khaali, chaar-tarfa tie, sab 0 points par, har student apne se pehle wale ko harata hai, bhare houses ke beech khaali houses, school ka best kisi aur house me, dohraye naam, 10 letters ka sabse lamba naam aur sabse bade points `10000`, sirf ek house, aur `1000` houses par `45000` students ki lists jinme bahut ties aur bahut khaali houses hain.

### Interview follow-ups

- "Ye bhi print karo ki har house me kitne students hain." Usi walk me ek count array `cnt[k]++` jodo.
- "Har house ke top do print karo." Har house ke do indexes rakho, traversal ka runner-up pattern, wahi tie niyam ke saath.
- "House numbers `10^9` tak jaate hain." Tab har house ka box fit nahi hota; uske liye map chahiye, jo aage ke stage me aata hai.

### Related problems

`class-topper-record` records ki list ka best index rakhta hai; `tallest-in-each-column` har column ka best dhoondhta hai; `warehouse-restock` har id ka ek box rakhta hai aur use reset karta hai.

**Reflection naye idea ko purane se jodta hai: har house ka top scorer max-ke-saath-index pattern hai, har group ke liye ek baar chalaya hua, count array jaisa har group ka ek box.**
