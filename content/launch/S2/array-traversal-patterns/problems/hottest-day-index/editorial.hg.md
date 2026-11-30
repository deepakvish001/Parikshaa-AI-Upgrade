## Samasya

**Hume `n` dopahar ke temperatures milte hain. Hume function `hottestDay(a)` se sabse oonchi temperature ka index lautana hai, aur tie par aisa pehla din jeetta hai.**

```text
Input                     Output
7                         4
31 34 29 38 38 33 36
```

Sabse oonchi reading `38` hai, day 4 aur day 5 par. Inme pehla day 4 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya values negative ho sakti hain?" aur "tie par kaunsa?" dono is hal ko badalte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **dinon ki ginti**, aur phir `n` **temperatures**.
- Hume **index lautana hai**, temperature nahi. Ye zaroori hai: function box number lautata hai, aur harness wo box plus 1 print karta hai.
- **Tie** par **pehla** din jeetta hai.
- Temperatures **negative** ho sakte hain. Leh me poora season 0 se neeche reh sakta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int hottestDay(const vector<int>& a) {
    int best = 0;
    // walk the other boxes and move best when a box is hotter
    return best;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array `a`), bahar kya aata hai (`0` se `n - 1` tak ka ek index), aur hum index rakhte hain, value nahi.

### Dinon ke baare me sawaal

- Kya ek bhi din na ho, aisa ho sakta hai? **Nahi**. Kam se kam 1.
- Kitne? **10^5 tak.**
- Kya do din barabar ho sakte hain? **Haan**.

### Temperatures ke baare me sawaal

- Kya reading negative ho sakti hai? **Haan**, `-50` tak.
- Kya 0 ho sakti hai? **Haan**.
- Kya `long long` chahiye? **Nahi**. Hum sirf compare karte hain, kabhi jodte nahi.

> **Note:** Sawaal chhote lagte hain, par har ek zaroori hai. Agar negative values ke baare me na poochhte, to shayad maximum 0 se shuru karte, aur poora jawab toot jaata.

### Output ke baare me sawaal

- `1` se `n` tak ek number. Jawab hamesha hota hai, kyunki hamesha kam se kam ek din hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
31 34 29 38 38 33 36   ->  4
```

**Kyun ye example?** Garmi ka ek normal hafta jisme upar tie hai. Ye sabse oonchi value ki khoj aur tie ka niyam dono jaanchta hai.

```text
-12 -7 -15 -7 -20      ->  2
```

**Kyun ye example?** Har reading negative hai. Jo shuruaat in sabse badi ho, jaise 0, wo kabhi nahi haarti.

```text
-50                    ->  1
```

**Kyun ye example?** Sirf ek din. Baaki boxes par loop zero baar chalta hai, aur jawab phir bhi sahi aana chahiye.

Haath se chalane ke liye hum pehla example lenge. Saat din kaafi hain ye dekhne ke liye ki best index do baar khiske aur tie bhi dikhe.

Kuch observations:

- Jawab kahin bhi ho sakta hai, isliye **har** box dekhna padega. `O(n)` sabse achha mumkin hai.
- Agar hum **index** `best` rakhte hain, to value bhi pata hai: wo `a[best]` hai. Sirf value rakhne se jagah kho jaati.
- Box 0 ek asli din hai. To "ab tak ka best" kuch bhi compare karne se pehle box 0 se shuru ho sakta hai.

### Brute force

Do walk me ek seedha idea: pehle sabse oonchi temperature `top` dhoondho, phir day 1 se dobara chalo aur `top` wale pehle din par ruko.

```python
top = a[0]
for x in a:
    if x > top:
        top = x
day = 1
while a[day - 1] != top:
    day += 1
