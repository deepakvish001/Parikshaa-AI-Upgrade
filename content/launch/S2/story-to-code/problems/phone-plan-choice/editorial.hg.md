## Samasya

**Kavya har us din ke liye `d` de sakti hai jis din wo data use karti hai, ya poore 30 din ke mahine ke liye `m`. Uske 30 din `0`/`1` values ke roop me milte hain, aur hume function `choosePlan(d, m, used)` se saste plan ki keemat aur uska naam (`DAILY`, `MONTHLY` ya `SAME`) lautana hai.**

```text
Input                                                            Output
15 299                                                           105 DAILY
1 0 0 1 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0 0 0 0 0 0 1 0 0 0 0
```

Wo 7 din data use karti hai, isliye daily plan `15 × 7 = 105` ka padta hai. Ye `299` se kam hai.

## Samasya samjho

Turant code par mat koodo. Lambi kahani ke andar ek chhota sa sawaal chhupa hota hai, aur agar hum pehle input, output aur rules nikaal lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo kahani ko uske **key hisson** me todte hain:

- **Input:** do keematein `d` aur `m`, phir **30 values**, har din ki ek, har ek `0` ya `1`.
- **Output:** ek keemat aur ek naam. Naam **teen** shabdon me se ek hai, do me se nahi.
- **Rule 1:** daily plan `d` **sirf `1` wale dinon** ka leta hai. `0` wale din free hain.
- **Rule 2:** monthly plan hamesha `m` ka hai, chahe wo kabhi data use na kare.
- **Rule 3:** barabar bills par `SAME` print hota hai. Ye zaroori hai, kyunki ise bhoolna aasan hai.

Baaki sab (hostel, Pune, ghar ka Wi-Fi) sajaavat hai. Koi bhi logic likhne se pehle, code ka dhaancha likh lete hain:

```cpp
Choice choosePlan(long long d, long long m, const vector<int>& used) {
    // count the days with data
    // daily bill = d * that count
    // compare with m: DAILY, MONTHLY or SAME
}
```

Abhi har line nahi pata, par ye pata hai ki kya andar jaata hai, kya bahar aata hai, aur beech ke teen kadam kya hain.

### Dinon ke baare me sawaal

- Kitni values? **Theek 30**.
- Kya sab `0` ho sakti hain? **Haan**. Tab daily plan `0` ka padta hai.
- Kya sab `1` ho sakti hain? **Haan**. Tab daily plan `30 × d` ka padta hai.

### Keematon ke baare me sawaal

- Kya keemat `0` ho sakti hai? **Nahi**. Dono kam se kam `1` hain.
- Kitni badi? **Har ek 10^9 tak.**
- Kya daily bill `int` me aata hai? **Nahi**. `30 × 10^9 = 3 × 10^10`, jo `2.1 × 10^9` se kaafi upar hai.

> **Note:** Constraints ne hamara type khud chun diya. Humne sabse badi values, `d` aur 30, ka guna kiya aur result `int` ki limit ke paar chala gaya. Isliye `d`, `m` aur bill 64-bit hain: C++ me `long long`, Java me `long`.

### Output ke baare me sawaal

- Ek line: keemat, ek space, capital letters me naam. Harness print karta hai; hamara function sirf jodi lautata hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch chhote examples haath se hal karte hain.

```text
d = 15, m = 299, 7 data days   ->  15 * 7 = 105 < 299   ->  105 DAILY
```

**Kyun ye example?** Ye normal case hai: kuch din data ke saath, kuch bina data ke, aur ek saaf jeetne wala plan.

```text
d = 12, m = 300, 25 data days  ->  12 * 25 = 300 = 300  ->  300 SAME
```

**Kyun ye example?** Dono bills barabar hain. Ye Rule 3 ko jaanchta hai, jo case zyaadatar log bhool jaate hain.

```text
d = 9, m = 50, 0 data days     ->  9 * 0 = 0 < 50       ->  0 DAILY
```

**Kyun ye example?** Bilkul data nahi. Daily plan ka kuch kharcha nahi, aur jawab ki keemat `0` hai.

Haath se chalaane ke liye pehla example lenge: isme dono tarah ke din hain aur ginne ke liye sirf 7 ones hain.

Kuch observations:

- Daily bill is par nirbhar hai ki **kitne** dinon me data hai, is par nahi ki kaunse din.
- Monthly bill dinon par bilkul nirbhar nahi karta.
- To poori samasya bas itni hai: **ones gino, ek baar guna karo, ek baar compare karo.**

