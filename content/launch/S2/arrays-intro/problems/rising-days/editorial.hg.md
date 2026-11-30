## Samasya

**Hume `n` dinon ka subah ka taapmaan milta hai. Hume wo din ginne hain jo apne theek pehle wale din se strictly zyada garam hain, function `countRisingDays(a)` ke andar.**

```text
Input                Output
7                    3
-2 1 1 4 3 5 -1
```

Din 2 (`-2` ke baad `1`), din 4 (`1` ke baad `4`) aur din 6 (`3` ke baad `5`) garam hain. Din 3 din 2 ke barabar hai, isliye wo nahi gina jaata.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **dinon ki ginti**, aur phir `n` **taapmaan**, din 1 se din `n` tak.
- Har din ki tulna **uske theek pehle wale din** se hoti hai, na din 1 se aur na sabse garam din se.
- **Strictly** garam. Barabar din **nahi** gina jaata. Ye zaroori hai.
- Din 1 se pehle koi din nahi, isliye wo **kabhi** nahi gina jaata.
- Hume **ek number lautana hai**, ginti. Print harness karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countRisingDays(const vector<int>& a) {
    int n = a.size();
    int count = 0;
    // look at every day that has a day before it
    return count;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array `a`), bahar kya aata hai (ek ginti), aur ginti `0` se shuru hoti hai.

### Dinon ke baare me sawaal

- Kya zero din ho sakte hain? **Nahi**. Kam se kam 1 din hota hai.
- Kya sirf 1 din ho sakta hai? **Haan**. Tab tulna ke liye kuch nahi aur jawab `0` hai.
- Zyada se zyada kitne din? **10^5 tak.**

### Taapmaan ke baare me sawaal

- Kya ye negative ho sakta hai? **Haan**. Shimla me zero se neeche jaata hai.
- Kya lagaataar do din barabar ho sakte hain? **Haan**. Wo din nahi gina jaata.
- Kitna bada? **-50 se 50 tak.** Hum taapmaan jodte nahi, sirf milate hain, isliye `int` kaafi se zyada hai.

> **Note:** "Tie par kya hota hai?" yahi sawaal tulna ka sign tay karta hai. Statement strictly garam kehta hai, isliye hume `>` chahiye, `>=` nahi.

### Output ke baare me sawaal

- Ek number. Sabse chhota `0` hai, aur zyada se zyada `n - 1`, kyunki sirf din 2 se `n` tak gine ja sakte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
-2 1 1 4 3 5 -1   ->  3
```

**Kyun ye example?** Isme badhna, ek barabar jodi, girna aur negative values hain. Har tarah ka kadam kam se kam ek baar dikhta hai.

```text
7 7 7 7           ->  0
```

**Kyun ye example?** Har din barabar hai. Jawab `0` hai, aur `>=` wala check galti se `3` kehta.

```text
5 1 2             ->  1
```

**Kyun ye example?** Din 1 **aakhri** din se garam hai. Jo loop `i = 0` se shuru hota hai wo din 1 se "pehle" wala box dekhta hai. Python me wo box `a[-1]` hai, yaani aakhri din, to din 1 galti se gin liya jaata hai.

Haath se chalane ke liye hum pehla example lenge. Teen badhne wale saat din ise chhota par cases se bhara rakhte hain.

Kuch observations:

- Har check ko **do pados ke boxes** chahiye: `a[i]` aur `a[i - 1]`.
- Box `i - 1` sirf tab hota hai jab `i ≥ 1`. Isliye loop `i = 1` se shuru hota hai, `0` se nahi.
- Ginti ke alawa kuch yaad rakhne ki zaroorat nahi.

### Brute force

Ek seedha idea: pehle har din-se-din badlaav ek alag list me likho, phir positive badlaav gino.

```python
changes = []
for day in range(2, n + 1):
    changes.append(temps[day - 1] - temps[day - 2])
rising = 0
for c in changes:
    if c > 0:
        rising += 1
```

Ye sahi hai. `0` se bada badlaav matlab garam, `0` ka badlaav matlab barabar. Par ye dinon par do baar chalta hai aur `n - 1` numbers rakhta hai jinhe sirf ek baar padhta hai. Ye story numbers (`day - 1`, `day - 2`) bhi use karta hai, jinme galti aasaani se hoti hai.

### Optimal

Hum ek hi kadam me milate bhi hain aur ginte bhi hain. Loop `i = 1` se shuru hota hai, isliye `a[i - 1]` hamesha hota hai:

```python
def count_rising_days(a):
    n = len(a)
    count = 0
    for i in range(1, n):
        if a[i] > a[i - 1]:
            count += 1
    return count
