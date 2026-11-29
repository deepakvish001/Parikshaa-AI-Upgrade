## Samasya

**Ek line me numbers aate hain jab tak 0 na aaye. Koi nahi batata ki kitne hain. Print karo ki 0 se pehle kitne numbers aaye, aur phir wo numbers aakhri se pehle tak.**

```text
Input                  Output
8 -15 42 7 -3 11 0     6
                       11 -3 7 42 -15 8
```

0 se pehle chhe entries aati hain. Aakhri entry `11` sabse pehle print hoti hai. 0 sirf ant ka marker hai: na gina jaata hai, na print hota hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal sab kuch badal deta hai: "Kya ginti di gayi hai?" Jawab hai nahi, aur yahi tay karta hai ki hum kaunsi list lenge.

Chalo statement ko uske **key hisson** me todte hain:

- Input **numbers ki ek line** hai, aur **aakhri number 0** hai.
- 0 ek **marker** hai, entry nahi. Ye **gina nahi jaata** aur **print nahi hota**.
- **Ginti di nahi gayi**. Wo hume tabhi pata chalti hai jab 0 tak pahunchte hain.
- Hum **do lines** print karte hain: ginti, phir entries **aakhri se pehli tak**.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<long long> readUntilZero() {
    // read until 0, return the numbers before it
}