```

Ye sahi hai, aur doosra walk khud hi pehla din dhoondh leta hai, isliye tie theek hai. Par ye array do baar padhta hai. Dono kaam ek hi walk me ho sakte hain.

### Optimal

Hum lesson ka **max aur uska index** pattern lete hain. `best = 0` se shuru karo. `1` se `n - 1` tak har `i` ke liye, agar `a[i] > a[best]`, to `best` ko `i` par le jao.

```python
def hottest_day(a):
    best = 0
    for i in range(1, len(a)):
        if a[i] > a[best]:
            best = i
    return best
```

Chalo `31 34 29 38 38 33 36` par haath se chalate hain, index 0 se:

- Shuru: `best = 0`, `a[0] = 31`.
- `i = 1`: `34 > 31`, to `best = 1`.
- `i = 2`: `29 > 34`? Nahi.
- `i = 3`: `38 > 34`, to `best = 3`.
- `i = 4`: `38 > 38`? Nahi. Ye tie hai, aur strict `>` day 4 ko rakhta hai.
- `i = 5`: `33 > 38`? Nahi.
- `i = 6`: `36 > 38`? Nahi. Loop khatam.

`best = 3`, aur harness `3 + 1 = 4` print karta hai.

Ek galat raasta jo dekhna chahiye: hum ek value `bestValue = 0` rakhte hain aur usse compare karte hain. Doosre example me `-12`, `-7`, `-15`, `-7` aur `-20` sab 0 se chhote hain, to koi use nahi haraata aur hum day 2 ki jagah day 1 print karte hain. **Seekh: best ko ek asli box, `a[0]`, se shuru karo, 0 jaisi banayi hui value se kabhi nahi.**

Doosra galat raasta: `>=` likhna. `i = 4` par `38 >= 38` true hai, to `best` 4 par chala jaata hai aur hum day 5 print karte hain. **`>` ke saath pehla tie rehta hai; `>=` ke saath aakhri tie jeetta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `best` `0` se shuru hota hai, jo asli box hai? Haan.
- Kya loop `1` se shuru hota hai aur `i < n` tak chalta hai? Haan, box 0 pehle se shuruaati andaaza hai.
- Kya comparison strict `>` hai? Haan, tie par pehle din ke liye.
- Kya hum index lautate hain, temperature nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam do chhote faislon me tha: kahan se shuru karna hai, aur `>` ya `>=`.

## Jaancho aur seekho

Chalo code ko pehle sample par kadam-kadam dekhte hain: hum kaunsa din dekh rahe hain, aur `best` kahan point karta hai.

[[visual:hottest-day-dry-run]]

### Time complexity kya hai?

Array par ek walk, har box par ek comparison, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: bas `best` aur loop index.

### Dilchasp observations

- Index value se zyada jaankari rakhta hai. `best` se hume din bhi milta hai aur temperature `a[best]` bhi.
- `>` aur `>=` ka chunaav hi poora tie ka niyam hai. Ek character tay karta hai pehla ya aakhri.
- Minimum bhi isi tarah `<` ke saath chalta hai.

### Aam galtiyan

- Maximum ko 0 se shuru karna. Ye tab fail hota hai jab har reading negative ho, aur tab bhi jab sabse oonchi reading theek 0 ho kisi baad wale din.
- `>=` lena aur aakhri garam din print karna.
- `best` (index) ki jagah `a[best]` (temperature) lautana, ya `+ 1` ke bina `best` print karna.

### Hamare tests kaunse edge cases jaanchte hain

Ek din, do barabar din, saari readings negative, top reading theek 0, sabse garam din pehla ya aakhri, teen din upar share karte hue, aur `100000` din sab `-50` par.

### Interview follow-ups

- "Iski jagah aakhri sabse garam din lautao." `>` ko `>=` karo, ya `>` ke saath aakhir se chalo.
- "Sabse thanda din lautao." `>` ko `<` karo.

**Reflection se seekh purane idea se judti hai: maximum kahan hai ye dhoondhna wahi walk hai jo maximum dhoondhna, bas hum value ki jagah box yaad rakhte hain.**
