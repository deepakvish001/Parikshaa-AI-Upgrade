## Samasya

**Ek array me `n` dino me se har din ka munafa hai. Har din ke liye running total print karo: din 1 se us din tak ka jod. Ek function `runningTotals(a)` likho jo array `r` lautaye jisme `r[i] = a[0] + ... + a[i]`, aur ise 10^5 dino ke liye tez rakho.**

```text
Input                       Output
6                           120 80 380 380 630 550
120 -40 300 0 250 -80
```

Din 1 ke baad total `120` hai. Din 2 me `40` ka nuksaan hua, to total `80` hai. Phir `80 + 300 = 380`, `380 + 0 = 380`, `380 + 250 = 630` aur `630 - 80 = 550`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is samasya ko do jawab tay karte hain: `n` kitna bada hai, aur total kitna bada ho sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` munafe milte hain aur hum unhe array `a` me rakhte hain. Din `d` index `d - 1` par hai.
- Har index `i` ke liye hume **ek number** chahiye: `a[0] + a[1] + ... + a[i]`. Isme din `i` khud **shaamil** hai.
- Jawab size `n` ka ek **naya array** `r` hai, jo ek line me print hota hai.
- `n` **10^5** tak ho sakta hai, isliye program tez hona chahiye.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<long long> runningTotals(const vector<int>& a) {
    int n = a.size();
    vector<long long> r(n);
    // r[i] = a[0] + a[1] + ... + a[i]
    return r;
}
```

Loop abhi nahi pata. Par ek faisla abhi dikh raha hai: `r` me `long long` hai, `int` nahi. Chalo dekhte hain kyun.

### Munafe ke baare me sawaal

- Kya munafa negative ho sakta hai? **Haan**. Baarish wala din nuksaan ka ho sakta hai.
- Kya munafa zero ho sakta hai? **Haan**.
- Ek munafa kitna bada ho sakta hai? **-10^9 se 10^9 tak**. Ek din `int` me aa jaata hai.

### Totals ke baare me sawaal

- Total kitna bada ho sakta hai? Size me **`10^5 · 10^9 = 10^14` tak**, positive ya negative.
- Kya wo `int` me aata hai? **Nahi**. `int` `2^31 - 1 = 2147483647` par ruk jaata hai, lagbhag `2.1 · 10^9`. `10^9` ke teen din hi isse aage nikal jaate hain.
- Kya total negative ya zero ho sakta hai? **Haan**, aur hum use waisa hi print karte hain.

> **Note:** "Jawab kitna bada ho sakta hai?" sawaal "input kitna bada hai?" se alag hai. Yahan har input 32 bits me aata hai, par jawab ko 64 bits chahiye.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
5 7 1      ->  5 12 13
```

**Kyun ye example?** Ye sabse aasan case hai: chhote positive numbers, to har total dimaag me aasani se jaancha ja sakta hai.

```text
10 -10 10  ->  10 0 10
```

**Kyun ye example?** Negative munafa total ko neeche kheenchta hai, aur total theek `0` bhi ho sakta hai. Kuch khaas nahi hota; hum bas jodte rehte hain.

```text
1000000000 1000000000 1000000000  ->  1000000000 2000000000 3000000000
```

**Kyun ye example?** Ye overflow wala example hai. Teesra total, `3000000000`, `int` me nahi aata. `int` total ke saath ye ghoom kar negative number ban jaata.

Haath se chalane ke liye hum pehla sample lenge: usme positive din, ek nuksaan aur ek zero wala din hai.

Kuch observations:

- `r[0]` bas `a[0]` hai.
- `r[1] = a[0] + a[1] = r[0] + a[1]`. Aur `r[2] = a[0] + a[1] + a[2] = r[1] + a[2]`.
- Aam taur par, **`r[i] = r[i - 1] + a[i]`**. Aaj ka total = kal ka total plus aaj ka munafa.

### Brute force

Sabse seedha idea: har din ke liye shuru se saare din jodo.

```python
for i in range(n):
    s = 0
    for j in range(i + 1):
        s += a[j]
    r[i] = s
```

Ye sahi hai. Par kaam kitna hai? Din `0` ko `1` jod chahiye, din `1` ko `2`, aur aakhri din ko `n`. Ye `1 + 2 + ... + n` hai, lagbhag `n · n / 2`. `n = 10^5` ke liye ye lagbhag `5 · 10^9` jod hain, jo time limit se kahin zyada samay lete hain. Aur lagbhag sab dohraaya hua hai: `r[5]` ke liye hum `a[0]` se `a[4]` tak phir jodte hain, jabki `r[4]` ke liye unhe pehle hi jod chuke the.

### Optimal

Chalo observation `r[i] = r[i - 1] + a[i]` ka use karte hain. Hum **ek chalta hua total** rakhte hain. Har din us din ka munafa usme jodte hain, aur total ko `r[i]` me copy karte hain:

```python
def running_totals(a):
    n = len(a)
    r = [0] * n
    total = 0
    for i in range(n):
        total += a[i]
        r[i] = total
    return r