```

C++ aur Java me loop `for (int i = 1; i < n; i++)` hai. Chalo `-2 1 1 4 3 5 -1` par haath se chalate hain, jahan `n = 7`. Index `0` din 1 hai aur usse pehle kuch nahi, isliye pehla check `i = 1` par hai:

- `i = 1`: `1 > -2`? Haan. `count = 1`.
- `i = 2`: `1 > 1`? Nahi, dono barabar hain. `count = 1`.
- `i = 3`: `4 > 1`? Haan. `count = 2`.
- `i = 4`: `3 > 4`? Nahi. `count = 2`.
- `i = 5`: `5 > 3`? Haan. `count = 3`.
- `i = 6`: `-1 > 5`? Nahi. `count = 3`. Ab `i` `7` ban jaata hai aur loop ruk jaata hai.

Jawab `3` hai, bilkul expected output.

Ek galat raasta jo dekhna chahiye: "Har loop `0` se shuru hota hai, to `for i in range(n)` likhte hain." `5 1 2` par pehla kadam `a[0] > a[-1]` jaanchta hai, jo Python me `5 > 2` hai. Ye true hai, to din 1 gin liya jaata hai aur jawab `1` ki jagah `2` ban jaata hai. Java me wahi loop `a[-1]` padhta hai aur `ArrayIndexOutOfBoundsException` deta hai. **Seekh: jab kadam `a[i - 1]` padhta hai, to loop `1` se shuru karo. Loop ki shuruaat un boxes se chuno jo wo padhta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop `i = 1` se shuru hota hai? Haan, isliye `a[i - 1]` hamesha asli box hai.
- Kya tulna `>` hai, `>=` nahi? Haan, barabar din bahar rehte hain.
- Kya `count` `0` se shuru hota hai, `1` se nahi? Haan, din 1 kabhi rising day nahi hai.
- Kya loop `i = n - 1`, yaani aakhri din, tak pahunchta hai? Haan, ye `i < n` tak chalta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: kaunse do din milaye gaye aur ginti kab badhi.

[[visual:rising-days-dry-run]]

### Time complexity kya hai?

Loop `n - 1` tulna karta hai, har ek `O(1)`, to time complexity `O(n)` hai. Input padhna bhi `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: sirf `count` aur `i`. Array khud input hai.

### Dilchasp observations

- "Pehle wale" se tulna hamesha pehla box chhod deti hai. Loop ki range un boxes se aati hai jo ek kadam padhta hai.
- Tie ka niyam `>` aur `>=` me se chunta hai. Use statement se padho, kabhi andaaza mat lagao.
- Python ke negative indexes ek suvidha hain, par yahan wo ek bug chhupate hain jise Java turant pakad leta.

### Aam galtiyan

- `>=` lagana, jisse barabar din gine jaate hain.
- `i = 0` se shuru karna, jo `a[-1]` padhta hai: Python me aakhri din, Java me exception.
- Ginti `1` se shuru karna, jaise din 1 rising day ho.
- Pichhle din ki jagah din 1 (`a[0]`) se milana.

### Edge cases jo hamare tests jaanchte hain

Ek akela din, do din, har din barabar, sirf girta taapmaan, sirf badhta taapmaan, din 1 aakhri din se garam, zero ke aas-paas upar-neeche, `-50` se `50` tak ki seedhi jisme `100` badhne wale din hain, aur `100000` dinon ke lambe inputs.

### Interview follow-ups

- "Wo din gino jo pichhle din se thande hain." Sign ulat kar `<` karo; loop wahi rehta hai.
- "Lagaataar badhne wale dinon ki sabse lambi lakeer dhoondho." Ek current run rakho jo badhne par badhe aur warna `0` par aa jaaye, aur sabse achha run yaad rakho.

**Reflection naye idea ko purane se jodta hai: array par normal loop kahin se bhi shuru ho sakta hai, aur pichhle box se milane ka matlab bas ek box baad se shuru karna hai.**
