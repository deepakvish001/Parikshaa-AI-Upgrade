## Samasya

**Har pair `n k` ke liye `n, n − k, n − 2k, ...` print karo jab tak value 0 se badi ho, ek recursive function `countDown(n, k)` se.**

```text
Input      Output
3          10 7 4 1
10 3       12 8 4
12 4       5
5 5
```

10 se har ghante 3 ghatane par 7, 4, 1 milte hain; agli value −2 hoti, to line 1 par rukti hai. 12 se 4 ke kadam me hum 0 par pahunchte hain, aur 0 nahi likha jaata.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is samasya me ek sawaal, "aakhir me kya hota hai?", tay karta hai ki program rukega bhi ya nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **din** milte hain; har din ek pair `n k` hai.
- Hum `n` print karte hain, phir **`k` ghatate** rehte hain.
- Value **sirf tab print hoti hai jab 0 se badi ho**. 0 nahi, negative nahi.
- Har din ki readings **ek line** me, single spaces ke saath.
- Function `countDown` **recursive** hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
void countDown(long long n, long long k, string &line) {
    // base case: the tank is empty
    // otherwise: write n, then the rest
}
```

Har line abhi nahi pata. Par ye pata hai ki ye `line` me readings jodta hai, aur chhote `n` ke saath khud ko bulata hai.

### Input ke baare me sawaal

- Kya `k` hamesha kam se kam 1 hai? **Haan**. To har call me `n` sach me chhota hota hai.
- Kya `k` hamesha `n` ko divide karta hai? **Nahi**. Yahi main jaal hai.
- `n` aur `k` kitne bade ho sakte hain? **10^9 tak.** Hum `long long` / `long` lete hain taaki `n − k` aur bade numbers surakshit rahein.
- Ek line me kitni readings? **Zyada se zyada 5000**, to recursion zyada se zyada lagbhag 5000 frames gehri hai.

### Output ke baare me sawaal

- Kya pehli reading hamesha `n` hi hai? **Haan**, kyunki `n ≥ k ≥ 1` ka matlab 6 baje kuch paani hai.
- Kya line ke aakhir me space hai? **Nahi**.

> **Note:** "Kya `k` hamesha `n` ko divide karta hai?" maths ka sawaal lagta hai, par yahan ye base case ka sawaal hai. Agar hamesha karta, to values theek 0 par aatin. Aisa nahi hai, to base case ko un values ko pakadna hoga jo 0 ke **paar kood** jaati hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
5 5    ->  5
```

**Kyun ye example?** Ye sabse chhota hai: ek reading, phir tanki theek khaali.

```text
12 4   ->  12 8 4
```

**Kyun ye example?** `k`, `n` ko divide karta hai, to values theek 0 par khatam hoti hain. Ye jaanchta hai ki 0 nahi likha jaata.

```text
10 3   ->  10 7 4 1
```

**Kyun ye example?** `k`, `n` ko divide nahi karta, to 1 ke baad agli value −2 hai. Ye jaanchta hai ki program tab bhi rukta hai jab 0 kabhi nahi aata.

Haath se chalane ke liye hum `10 3` lenge: yahi wo case hai jahan laaparwaah base case toot jaata hai.

Kuch observations:

- `countDown(10, 3)` matlab "10 likho, phir `countDown(7, 3)` karo". Samasya me uski apni chhoti copy hai.
- Har call me value `k ≥ 1` se ghatti hai, to kabhi na kabhi `≤ 0` hogi hi.
- Readings call se **pehle** likhi jaati hain, kyunki pehli reading sabse badi hai.

### Brute force

Sabse seedha idea ek `while` loop hai:

```python
while n > 0:
    line.append(n)
    n -= k
```

Ye sahi hai. Loop ki condition `n > 0` dekho: ye pehle se recursion ka base case bata rahi hai.

### Optimal

Chalo **leap of faith** lete hain. Maan lo `countDown(n − k, k)` pehle se `n − k` se shuru hone wali saari readings likh deta hai. To `countDown(n, k)` ko bas pehle `n` likhna hai.

- **Base case:** `n <= 0`. Tanki khaali; kuch mat likho aur return karo.
- **Recursive case:** `n` likho, phir `countDown(n − k, k)` bulao.

