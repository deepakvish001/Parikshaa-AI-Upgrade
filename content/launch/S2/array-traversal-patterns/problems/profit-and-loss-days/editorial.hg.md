## Samasya

**Hume `n` dinon ka nateeja rupayon me milta hai: munafe ke liye positive, nuksaan ke liye negative, aur dono nahi to `0`. Hume kul munafa, positive rakam ke roop me kul nuksaan, aur net print karna hai, do sum functions `totalProfit(a)` aur `totalLoss(a)` ke saath, 64-bit me.**

```text
Input                               Output
7                                   5000 3000 2000
1200 -450 0 3000 -2500 800 -50
```

Munafe ke din milkar `1200 + 3000 + 800 = 5000` hote hain. Nuksaan ke din milkar `450 + 2500 + 50 = 3000` hote hain. Net `5000 - 3000 = 2000` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Kisi bhi jod ke liye poochho ki total kitna bada ho sakta hai: wahi jawab data type chunta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **roz ke nateeje** milte hain, har din ek number.
- **Kul munafa** sirf **0 se upar** wale din jodta hai.
- **Kul nuksaan** sirf **0 se neeche** wale din jodta hai, aur wo **positive** rakam ke roop me likha jaata hai.
- **Net** munafa minus nuksaan hai. Ye **negative ho sakta hai**.
- `0` wala din kisi bhi total me nahi judta.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long totalProfit(const vector<long long>& a) {
    long long profit = 0;
    // add the days above 0
    return profit;
}

long long totalLoss(const vector<long long>& a) {
    long long loss = 0;
    // add the days below 0, as positive amounts
    return loss;
}
```

Tests abhi nahi pata. Par ye pata hai ki andar kya jaata hai (din), bahar kya aata hai (har function se ek total), aur dono totals 0 se shuru hote hain.

### Dinon ke baare me sawaal

- Kya din negative ho sakta hai? **Haan**, wo nuksaan ka din hai.
- Kya din 0 ho sakta hai? **Haan**. Wo kuch nahi jodta.
- Ek din kitna bada hai? **Kisi bhi taraf 10^9 rupaye tak.** Ye `int` me aata hai.
- Kitne din? **10^5 tak.**

### Totals ke baare me sawaal

- Total kitna bada ho sakta hai? **10^5 × 10^9 = 10^14.** 32-bit `int` `2147483647` par ruk jaata hai, lagbhag `2·10^9`. Isliye totals **64-bit hone hi chahiye**: C++ me `long long`, Java me `long`.
- Kya nuksaan negative number ki tarah print hota hai? **Nahi**, positive rakam ki tarah. `-450` wala din nuksaan me `450` jodta hai.
- Kya net negative ho sakta hai? **Haan**, jab nuksaan zyada ho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1200 -450 0 3000 -2500 800 -50   ->  5000 3000 2000
```

**Kyun ye example?** Isme munafe ke din, nuksaan ke din aur ek zero wala din hai. Chhote numbers haath se jodne dete hain.

```text
1000000000 1000000000 1000000000 -1000000000   ->  3000000000 1000000000 2000000000
```

**Kyun ye example?** `10^9` ke teen din hi `3·10^9` bana dete hain, `int` ki limit se aage. `int` totals ke saath ye negative munafa print karta hai.

```text
-7 -8 -9   ->  0 24 -24
```

**Kyun ye example?** Koi munafa nahi. Munafa `0` rehta hai, nuksaan `24` hai (positive), aur sirf net negative hai.

Haath se chalane ke liye hum pehla sample lenge.

Kuch observations:

- Ye lesson wala **sum** hai, har jodne se pehle ek test ke saath, jaise `if` ke saath ginti.
- Nuksaan ke din `a[i]` negative hai, isliye `-a[i]` wo positive rakam hai jo hum jodte hain.
- `net = profit - loss` saare dinon ke seedhe jod ke barabar hai, kyunki zero wala din kisi me kuch nahi jodta.

### Brute force

Sabse seedha idea: munafe ke dinon ki ek list aur nuksaan ki positive rakamon ki ek list banao, phir har list jodo.

```python
gains = [x for x in a if x > 0]
falls = [-x for x in a if x < 0]
print(sum(gains), sum(falls), sum(gains) - sum(falls))
```

