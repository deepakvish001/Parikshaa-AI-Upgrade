## Samasya

**Ek guest list me log records ki tarah hain: naam aur age. Sabse bade insaan ka naam print karo, phir sabse chhote ka, aur kisi bhi tie par pehla insaan lo. Ek function, `oldestAndYoungest`, ek hi pass me dono indexes dhoondhe.**

```text
Input          Output
5              Dadaji
Dadaji 78      Chotu
Riya 9
Papa 45
Chotu 4
Dadiji 78
```

Dadaji aur Dadiji dono `78` ke hain, aur Dadaji pehle aaye. Chotu, `4` saal ka, sabse chhota hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan key sawaal tie ke baare me hain, aur is baare me ki ek function do jawab kaise wapas de sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **log** milte hain, jis kram me wo pahunche.
- Har insaan **ek record** hai jisme do fields hain: `name` aur `age`.
- Hume **do jawab** chahiye: sabse bada aur sabse chhota. Dono **naam** hain.
- Tie par har jawab us umar wala **pehla** insaan hai.
- **Ek function** **dono indexes** wapas deta hai. Yahi naya hissa hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
struct Person {
    string name;
    int age;
};

void oldestAndYoungest(const vector<Person>& people, int& old, int& young) {
    // set old to the index of the oldest, young to the index of the youngest
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki do jawab bahar kaise aate hain. C++ function sirf ek value return kar sakta hai, isliye hum do `int&` parameters bhejte hain, jaise scope chapter me: function `old` aur `young` me jo likhta hai, wo bulane wale ke variables me pahunchta hai. Java me function ek chhota array `new int[]{old, young}` lautata hai, aur Python me jodi `old, young` lautata hai.

### List ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Kam se kam `1` insaan hota hai.
- Kya sirf ek insaan ho sakta hai? **Haan**. Tab wahi sabse bada aur sabse chhota dono hai.
- Kya umar dohra sakti hai? **Haan**, upar, neeche, ya har jagah.

### Umar ke baare me sawaal

- Range kya hai? **1 se 120 tak.**
- Kya sabse bada aur sabse chhota ek hi insaan ho sakta hai? **Haan**, jab sabki umar barabar ho.

> **Note:** Do jawab ka matlab aksar do jaal hota hai. Tie ka niyam **har** jawab ke liye alag se jaancho: yahan dono pehle insaan ko rakhte hain.

### Output ke baare me sawaal

- Do lines: sabse bade ka naam, phir sabse chhote ka naam.
- Ek hi naam dono lines par aa sakta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Pihu 3, Raghav 17, Sunita 42, Tara 90   ->  Tara, Pihu
```

**Kyun ye example?** Umar badhti jaati hai, isliye sabse chhota pehla hai aur sabse bada aakhri. `old` ko har kadam par hilna padta hai, jabki `young` kabhi nahi hilta.

```text
Zara 30, Amit 5, Bela 70, Chirag 5   ->  Bela, Amit
```

**Kyun ye example?** Sabse chhote ke liye do logon me tie hai. Strict `<` ke saath Amit (jo pehle aaya) rukna chahiye.

```text
Dadaji 78, Riya 9, Papa 45, Chotu 4, Dadiji 78   ->  Dadaji, Chotu
```

**Kyun ye example?** Sabse bade ke liye dono kinaron par tie, aur sabse chhota do baar badalta hai. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Dono jawabon ke liye **har** insaan chahiye, isliye sab par ek loop kam se kam zaroori hai.
- Dono jawab ek doosre par nirbhar nahi hain. Ek loop dono ko update kar sakta hai.
- Dono ko index `0` se shuru karna surakshit hai: kisi aur ko dekhne se pehle, pehla insaan hi ab tak ka sabse bada aur sabse chhota hai.

### Brute force

Seedha idea sabse badi aur sabse chhoti umar dhoondhta hai, phir har ek wala pehla insaan dhoondhta hai.

```python
top = max(ages)
low = min(ages)
old = ages.index(top)
young = ages.index(low)
```

Ye sahi hai. Par ye list ko chaar baar chalta hai, aur use umar ki ek alag list chahiye.

### Optimal

Chalo ise ek loop me **do chalte-hue best** ke saath karte hain:

```python
def oldest_and_youngest(people):
    old = 0
    young = 0
    for i in range(1, len(people)):
        age = people[i].age
        if age > people[old].age:
            old = i
        if age < people[young].age:
            young = i
    return old, young
```

Chalo teesre example par haath se chalate hain, index `0` se shuru karke:

- `old = 0`, `young = 0`: Dadaji, `78`.
- `i = 1`: Riya, `9`. Kya `9 > 78`? Nahi. Kya `9 < 78`? Haan. `young = 1`.
- `i = 2`: Papa, `45`. Kya `45 > 78`? Nahi. Kya `45 < 9`? Nahi.
- `i = 3`: Chotu, `4`. Kya `4 > 78`? Nahi. Kya `4 < 9`? Haan. `young = 3`.
- `i = 4`: Dadiji, `78`. Kya `78 > 78`? Nahi: tie Dadaji ko rakhta hai. Kya `78 < 4`? Nahi.
- Function `old = 0` aur `young = 3` wapas deta hai, isliye hum `Dadaji` aur `Chotu` print karte hain.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar oldest wala code copy karke youngest wala banate hain, aur sab kuch badalna bhool jaate hain. Ek chook hai `>=` aur `<=`, jo Dadaji ki jagah Dadiji par khatam hota hai. Doosri hai `{young, young}` lautana, jo sabse chhote ko do baar print karta hai. **Seekh: jab code ka koi hissa copy karo, to copy me har naam aur har chinh padho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya dono indexes `0` se shuru hote hain, aur `i` `1` se? Haan.
- Kya chinh strict hain, sabse bade ke liye `>` aur sabse chhote ke liye `<`? Haan.
- Kya dono jaanch do alag `if` hain? Haan. Har insaan ke liye har jawab ka apna sawaal hai.
- C++ me kya `old` aur `young` `int&` ki tarah bheje gaye? Haan, isliye bulane wala unhe dekhta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har insaan, aur `old` aur `young` kahan point karte hain.

[[visual:oldest-youngest-dry-run]]

### Time complexity kya hai?

Ek loop, har insaan par do tulna, isliye time complexity `O(n)` hai.

### Space complexity kya hai?

List `O(n)` leti hai. Search ko `O(1)` extra chahiye: `old`, `young` aur `i`.

### Dilchasp observations

- Do chalte-hue best ek loop me aa jaate hain. Har `if` apne jawab ka dhyan rakhta hai.
- Function do values wapas de sakta hai: C++ me `&` parameters se, Java me chhote array se, Python me jodi se.
- Jab sabki umar barabar ho, `old` aur `young` dono `0` par rukte hain, jo theek wahi hai jo tie ka niyam chahta hai.

### Aam galtiyan

- `>=` ya `<=` lagana, jisse tie aakhri insaan par khatam hota hai.
- Copy-paste ke baad ek hi index do baar lautana.
- C++ me `&` ke bina `int old, int young` likhna: function apni copies badalta hai, aur bulane wale ke paas kachra hi rehta hai.
- `young` ko index `0` ki jagah age `0` se shuru karna: koi umar `0` se kam nahi, isliye sabse chhota kabhi milta hi nahi.

### Edge cases jo hamare tests jaanchte hain

Ek insaan, sabki umar barabar, badhti umar, ghatti umar, sabse chhote ke liye tie, aakhir me sabse bade ke liye tie, umar `1` aur `120`, `20` letters wale naam, aur `2·10^4` log.

### Interview follow-ups

- "Dono ke beech umar ka antar bhi print karo." Wo `people[old].age - people[young].age` hai, kabhi negative nahi.
- "Doosra sabse bada bhi dhoondho." Ek teesra index rakho, aur tie ke baare me ek baar phir socho.

**Reflection naye idea ko purane se jodta hai: scope chapter wali min-aur-max jodi ab records par chalti hai, aur jo `&` parameters numbers badalte the, wo ab do indexes wapas laate hain.**
