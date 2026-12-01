## Samasya

**Hume `n` temperature readings aur `lo` se `hi` tak ki ek range milti hai. Function `clampAll(a, lo, hi)` ko caller ka array aise badalna hai ki `lo` se neeche ki har reading `lo` ban jaaye aur `hi` se upar ki har reading `hi`. Ye kuch return nahi karta.**

```text
Input                Output
8 10 50              10 23 50 10 10 50 50 10
5 23 61 10 -4 50 99 7
```

`5`, `-4` aur `7` bahut thande hain aur `10` ban jaate hain. `61` aur `99` bahut garam hain aur `50` ban jaate hain. Baaki pehle se andar hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya khud seemayein range ke andar hain?" tay karta hai ki `<` likhna hai ya `<=`.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **readings** aur do **seemayein** `lo` aur `hi` milti hain, jahan `lo ≤ hi`.
- **Bahut neeche** wali reading **`lo`** ban jaati hai, yaani neeche ki seema. **Bahut upar** wali reading **`hi`** ban jaati hai.
- `lo` se `hi` tak ki readings, **dono sire milakar**, nahi badalti.
- Function **kuch return nahi karta**, isliye safai **caller ke boxes me** honi chahiye.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void clampAll(vector<int>& a, int lo, int hi) {
    // pull every box into the range lo..hi
}
```

Loop abhi nahi pata. Par ye pata hai ki `a` me `&` hona chahiye, jabki `lo` aur `hi` seedhi copies ho sakti hain: function unhe sirf padhta hai.

### Readings ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam 1 reading.
- Kitni lambi? **5·10^4 tak.**
- Kya reading negative ho sakti hai? **Haan**. Ye cold storage hai.
- Range? **-10^9 se 10^9 tak**, isliye `int` kaafi hai. Hum do readings kabhi nahi jodte.

### Seemaon ke baare me sawaal

- Kya hamesha `lo ≤ hi`? **Haan**.
- Kya `lo` aur `hi` barabar ho sakte hain? **Haan**. Tab har reading wahi ek value ban jaati hai.
- Kya seemayein negative ho sakti hain? **Haan**.

> **Note:** Jab problem do seemayein de, to ek case jaancho jahan dono barabar hon. Ye sabse chhoti range hai, aur jaldi dikha deti hai ki dono aapas me ulat to nahi gayi.

### Output ke baare me sawaal

- Ek line, `n` readings, single spaces, usi kram me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
lo 10, hi 50:  5 23 61 10 -4 50 99 7   ->  10 23 50 10 10 50 50 10
```

**Kyun ye example?** Isme range se neeche, andar aur upar ki readings hain, ek negative reading hai, aur khud dono seemayein bhi.

```text
lo 10, hi 20:  10 20 9 21              ->  10 20 10 20
```

**Kyun ye example?** Ye bilkul kinaaron par hai: seemayein rehti hain, aur har seema se ek kadam bahar wali wapas kheench li jaati hai.

```text
lo -20, hi -20:  -25 -20 0             ->  -20 -20 -20
```

**Kyun ye example?** Seemayein barabar hain. Har reading `-20` ban jaati hai, chahe pehle kuch bhi ho.

Haath se chalane ke liye hum pehla example lenge. Ye aath boxes me teeno case dhak leta hai.

Kuch observations:

- Har box ka faisla uski apni value aur do seemaon se hota hai. Kisi box ko padosi ki zaroorat nahi.
- Koi reading ek saath `lo` se neeche aur `hi` se upar nahi ho sakti, kyunki `lo ≤ hi`. Isliye ek `if` aur ek `else if` kaafi hain.
- Clamp ki hui value hamesha `lo`, reading aur `hi` me se **beech wali** hoti hai.

### Brute force

Aakhri observation se ek seedha idea milta hai: har reading ke liye teen numbers `lo`, reading, `hi` sort karo, aur beech wala ek nayi list me rakho.

```python
result = []
for r in readings:
    trio = sorted([lo, r, hi])
    result.append(trio[1])
```