Ye sahi hai, aur Python ke numbers kabhi overflow nahi hote. Par ye `10^5` tak din sirf jodne ke liye copy karta hai, aur C++ ya Java me ise phir bhi 64-bit totals chahiye.

### Optimal

Test ke saath do jod, har ek apne function me, dono 64-bit me. `totalProfit` `a[i]` jodta hai jab `a[i] > 0`. `totalLoss` `-a[i]` jodta hai jab `a[i] < 0`.

```python
def total_loss(a):
    loss = 0
    for i in range(len(a)):
        if a[i] < 0:
            loss += -a[i]
    return loss
```

`total_profit` wahi walk hai `a[i] > 0` aur `profit += a[i]` ke saath. Chalo dono ko `1200 -450 0 3000 -2500 800 -50` par haath se chalate hain, index 0 se shuru karke.

`totalProfit`:

- `i = 0`: `1200 > 0`. `profit = 1200`.
- `i = 3`: `3000 > 0`. `profit = 4200`.
- `i = 5`: `800 > 0`. `profit = 5000`. Baaki din 0 se upar nahi hain.

`totalLoss`:

- `i = 1`: `-450 < 0`. `450` jodo. `loss = 450`.
- `i = 4`: `-2500 < 0`. `2500` jodo. `loss = 2950`.
- `i = 6`: `-50 < 0`. `50` jodo. `loss = 3000`.

Box `2` me `0` hai, aur dono tests use chhod dete hain. Harness `5000 3000 2000` print karta hai.

Ek galat raasta jo dekhna chahiye: bahut log nuksaan ke dinon ke liye `loss += a[i]` likhte hain. Tab nuksaan `-3000` aata hai, aur net `5000 - (-3000)` `8000` ban jaata hai: nuksaan ghatne ki jagah jud jaate hain. **Seekh: jab problem kahe "positive rakam ke roop me", to har negative din ka sign jodne se pehle palto.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya dono totals `long long` / `long` hain, 0 se shuru? Haan.
- Kya profit `> 0` aur loss `< 0` leta hai? Haan.
- Kya loss `-a[i]` jodta hai, ek positive rakam? Haan.
- Kya net `profit - loss` hai? Haan, sample par `2000`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: munafe ka har din aur nuksaan ka har din, aur dono totals kaise badhte hain.

[[visual:profit-loss-dry-run]]

### Time complexity kya hai?

Har function dinon par ek baar chalta hai, to time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: do totals aur ek loop index.

### Dilchasp observations

- Net saare dinon ke seedhe jod ke barabar hai. Hum apne dono functions ko ek extra jod se jaanch sakte hain.
- **Total** ka type maayne rakhta hai, har din ka nahi. Har din `int` me aata hai; jod nahi aata.
- C++ me signed `int` overflow undefined behaviour hai: program kuch bhi print kar sakta hai. Java ghoom kar ek galat number par aa jaata hai. Dono galat jawab hain.

### Aam galtiyan

- Totals ko `int` me rakhna, jo bade tests par overflow hota hai.
- Negative dinon ko unke sign ke saath jodna, jisse nuksaan negative aur net bahut bada ho jaata hai.
- Profit ke liye `>= 0` lagana: yahan nuksaan nahi, kyunki zero wala din 0 jodta hai, par ye chhupa deta hai ki test ka matlab kya hai.

### Edge cases jo hamare tests jaanchte hain

Akela zero wala din, akela nuksaan ka din, sirf zero wale din, sirf nuksaan ke din, sirf munafe ke din, theek 0 ka net, `10^9` ke `70000` din (kul `7·10^13`), aur `-10^9` ke `70000` din.

### Interview follow-ups

- "Ye bhi print karo ki kitne din munafa hua." Usi `if` me jod ke saath ek counter jodo.
- "Lagaataar dinon ka sabse achha hissa dhoondho." Ye alag aur mushkil problem hai (maximum subarray sum), jo baad me Kadane ke idea se hal hoti hai.

**Reflection: test ke saath jod ek walk me do lesson hai, isliye chalane se pehle test bhi jaancho aur total ka type bhi, dono.**