```

Chalo pehle sample par haath se chalate hain, index 0 se shuru karke, `total = 0` ke saath:

- `i = 0`: `total = 0 + 120 = 120`, to `r[0] = 120`.
- `i = 1`: `total = 120 + (-40) = 80`, to `r[1] = 80`.
- `i = 2`: `total = 80 + 300 = 380`, to `r[2] = 380`.
- `i = 3`: `total = 380 + 0 = 380`, to `r[3] = 380`.
- `i = 4`: `total = 380 + 250 = 630`, to `r[4] = 630`.
- `i = 5`: `total = 630 + (-80) = 550`, to `r[5] = 550`.

To `r` hai `120 80 380 380 630 550`, jaisa expected hai, har din sirf ek jod ke saath.

> **Note:** Yahan trick hai **dobara use**. Brute force har din ke baad sab bhool jaata hai. Optimal ek number yaad rakhta hai, ab tak ka total, aur wahi ek number lagbhag saara kaam bacha leta hai. Jab bhi ek hi jod baar-baar banta dikhe, poochho ki kya yaad rakha ja sakta hai.

Ek galat raasta jo dekhna chahiye: Java ya C++ me learner `int total = 0` likhta hai. Har ek munafa `int` me aata hai, aur chhote tests pass ho jaate hain. Phir `10^9` ke teen din aate hain. Asli total `3000000000`, `2147483647` se bada hai, aur `int` ghoom kar `-1294967296` ban jaata hai. **Seekh: data type sabse bade jawab ke hisaab se chuno, sabse bade input ke hisaab se nahi.**

Ek aur chhota jaal loop ki do lines ka kram hai. Agar hum `total += a[i]` se **pehle** `r[i] = total` likhein, to har jawab ek din peeche rehta hai aur din 1 `0` print karta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `total` 64-bit hai? Haan: C++ me `long long`, Java me `long`.
- Kya `r` bhi 64-bit hai? Haan, `vector<long long>` aur `long[]`.
- Kya hum **pehle** jodte hain, phir rakhte hain? Haan: `total += a[i]`, phir `r[i] = total`.
- Kya `total` loop se pehle `0` se shuru hota hai? Haan, aur loop ke andar kabhi reset nahi hota.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye dekhne me tha ki har total apne se pichhle wale ko dobara use karta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko din-ba-din chalte dekhte hain: running total badalta hai, aur har value `r` ke agle box me girti hai.

[[visual:running-totals-dry-run]]

### Time complexity kya hai?

Har din ek jod aur ek store, to Time complexity `O(n)` hai. Brute force `O(n²)` tha. `n = 10^5` ke liye ye lagbhag `10^5` kadam aur lagbhag `5 · 10^9` kadam ka farak hai.

### Space complexity kya hai?

Jawab wale array `r` ke liye `O(n)`, aur `total` ke liye `O(1)` extra.

### Dilchasp observations

- Is array `r` ka ek naam hai: **prefix sums**. Aage chalkar ye `a[lo]` se `a[hi]` tak kisi bhi hisse ka jod `O(1)` me deta hai, `r[hi] - r[lo - 1]` ki tarah.
- Har kadam apne pichhle kadam par tika hai, isliye loop baayen se daayen hi chalna chahiye.
- Aakhri value, `r[n - 1]`, poore array ka jod hai.

### Aam galtiyan

- Har total ko shuru se dobara nikaalna: sahi par `O(n²)`, aur time out hota hai.
- `total` ko 32-bit `int` me rakhna, jo overflow hota hai.
- Aaj ka munafa jodne se pehle `total` rakh dena, jisse har jawab ek din khisak jaata hai.
- Loop ke andar `total = 0` reset kar dena.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, saare zero, saare nuksaan, aisa total jo wapas `0` par aata hai, theek `2^31` ka total aur `-2^31` se neeche wala, sabse bada aur sabse chhota munafa, `10^5` chhoti values (jahan dheema idea time out hota hai), aur lagbhag `10^9` wale `50,000` din (jahan `int` total overflow hota hai).

### Interview follow-ups

- "Ab kai sawaalon ke jawab do: din `l` se din `r` tak ka jod kya hai?" Prefix sums ek baar banao, phir har sawaal ek ghataav hai.
- "Kya naye array ke bina kar sakte ho?" Haan: baayen se daayen `a[i]` ko `a[i - 1] + a[i]` se badal do, agar `a` 64-bit ho.

**Reflection naye idea ko purane se jodta hai: running total wahi `sum += x` loop hai jo tum pehle se jaante ho, bas ek badlaav ke saath: tum jod ko sirf aakhir me nahi, har kadam ke baad likh lete ho.**
