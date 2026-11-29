## Samasya

**Hume har din ka profit ya loss milta hai. Function `maxAndItsCount(a)` ke andar, ek walk me, hume sabse badi value aur wo kitni baar aati hai, ye lautana hai.**

```text
Input                        Output
8                            900 3
550 720 610 720 900 480 900 900
```

Sabse achhe din `900` bane, aur teen dinon me theek `900` bane. Value `720` do baar aayi, par wo sabse achhi nahi hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ek jawab badal sakta hai ki variable kaise shuru karna hai, aur is samasya ka poora bug wahi hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai aur phir `n` **results**, har din ka ek.
- Hume **sabse badi value** aur uska **count** chahiye: kitne boxes me theek wahi value hai.
- Ye **ek walk** me karna hai. Yaani chalte waqt best abhi bhi badal sakta hai, aur count ko uske peeche chalna hoga.
- Hume **do numbers lautane** hain. Print harness karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
struct MaxCount {
    int value;
    int count;
};

MaxCount maxAndItsCount(const vector<int>& a) {
    // walk once, keep the best so far and its count
    return {best, count};
}
```

Do fields wala chhota record do numbers lautane ka saaf tareeka hai. Loop abhi nahi pata, par ye pata hai ki bahar kya aata hai.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam 1 din hota hai.
- Kitni lambi ho sakti hai? **10^5 dinon tak.**
- Kya values dohra sakti hain? **Haan**. Count ka matlab hi yahi hai.

### Values ke baare me sawaal

- Kya value negative ho sakti hai? **Haan**. Loss.
- Kya har value negative ho sakti hai? **Haan**. Baarish ka hafta.
- Kitni badi? **-10^9 se 10^9 tak.** `int` isse rakh leta hai, aur count zyada se zyada `10^5` hai.

> **Note:** "Kya har value negative ho sakti hai?" yahan sabse zaroori sawaal hai. Agar jawab haan hai, to `0` jaisi koi bhi shuruaati value jhooth hai: ho sakta hai `0` list me ho hi nahi.

### Output ke baare me sawaal

- Sabse chhota count kya hai? **1**: sabse badi value list me kam se kam ek baar hai.
- Sabse bada count kya hai? **n**, jab har din barabar ho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
550 720 610 720 900 480 900 900   ->  900 3
```

**Kyun ye example?** Raaste me best do baar badalta hai (`550`, phir `720`, phir `900`), aur `900` aane se pehle `720` dohraata hai. Jo count dobara shuru nahi hota, wo yahan galat hoga.

```text
-700 -300 -900 -300 -1200         ->  -300 2
```

**Kyun ye example?** Har din loss hai. Jawab ek negative number hai, aur wo do baar aata hai.

```text
5 5 5                             ->  5 3
```

**Kyun ye example?** Har value barabar hai, isliye count `n` hai. Box 0 ke baad best kabhi nahi badalta.

Hand run ke liye hum pehla example lenge. Isme aath values, best ke do badlaav aur teen repeats hain: ek list me har case.

Kuch observations:

- Ye lesson ka max pattern hai, **ek aur variable** ke saath: `count`, `best` ke saath chalta hai.
- Jab **naya** best milta hai, to purana count purane best ke baare me tha. Ab uska koi matlab nahi, isliye wo dobara `1` se shuru hota hai.
- Jab best ke **barabar** value milti hai, to count `1` badhta hai.
- Chhoti value kuch nahi badalti.

### Brute force

Sabse seedha idea do walks hai: pehle sabse badi value dhoondho, phir dobara chalo aur use gino.

```python
biggest = max(days)
times = 0
for x in days:
    if x == biggest:
        times += 1
```

Ye sahi hai aur phir bhi `O(n)` hai. Par statement ek walk maangta hai, aur do-variable walk hi wo pattern hai jiski practice chahiye: ye tab bhi kaam karta hai jab numbers ek-ek karke aate hain aur dobara padhe nahi ja sakte.

