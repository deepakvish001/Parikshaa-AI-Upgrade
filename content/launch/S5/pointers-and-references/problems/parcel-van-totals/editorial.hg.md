## Samasya

**Har train ke liye uski pehli van se shuru karo, couplings `nxt` ke peeche `0` tak chalo, aur vans ki ginti aur kul wazan `w` print karo. Total ko 64 bits chahiye.**

```text
Input                          Output
7 2                            3 4500
1200 500 3000 800 450 2500 1000    2 4000
6 0 0 1 3 0 3
4 7
```

Train 4 me van 4 (800), van 1 (1200), van 6 (2500) hain: 3 vans, 4500 gram. Train 7 me van 7 (1000), van 3 (3000) hain: 2 vans, 4000 gram. Vans 2 aur 5 spare hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal zaroori hain: "hum theek kya gin rahe hain?" aur "total kitna bada ho sakta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Har van ek **node** hai jiski value `w[i]` aur arrow `nxt[i]` hai; `0` **null** hai.
- Train wo chain hai jo uski **pehli van** se shuru hoti hai.
- Har train ke liye do numbers print karne hain: **vans ki ginti** aur **loads ka jod**.
- Hum **vans** (nodes) ginte hain, couplings (arrows) nahi.
- Jod `2^31 - 1` paar kar sakta hai, isliye wo **64-bit** hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
pair<int, long long> trainTotals(int head, const vector<long long>& w, const vector<int>& nxt) {
    // count = 0, total = 0
    // walk from head until 0, adding 1 and w[cur] at every van
}
```

Har line abhi nahi pata, par ye pata hai ki ye ek chain par chalta hai aur do numbers lautata hai.

### Input ke baare me sawaal

- Kya train ek van ki ho sakti hai? **Haan.**
- Kya do trains ek van share kar sakti hain? **Nahi.**
- Kya spare van kisi train me point kar sakti hai? **Haan**, aur hum usse kabhi shuru nahi karte.
- Ek van kitni bhaari hai? **10^9 gram tak.**
- Kitni vans? **30000 tak.**

### Output ke baare me sawaal

- Sabse bada total? **Lagbhag `3 · 10^13`**, `2147483647` se bahut upar.
- Sabse chhoti ginti? **1**, train me hamesha uski pehli van hoti hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
one van: w = [5], head = 1   ->  1 5
```

**Kyun ye example?** Sabse chhoti train. Pehli van gini jaati hai aur uska load juda jaata hai, bhale hi uska arrow turant `0` ho.

```text
w = [1000000000, 1000000000, 1000000000], nxt = [2, 3, 0], head = 1   ->  3 3000000000
```

**Kyun ye example?** Sirf 3 vans, aur total pehle hi `2147483647` paar kar jaata hai. `int` total yahan negative number print karta hai.

```text
first sample   ->  3 4500 and 2 4000
```

**Kyun ye example?** Ek pool me do trains, train me point karti spare vans, aur idhar-udhar koodte arrows. Har train ko phir se zero se shuru karna hai.

Kuch observations:

- Har train ek baar chali jaati hai, aur koi van do trains me nahi. To saari walks milkar zyada se zyada `n` vans chhooti hain.
- Ginti aur jod **ek hi pal** me badalte hain: jab hum ek asli van par khade hote hain.
- Dono numbers **har** train ke liye `0` se shuru hote hain, poore input ke liye ek baar nahi.

### Brute force

Sabse seedha idea har train ke liye do passes hai. Pehle chain par chalo aur van numbers ek list me jamaa karo. Phir jawab list ki lambai aur us par `w` ka jod hai.

```python
vans = []
cur = h
while cur != 0:
    vans.append(cur)
    cur = nxt[cur]
print(len(vans), sum(w[c] for c in vans))
```

Ye sahi hai aur kul mila kar ab bhi `O(n)` hai. Bas ek aisi list rakhta hai jo hume nahi chahiye. Yahi hamara `brute.py` hai.

### Optimal

Dono kaam ek walk me karo. `count` aur `total` rakho, is train ke liye dono `0` se shuru karo, aur har asli van par 1 aur `w[cur]` jodo.