### Brute force

Sabse seedha idea kahani ko shabd-ba-shabd follow karta hai: 30 dinon par chalo aur har data wale din par chalte bill me `d` jodo.

```python
daily = 0
for x in days:
    if x == "1":
        daily += d
```

Ye sahi hai, aur sirf 30 din ke saath tez bhi hai. Par ye ginti ko chhupa deta hai: jab hum jawab haath se jaanchte hain to hum "7 din" sochte hain, "15 + 15 + 15..." nahi. Chalo ginti ko apna alag variable dete hain.

### Optimal

Data wale din gino, phir ek baar guna karo. Pehle example par index 0 se shuru karte hain:

- `used[0] = 1`: `days = 1`.
- `used[1] = 0`, `used[2] = 0`: chhod do.
- `used[3] = 1`: `days = 2`. `used[4] = 1`: `days = 3`.
- Phir `used[9]`, `used[14]`, `used[18]` aur `used[25]` `1` hain: `days` `4`, `5`, `6`, `7` banta jaata hai.
- Loop ke baad: `daily = 15 × 7 = 105`. `m = 299` se compare karo: `105 < 299`, isliye jawab `105 DAILY` hai.

```python
def choose_plan(d, m, used):
    days = 0
    for i in range(len(used)):
        if used[i] == 1:
            days += 1
    daily = d * days
    if daily < m:
        return daily, "DAILY"
    if m < daily:
        return m, "MONTHLY"
    return m, "SAME"
```

Ek galat raasta jo dekhne laayak hai: pehli koshish aksar "daily plan `d` per day hai" padhti hai aur `daily = d * 30` likh deti hai. Hamare example par isse `450` aata hai, jo `299` se zyaada hai, isliye ye `299 MONTHLY` print karta hai. Kavya lagbhag teen guna zyaada paisa degi! Doosri fisalan hai `if daily < m: DAILY else: MONTHLY`. Doosre example me bills `300` par barabar hain, aur ye `300 MONTHLY` print karta hai. **Seekh: har rule shabd-ba-shabd padho ("har us din jis din wo data use karti hai"), aur jab kahani teen jawab batati hai, to teen branches likho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum sirf `1` wale boxes gin rahe hain? Haan.
- Kya guna 64 bits me ho raha hai? Haan, `d` aur `days` dono `long long` hain.
- Kya teen branches hain, aur `SAME` aakhir me? Haan.
- `SAME` case me kya hum keemat bhi lautate hain? Haan, `m` (jo `daily` ke barabar hai).

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam kahani padhne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte hue dekhte hain: har data wale din par counter badhta hai, aur phir dono bills compare hote hain.

[[visual:phone-plan-dry-run]]

### Time complexity kya hai?

30 dinon par ek pass, har kadam `O(1)`, isliye Time complexity `O(30)` hai, yaani constant. Agar mahine me `n` din hote, to ye `O(n)` hoti.

### Space complexity kya hai?

`O(1)` extra: ek counter aur do bills. Array `used` to input hai.

### Dilchasp observations

- Kahani aksar keemat ke andar ek **ginti** chhupa deti hai. "Har use wale din ka paisa do" ka matlab hai "gino, phir guna karo".
- Teen sambhav jawabon ke liye teen branches chahiye. Ek `if/else` sirf do de sakta hai.
- Yahan `0` keemat ek asli jawab hai, galti nahi.

### Aam galtiyan

- Daily plan me poore 30 din ka paisa lagana.
- Bills barabar hone par `MONTHLY` (ya `DAILY`) print karna.
- Bill ko 32-bit `int` me rakhna. `d = 999999999` aur 3 data wale din par bill `2999999997` hai, jo Java me ghoomkar negative ban jaata hai aur sasta plan lagta hai.

### Hamare tests kaunse edge cases jaanchte hain

Koi data wala din nahi, har din data, `1`, `30` aur `10^9` par barabari, sirf `1` ke farq wale bills, aur `3 × 10^10` tak ke daily bills.

### Interview follow-ups

- "Ek weekly plan jodo jo 7 din ke har block ka `w` leta hai." Ab compare karne ke liye zyaada options hain, aur wahi teen-branch wali saavdhaani lagti hai.
- "`k` mahinon me se har ek ke liye sabse sasta plan lautao." Wahi function ek loop me lapet do.

**Reflection naye idea ko purane se jodta hai: kahani ko code me badalna zyaadatar rules ko dhyaan se padhna hai, aur ek ginti plus ek guna aksar poora maths hota hai.**