```python
def count_down(n, k, line):
    if n <= 0:
        return
    line.append(n)
    count_down(n - k, k, line)
```

Chalo `10 3` par haath se chalate hain aur call stack banate hain:

```text
count_down(10, 3)  writes 10
  count_down(7, 3)  writes 7
    count_down(4, 3)  writes 4
      count_down(1, 3)  writes 1
        count_down(-2, 3)  base case: -2 <= 0, returns
```

Likhna neeche jaate waqt hota hai, to kram 10, 7, 4, 1 hai. Wapas upar aate waqt frames ke paas karne ko kuch nahi bachta aur wo bas return karte hain.

> **Note:** Base case `n <= 0` hai, `n == 0` nahi. Pehla dono ant pakadta hai: theek 0 par aana (`12 4`) aur uske paar koodna (`10 3`).

Ek galat raasta jo dekhna chahiye: base case `n == 0` likh do, kyunki "0 par tanki khaali hai".

```python
def count_down(n, k, line):
    if n == 0:
        return
    line.append(n)
    count_down(n - k, k, line)
```

`12 4` ke liye ye chalta hai. `10 3` ke liye ye 10, 7, 4, 1, −2, −5, −8, ... chalta hai aur kabhi 0 se nahi milta. Har call ek frame jodti hai, stack bhar jaata hai, aur program stack overflow se crash hota hai. **Seekh: base case ko har us tareeke ko dhakna chahiye jisse input chhota ho sakta hai, sirf usko nahi jiski tum ummeed karte ho.** Ulti galti, `n < 0`, samay par rukti hai par jab `k`, `n` ko divide kare tab ek extra `0` likh deti hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case 0 ke **neeche** ki values pakadta hai, sirf 0 nahi? Haan, `n <= 0`.
- Kya har call chhoti hoti hai? Haan, `k ≥ 1` se.
- Kya `n` call se **pehle** likha jaata hai? Haan, to sabse badi reading pehle.
- Kya readings single spaces se alag hain, aur aakhir me space nahi? Hum space sirf us reading se pehle jodte hain jo pehli nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: neeche jaate waqt har reading, aur wo base case jo ise rokta hai.

[[visual:count-down-dry-run]]

### Time complexity kya hai?

Har reading ke liye ek call aur ek base call: `⌈n / k⌉ + 1` calls, number likhne ke alawa har ek `O(1)`. Time complexity har din `O(n / k)` hai, aur kul milakar zyada se zyada 50,000 readings.

### Space complexity kya hai?

Sabse gehri jagah par stack me `⌈n / k⌉ + 1` frames hote hain, to `O(n / k)`, yahan zyada se zyada lagbhag 5000.

### Dilchasp observations

- Readings ki ginti `⌈n / k⌉` hai: `10 3` ke liye 4, `12 4` ke liye 3.
- Kaam call se **pehle** hota hai, to wapas aate waqt frames ke paas kuch nahi bachta. Is tarah ka recursion loop me badalna aasan hai.
- `==` ki jagah `<=` likha base case ek character hai, aur yahi jawab aur crash ka farq hai.

### Aam galtiyan

- Base case `n == 0`: jab `k`, `n` ko divide na kare to kabhi nahi rukta.
- Base case `n < 0`: jab `k`, `n` ko divide kare to extra `0` likhta hai.
- Aakhri reading ke baad space.
- `n` aur `k` ke liye `int` lena "kyunki aa jaate hain": yahan aate hain, par `long long` limits badhne par bhi `n − k` ko surakshit rakhta hai.

### Edge cases jo hamare tests jaanchte hain

`k = n` (ek reading), `k = 1` (5000 readings), `k` jo `n` ko divide kare aur jo na kare, 10^9 tak values, aur ek test me 1000 din.

### Interview follow-ups

- "Readings ko sabse chhoti se sabse badi tak print karo." Likhne ko call ke baad le jao.
- "Bina print kiye batao kitni readings hain." Base case me `0` lautao aur warna `1 + countDown(n − k, k)`.

**Reflection naye idea ko purane se jodta hai: loop ki condition `while n > 0` aur base case `if n <= 0: return` ek hi jaanch hain, ulti taraf se likhi hui.**