```python
def train_totals(head, w, nxt):
    count = 0
    total = 0
    cur = head
    while cur != 0:
        count += 1
        total += w[cur]
        cur = nxt[cur]
    return count, total
```

Chalo pehle sample par, pehli train se, haath se chalate hain:

```text
train 4: count = 0, total = 0
  cur = 4   count = 1   total = 800     next nxt[4] = 1
  cur = 1   count = 2   total = 2000    next nxt[1] = 6
  cur = 6   count = 3   total = 4500    next nxt[6] = 0
  cur = 0   stop  ->  3 4500
train 7: count = 0, total = 0
  cur = 7   count = 1   total = 1000    next nxt[7] = 3
  cur = 3   count = 2   total = 4000    next nxt[3] = 0
  cur = 0   stop  ->  2 4000
```

> **Note:** Kyunki function har call par `count` aur `total` naye banata hai, doosri train pehli train ke numbers nahi dekh sakti. Kaam ko function me rakhna reset sahi karne ka sabse aasan tareeka hai.

Ek galat raasta jo dekhna chahiye: "couplings gino". `total = w[head]` aur `count = 0` se shuru karo, phir har baar agli van par jaate waqt 1 jodo. Jod sahi aata hai, par 3 vans wali train me 2 moves hain, to ginti 2 aati hai. **Seekh: loop likhne se pehle tay karo ki nodes gin rahe ho ya arrows. `L` nodes ki chain ke andar `L - 1` arrows hote hain.**

Doosra galat raasta `int total` hai. Hamare tests me `10^9` gram ki 3 vans wali trains hain, aur 30000 bhaari vans wali ek train. **Seekh: type chunne se pehle sabse badi value ko sabse badi ginti se guna karo.** Yahan `30000 · 10^9 = 3 · 10^13`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `count` 0 se shuru hota hai aur har **van** par ek baar badhta hai? Haan.
- Kya `total` `long long` / `long` hai? Haan. JavaScript ke numbers `2^53` tak exact hain, jo kaafi hai.
- Kya dono har train ke liye reset hote hain? Haan, wo function ke andar rehte hain.
- Kya loop `cur == 0` par rukta hai, aakhri van judne ke baad? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har train zero se shuru hoti hai, aur har van ginti me 1 aur total me apna wazan jodti hai.

[[visual:parcel-dry-run]]

### Time complexity kya hai?

Har van zyada se zyada ek train ki hai, to saari walks milkar `O(n)` steps leti hain. Input padhne ke saath, Time complexity `O(n + k)` hai.

### Space complexity kya hai?

Arrays ke liye `O(n)`; walk ko sirf `cur`, `count` aur `total` chahiye.

### Dilchasp observations

- Ye lesson ka "chalo aur gino" loop hai, andar ek line aur ke saath.
- Kyunki trains vans share nahi karti, `k` walks ka kharcha sab par ek walk jitna hai.
- Ginti bas saadhi chain walk ki lambai hai: "har node print karo" wala loop kitni values print karta.

### Aam galtiyan

- `int` total: 3 bhaari vans par overflow.
- Arrows ginna: har ginti 1 kam.
- Trains ke beech reset na karna: har baad wali train me pehle wali sab shaamil.
- `nxt[cur] == 0` par rukna: aakhri van dono numbers se kho jaati hai.

### Edge cases jo hamare tests jaanchte hain

Ek van wali trains, `10^9` gram vans wali trains jinka jod `2^31` paar karta hai, saari 30000 vans wali ek train, kai chhoti trains, trains me point karti spare vans, aur kisi bhi kram me di gayi trains.

### Interview follow-ups

- "Sabse bhaari train print karo." Trains par loop chalate waqt sabse achha total rakho.
- "Trains apni aakhri vans share kar sakti hain." Tab walks vans dohra sakti hain, aur kul kaam ab `O(n)` nahi rehta; har van ka jawab yaad rakhna madad karta hai.

**Reflection: chain walk bhi baaki loops jaisa ek loop hai. Poochho ki har node par kya badalta hai, har chain par kya naya shuru hota hai, aur result kitna bada ho sakta hai.**
