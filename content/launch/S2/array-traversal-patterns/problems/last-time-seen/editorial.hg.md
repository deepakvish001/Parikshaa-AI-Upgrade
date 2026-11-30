## Samasya

**Hume samay ke kram me `n` camera readings aur `q` vehicle codes milte hain. Har code ke liye hume uski aakhri reading ki 1-based position lautani hai, ya `-1` agar wo kabhi nahi aata, function `lastPosition(a, x)` ke saath.**

```text
Input                 Output
6 3                   5
4 9 4 7 9 4           6
9 4 2                 -1
```

Code `9` positions `2` aur `5` par padha gaya, to aakhri baar `5` hai. Code `4` aakhri baar position `6` par padha gaya. Code `2` kabhi nahi padha gaya, isliye hum `-1` print karte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Pehla ya aakhri?" aur "0 se ya 1 se?" ye do sawaal poori samasya tay karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **readings** milti hain, usi kram me jisme camera ne li, aur `q` **sawaal**.
- Har sawaal ek code `x` hai. Hum har sawaal ka jawab **alag se** dete hain.
- Hume `x` ke barabar **aakhri** reading chahiye, pehli nahi.
- Jawab ek **1 se gini position** hai. Agar `x` nahi hai, to jawab **`-1`** hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int lastPosition(const vector<int>& a, int x) {
    // walk the readings, find the last box equal to x
    // return its position (from 1), or -1
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (readings aur ek code), bahar kya aata hai (ek number), aur jawab ke do roop: `1` se `n` tak ki position, ya `-1`.

### Readings ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam 1 reading hoti hai.
- Kitni lambi ho sakti hai? **2000 readings tak.**
- Kya code dohra sakta hai? **Haan**, aur yahi to baat hai: ek gaadi kai baar guzar sakti hai.
- Code kitna bada hai? **1 se 10^9 tak.** `int` kaafi hai; hum codes sirf compare karte hain.

### Jawab ke baare me sawaal

- Agar code teen baar aaye, to kaunsa? **Aakhri**, jo ant ke sabse paas hai.
- Position 0 se gini jaati hai ya 1 se? **1 se.**
- Agar code kabhi na aaye to? **`-1` print karo.** Ye kabhi asli position nahi ho sakta, isliye koi galatfehmi nahi hogi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 9 4 7 9 4,  x = 9   ->  5
```

**Kyun ye example?** Code `9` do baar aata hai. Jo search pehle match par ruk jaaye wo `2` print karega, isliye ye example "pehla" aur "aakhri" ka fark dikhata hai.

```text
3 1 2 2 2,  x = 3     ->  1
```

**Kyun ye example?** Akela match bilkul pehli reading hai. Peeche se chalne wale walk ko box `0` tak poora jaana padega aur tab bhi use dhoondhna hoga.

```text
10 20 30,  x = 15     ->  -1
```

**Kyun ye example?** Code gayab hai. `-1` tabhi aana chahiye jab har box jaanch liya gaya ho.

Haath se chalane ke liye hum pehla sample lenge.

Kuch observations:

- Lesson wala linear search box `0` se chalta hai aur **pehle** match par rukta hai.
- Agar hum **peeche** se chalein, to jo pehla match milega wo list ka **aakhri** match hoga.
- Box `i` position `i + 1` hai.

### Brute force

Sabse seedha idea: poori list aage se chalo, aur jab bhi koi box match kare, uski position yaad rakho. Ant me yaad rakhi position sabse nayi hogi.

```python
latest = -1
for pos in range(1, n + 1):
    if a[pos - 1] == x:
        latest = pos
print(latest)
```

Ye sahi hai, aur `latest` ko `-1` se shuru karne par gayab wala case muft me sambhal jaata hai. Par ye hamesha saare `n` box jaanchta hai, chahe aakhri box hi match kar raha ho.

### Optimal

**Peeche se** chalo: `i` `n - 1` se shuru hota hai aur `0` tak neeche jaata hai. Jaise hi `a[i] == x` ho, `i + 1` return karo. Agar loop khatam ho jaaye, to koi box match nahi hua, isliye loop ke **baad** `-1` return karo.

```python
def last_position(a, x):
    for i in range(len(a) - 1, -1, -1):
        if a[i] == x:
            return i + 1
    return -1
```

Chalo ise `4 9 4 7 9 4` par haath se chalate hain, aakhri box se shuru karke.

Code `9`:

- `i = 5`: `a[5] = 4`, `9` nahi. Aage chalo.
- `i = 4`: `a[4] = 9`. Match. `4 + 1 = 5` return karo.

Code `4`:

- `i = 5`: `a[5] = 4`. Turant match. `6` return karo.

Code `2`:

- `i = 5, 4, 3, 2, 1, 0`: boxes me ulta padhne par `4 9 7 4 9 4` hai, aur koi bhi `2` nahi. Loop khatam hota hai, aur hum `-1` return karte hain.

Jawab `5`, `6` aur `-1` hain, yaani expected output.

Ek galat raasta jo dekhna chahiye: peeche se chalne ke baad bahut log `return i;` likhte hain. Code `9` ke liye ye `4` print karta hai, jo box number hai, position nahi. Doosri galti hai loop ke andar `else return -1;` likhna: code `9` ke liye loop sirf box `5` jaanchta hai, `4` dekhta hai, aur `-1` ke saath haar maan leta hai. **Seekh: tay karo kis sire se shuru karna hai, box ko position me ek hi baar badlo, aur `-1` loop ke baad rakho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `i` `n - 1` se shuru hota hai aur `i >= 0` tak chalta hai? Haan.
- Kya hum `i + 1` return karte hain, `i` nahi? Haan.
- Kya `return -1` loop ke baad hai, andar nahi? Haan.
- Kya harness har sawaal ke liye function ek baar bulata hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: walk jo bhi box jaanchta hai, aur kahan rukta hai.

[[visual:last-seen-dry-run]]

### Time complexity kya hai?

Ek sawaal zyada se zyada `n` box jaanchta hai, to time complexity har sawaal ke liye `O(n)` hai aur kul `O(n·q)`. `n` aur `q` `2000` tak hain, to zyada se zyada `4·10^6` checks: tez.

### Space complexity kya hai?

`O(1)` extra. Hum sirf index `i` rakhte hain.

### Dilchasp observations

- "Pehla" aur "aakhri" ek hi search hai jo alag siron se shuru hota hai.
- Brute force ko `latest = -1` se shuru karne par gayab wala case muft me milta hai; peeche wala walk use loop ke baad deta hai.
- Peeche se chalna jaldi ruk jaata hai jab code haal hi me dikha ho, jo toll plaza par aksar hota hai.

### Aam galtiyan

- Aage se chalkar pehle match par rukna, jo pehli baar deta hai, aakhri nahi.
- `i + 1` ki jagah `i` return karna.
- Loop ke andar `else return -1` likhna, jo ek box ke baad haar maan leta hai.

### Edge cases jo hamare tests jaanchte hain

Ek reading, mili aur nahi mili, har reading barabar, akela match pehle ya aakhri box par, wahi sawaal dobara, koi sawaal nahi mila, aur `2000` readings ke saath `2000` sawaal.

### Interview follow-ups

- "Pehli aur aakhri dono position lautao." Do walks, har sire se ek, ya ek walk jo pehla match aur sabse naya match dono yaad rakhe.
- "`10^5` readings par `10^5` sawaal hain." Tab `O(n·q)` bahut dheema hai; aage ke chapters sorting ke saath binary search, ya ek hash map use karte hain jo har code ki aakhri position rakhe.

**Reflection: wahi linear search "pehla" ya "aakhri" ka jawab sirf is baat se deta hai ki wo kahan se shuru hua, isliye shuru ka sira soch-samajh kar chuno.**