### Optimal

Hum box 0 se shuru karte hain: `best = a[0]` aur `count = 1`, kyunki wo value ek baar dekh li. Phir har `i` ke liye `1` se:

- agar `a[i] > best`: `best = a[i]` aur `count = 1`;
- warna agar `a[i] == best`: `count += 1`.

```python
def max_and_its_count(a):
    best = a[0]
    count = 1
    for i in range(1, len(a)):
        if a[i] > best:
            best = a[i]
            count = 1
        elif a[i] == best:
            count += 1
    return best, count
```

Chalo `550 720 610 720 900 480 900 900` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: `best = 550`, `count = 1`.
- `i = 1`: `720 > 550`, naya best. `best = 720`, `count = 1`.
- `i = 2`: `610` chhota hai. Koi badlaav nahi.
- `i = 3`: `720 == 720`. `count = 2`.
- `i = 4`: `900 > 720`, naya best. `best = 900`, `count = 1`.
- `i = 5`: `480` chhota hai. Koi badlaav nahi.
- `i = 6`: `900 == 900`. `count = 2`.
- `i = 7`: `900 == 900`. `count = 3`.

Jawab `900 3` hai, expected output jaisa hi.

Ek galat raasta jo dekhna chahiye: agar naye best par `count = 1` bhool gaye, to `720` ka count `900` me chala jaata hai. Do alag `if` ke roop me likha wo code `900 6` print karta hai, kyunki wo har us baar ginta hai jab best badha ya barabar aaya. Ek aur fisalna hai `best = 0` aur `count = 0` se shuru karna. `-700 -300 -900 -300 -1200` par kuch bhi `0` se bada ya barabar nahi, isliye code `0 0` print karta hai, aur `0` list me hai hi nahi. **Seekh: count ek value ka hota hai. Value badle to count dobara shuru hota hai. Aur best ko asli box se shuru karo, andaaze se nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `best`, `a[0]` se aur `count`, `1` se shuru hota hai? Haan.
- Kya loop `i = 1` se shuru hota hai, taaki box 0 do baar na gine? Haan.
- Kya naya best `count = 1` karta hai? Haan.
- Kya ye `else if` hai, taaki naya best barabar bhi na gina jaaye? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: kab naya best aata hai aur kab barabar value count me judti hai.

[[visual:max-and-its-count-dry-run]]

### Time complexity kya hai?

Ek walk, har box par ek ya do comparisons, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: `best` aur `count`.

### Dilchasp observations

- Ek walk me do variables saath chal sakte hain. Niyam ye hai ki har ek ke liye tay karo ki "bada", "barabar" aur "chhota" par kya hota hai.
- Tests ka kram maayne rakhta hai: pehle `>` jaancho, phir `==`. `else if` ke saath har box theek ek branch leta hai.
- `a[0]` se shuru karna kisi bhi values ke liye chalta hai. `0` se shuru karna tabhi chalta hai jab pata ho ki koi value `>= 0` hai.

### Aam galtiyan

- Naye best par count ko `1` par reset na karna.
- `best` ko `0` se shuru karna, jo tab fail hota hai jab har value negative ho.
- `count = 1` ke baad loop `0` se shuru karna, jo box 0 ko do baar ginta hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek din, har din barabar, har din loss, aisa best jo kai baar badalta hai, aisa best jo sirf ek baar bilkul aakhir me aata hai, values `-1000000000` aur `1000000000`, aur `75000` dinon ki lambi lists.

### Interview follow-ups

- "Wo pehla din bhi lautao jab best aaya." Naya best aane par `best` ke saath `i` bhi save karo.
- "Yahi sabse chhoti value ke liye karo." `>` ko `<` me palto; count ka logic same rehta hai.

**Reflection naye idea ko purane se jodta hai: count, counting pattern hi hai, par wo max pattern se bandha hai, isliye jab bhi max badalta hai wo dobara shuru hota hai.**