vector<long long> reversedList(const vector<long long>& v) {
    // return a new list: v from the last to the first
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki har function se kya bahar aata hai: ek list jiska size shuru me hume pata nahi tha.

### Entries ke baare me sawaal

- Kya ginti di gayi hai? **Nahi.**
- Kya ek bhi entry na ho, aisa ho sakta hai? **Haan**: input sirf `0` ho sakta hai.
- Zyada se zyada kitni entries? **10^5.**
- Kya entry negative ho sakti hai? **Haan**: bahar diya gaya paisa.
- Kya entry 0 ho sakti hai? **Nahi.** Sirf marker 0 hai.
- Kitni badi? **-10^9 se 10^9 tak**, isliye C++ me `long long` aur Java me `long` lete hain.

> **Note:** "Zyada se zyada kitne?" tab bhi zaroori hai jab ginti nahi di gayi. "1000 to kaafi honge" jaisa andaaza ek asli bug hai: hamare tests me 10^5 tak entries hain.

### Output ke baare me sawaal

- Line 1 ginti hai. Line 2 ulti list hai.
- Koi entry na ho to line 1 `0` hai aur line 2 **khaali** hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
8 -15 42 7 -3 11 0   ->  6 / 11 -3 7 42 -15 8
```

**Kyun ye example?** Ye ek normal din hai: chhe entries, dono sign, sab alag. Itna chhota hai ki haath se chala sakein.

```text
0   ->  0 / (empty line)
```

**Kyun ye example?** Ye khaali case hai. Marker pehle hi aa jaata hai, to list khaali rehti hai, aur hamara code phir bhi do lines print kare.

```text
5 0   ->  1 / 5
```

**Kyun ye example?** Ek entry. Agar hamara loop galti se 0 ko rakh le, to ginti 2 ho jaati hai aur list `0 5`, to ye chhota case bug turant dikha deta hai.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Hume **0 par rukna** hai, aur check number rakhne se **pehle** hona chahiye.
- Size sirf **aakhir me** pata chalta hai, isliye hume aisi list chahiye jo har baar ek se **badhe**.
- Saare numbers rakh lene ke **baad** ulta karna aasan hai: list ko aakhri box se box 0 tak padho.

### Brute force

Sabse seedha idea: poora input words me padho, dekho `0` kahan hai, aur wahan se kaat do.

```python
data = input().split()
k = data.index("0")
numbers = data[:k]
print(k)
print(" ".join(numbers[::-1]))
```

Ye sahi hai. Par ye wo hunar chhupa deta hai jo ye chapter sikhata hai. C++ ya Java me raw input par na `index` hai na `[::-1]`, aur kai inputs ko aasaani se "ek saath" padha nahi ja sakta. Hume list ek-ek entry karke banani hai.

### Optimal

Fixed array ko shuru karne se **pehle** apna size chahiye. Wo hamare paas nahi hai. **Dynamic array** ye masla hal karta hai: C++ me `vector<long long>`, Java me `ArrayList<Long>`. Ye khaali shuru hota hai aur `push_back` / `add` ant me ek aur value jod deta hai.

```cpp
vector<long long> v;
long long x;
while (cin >> x && x != 0) v.push_back(x);
```

Is loop ko dheere padho. `cin >> x` ek number padhta hai. `x != 0` `push_back` se **pehle** check hota hai, isliye marker kabhi `v` me nahi aata. Loop khatam hone par `v.size()` hi ginti hai.

Phir ulta, ek **nayi** list me:

```cpp
vector<long long> r;
for (int i = (int)v.size() - 1; i >= 0; i--) r.push_back(v[i]);
```

Chalo pehle example par haath se chalate hain. Padhne ke baad `v = [8, -15, 42, 7, -3, 11]` aur size `6` hai. Ab `i` `5` se shuru hota hai:

- `i = 5`: `v[5] = 11`, to `r = [11]`.
- `i = 4`: `v[4] = -3`, to `r = [11, -3]`.
- `i = 3`, `2`, `1`: hum `7`, `42`, `-15` jodte hain.
- `i = 0`: `v[0] = 8`, to `r = [11, -3, 7, 42, -15, 8]`. Phir `i = -1` aur loop ruk jaata hai.

> **Note:** C++ me `(int)v.size() - 1` likho. `size()` unsigned hai, isliye khaali vector par `v.size() - 1` `-1` nahi balki ek bahut bada number hai. Cast khaali case ko surakshit rakhta hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar likhte hain "number jod do, phir dekho kya wo 0 tha". `5 0` par isse `v = [5, 0]` milta hai, ginti `2`. **Seekh: jab marker input khatam karta hai, to pehle marker check karo aur baad me rakho.** Ek aur galat raasta hai `long long a[1000]`: chhote tests par chalta hai aur 5000 entries wale vyast din par toot jaata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya 0 jodne se **pehle** check hota hai? Haan.
- Kya reverse loop **box 0** tak pahunchta hai? Haan: ye tab tak chalta hai jab tak `i >= 0`.
- Kya khaali case surakshit hai? Haan: `r` khaali rehta hai aur line 2 khaali hai.
- Kya `long long` / `long` liya? Haan, kyunki entries 10^9 tak jaati hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par ulta karna kadam-kadam dekhte hain: `v` ka kaunsa box padha gaya aur wo `r` me kahan gaya.

[[visual:read-until-zero-dry-run]]

### Time complexity kya hai?

Har entry ek baar padhi jaati hai aur ek baar copy hoti hai, to time complexity `O(k)` hai, jahan `k` entries ki ginti hai. Vector ke ant me jodna **average me** tez hai, tab bhi jab wo andar se badhta hai.

### Space complexity kya hai?

`O(k)`: list `v` aur ulti list `r`.

### Dilchasp observations

- Ginti muft me mili: loop ke baad ye bas `v.size()` hai.
- Marker tay karta hai ki kab rukna hai, aur "check" aur "rakho" ka kram tay karta hai ki marker andar ghus jaaye ya nahi.
- Dynamic array se hum pehle padh sakte hain aur baad me tay kar sakte hain. Ulta karne ke liye saari values chahiye, isliye unhe rakhna padta hai.

### Aam galtiyan

- 0 ko rakh lena aur ek zyada ginti print karna.
- Andaaze ke size ka fixed array, jaise 1000. Java me ye `ArrayIndexOutOfBoundsException` deta hai; C++ me ye ant ke paar likhta hai aur nateeja anishchit hai.
- C++ me `(int)` cast ke bina `v.size() - 1`, jo khaali case tod deta hai.
- Koi entry na ho to khaali line 2 bhool jaana.

### Edge cases jo hamare tests jaanchte hain

Sirf marker, ek entry, sab barabar entries, sab negative entries, theek 1000 entries, 1001 entries, sabse badi aur sabse chhoti values, aur 10^5 tak entries wale lambe inputs.

### Interview follow-ups

- "Kya doosri list ke bina ulta print kar sakte ho?" Haan: `i` ko `size - 1` se `0` tak chalao aur seedha `v[i]` print karo.
- "Agar input 0 ki jagah file ke ant par khatam ho to?" `while (cin >> x)` lo: ant par padhna khud fail ho jaata hai.

**Reflection naye idea ko purane se jodta hai: reverse loop wahi hai jo humne fixed arrays par chalaya tha; sirf list bharne ka tareeka naya hai.**