Ye sahi hai. `5` par jaancho: sorted `5 10 50`, beech wala `10`. `61` par: sorted `10 50 61`, beech wala `50`. Par ye har reading ke liye teen numbers sort karta hai, doosri list banata hai, aur caller ka array bilkul nahi badalta.

### Optimal

Hum caller ka array **in place**, ek index loop se, saaf karte hain:

```python
def clamp_all(a, lo, hi):
    for i in range(len(a)):
        if a[i] < lo:
            a[i] = lo
        elif a[i] > hi:
            a[i] = hi
```

Chalo `5 23 61 10 -4 50 99 7` par `lo = 10`, `hi = 50` ke saath haath se chalate hain, index 0 se shuru karke:

- `i = 0`: `5 < 10`, to `a[0] = 10`.
- `i = 1`: `23` andar hai. Koi badlaav nahi.
- `i = 2`: `61 > 50`, to `a[2] = 50`.
- `i = 3`: `10 < 10` false hai aur `10 > 50` false hai. Koi badlaav nahi.
- `i = 4`: `-4 < 10`, to `a[4] = 10`.
- `i = 5`: `50` andar hai. Koi badlaav nahi.
- `i = 6`: `99 > 50`, to `a[6] = 50`.
- `i = 7`: `7 < 10`, to `a[7] = 10`.

`main` ka array ab `10 23 50 10 10 50 50 10` hai.

Ek galat raasta jo dekhna chahiye: Java me `for (int x : a) { if (x < lo) x = lo; ... }` likhna bahut swabhaavik lagta hai. Ye compile hota hai aur chalta hai, par `x` har box ki ek **copy** hai, loop ka local variable. `x` badalne se `a` me kuch nahi badalta, aur readings waisi hi bahar aati hain. Ye wahi idea hai jo function ko `int` bhejne me hai: tumhe value milti hai, box nahi. C++ me bhi `for (int x : a)` ke saath yahi jaal hai, aur wahan ilaaj `for (int& x : a)` hai. **Seekh: array badalna ho to index ke saath `a[i]` me likho, ya reference me; seedha loop variable sirf ek copy hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `lo` se neeche ki reading ko `lo` milta hai, `hi` nahi? Haan.
- Kya `<` aur `>` ke saath khud seemayein waisi hi rehti hain? Haan.
- Kya C++ parameter `a` me `&` hai? Haan.
- Kya hum `a[i]` me likhte hain, loop ki copy me nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har frame ek reading hai jo range me kheenchi jaati hai, `lo` tak upar ya `hi` tak neeche.

[[visual:clamp-readings-dry-run]]

### Time complexity kya hai?

`n` readings par ek loop, har ek par zyada se zyada do tulna, to time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra. Brute force ek doosri list rakhta tha, `O(n)`.

### Dilchasp observations

- `lo` aur `hi` value se bheje jaate hain, aur ye sahi hai: function unhe kabhi nahi badalta, to copy ka koi kharcha nahi aur ye surakshit hai.
- For-each loop ka variable har kadam par ek naya local variable hai. Usme box ki value hai, box nahi.
- Clamp karna teen numbers ka beech wala lene jaisa hi hai.

### Aam galtiyan

- Seemaon ko ulta karna: `lo` se neeche ki reading ko `hi` dena.
- C++ me `&` nahi, to copy saaf hoti hai.
- `for (int x : a)` aur `x` badalna, to array tak kuch nahi pahunchta.

### Edge cases jo hamare tests jaanchte hain

Seemaon par readings, har seema se ek kadam bahar, `lo = hi`, negative ranges, `-1000000000` se `1000000000` tak ki sabse chaudi range, har reading bahar, aur `50000` readings.

### Interview follow-ups

- "Ye bhi lautao ki kitni readings badli." `void` ko `int` karo aur dono branches ke andar gino.
- "Ek copy saaf karo aur original rakho." `const vector<int>& a` lo aur naya vector lautao, ya pehle copy banao aur copy ko clamp karo.

**Reflection naye idea ko purane se jodta hai: `if / else if` jo tum pehle se jaante the wo aasan hissa hai, aur nayi savdhaani ye hai ki tumhare likhe badlaav caller ke boxes me hi pahunchein.**
