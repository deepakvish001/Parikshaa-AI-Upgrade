## Samasya

**Ek dukaan me `n` items hain jinke daam hain. Ek price list print karo jisme har line item number (`1` se shuru), ek colon, ek space aur daam ho, function `printNumbered(a)` ka use karke.**

```text
Input              Output
5                  1: 40
40 15 120 15 60    2: 15
                   3: 120
                   4: 15
                   5: 60
```

Daam `40` box `0` me baitha hai par item `1` hai. Daam `60` box `4`, aakhri box, me baitha hai aur item `5` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Output wale problem me sahi format bhi jawab ka hissa hai: ek galat space matlab galat jawab.

Chalo statement ko uske **key hisson** me todte hain:

- Hume board ke kram me `n` **daam** milte hain.
- Hum **`n` lines** print karte hain, har item ke liye ek. Ek bhi kam nahi.
- Har line hai **number, colon, space, daam**: `3: 120`.
- **Zaroori hissa**: numbers `1` se shuru hote hain, par array ke boxes `0` se. Jo number hum print karte hain wo box index nahi hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void printNumbered(const vector<int>& a) {
    // for every box: print its item number, ": ", and the price
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array, jise hum sirf padhte hain) aur bahar kya aata hai (screen par lines).

### Daamon ke baare me sawaal

- Kya do daam barabar ho sakte hain? **Haan**. Phir bhi har item ko apni line milti hai.
- Daam kitna bada ho sakta hai? **10^6 tak.** `int` kaafi hai.
- Kya list me sirf ek item ho sakta hai? **Haan**, `n` `1` ho sakta hai.

### Output ke baare me sawaal

- Pehla number kya hai? **`1`.**
- Aakhri number kya hai? **`n`**, box `n - 1` wale item ke liye.
- Colon ke baad kitne spaces? **Theek ek.** Colon se pehle koi nahi.

> **Note:** "Aakhri line kya hai?" poochhna loop jaanchne ka tez tareeka hai. Agar tum aakhri line zor se bol sakte ho (`5: 60`), to jaanch sakte ho ki tumhara loop sach me use print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
40 15 120 15 60   ->  1: 40 ... 5: 60
```

**Kyun ye example?** Ye paanch items ki normal list hai, aur unme se do ka daam same `15` hai. Barabar daamon se numbering nahi badalni chahiye.

```text
7   ->  1: 7
```

**Kyun ye example?** Ye sabse chhoti list hai. Sirf ek box hai, box `0`, aur use item `1` ki tarah print hona hai.

```text
10 20 30 40 50 60 70 80 90 100   ->  ... 10: 100
```

**Kyun ye example?** Das items me aakhri number do digit ka hai. Hamare code me kuch khaas nahi hota, par ye achha check hai ki hum numbers print karte hain, akele characters nahi.

Haath se chalane ke liye hum pehla example lenge: pattern dekhne ke liye paanch boxes kaafi hain, aur dimaag me rakhne ke liye kam bhi.

Kuch observations:

- Har item **ek baar, kram se** print hota hai. Yani saare boxes par ek loop, `i = 0` se `n - 1` tak.
- Item number aur box index me hamesha theek `1` ka fark hai: **number = index + 1**.
- Daam bas `a[i]` hai. Hum use badalte nahi.

### Brute force

Sabse seedha idea indexes ke baare me sochta hi nahi. Ek alag counter `number` rakho, use `1` se shuru karo, aur har item ke baad `1` jodo.

```python
number = 1
for p in prices:
    print(str(number) + ": " + str(p))
    number += 1
```

Ye sahi hai. Par ye **do cheezon ko saath-saath** chalata hai: loop daamon par chalta hai, aur `number` ko bhi uske saath chalna padta hai. Agar galti se ek line hil gayi (jaise print se pehle `number += 1`), to poori list khisak jaati hai. Index pehle se position batata hai, to hum seedha wahi use kar sakte hain.

### Optimal

Chalo index use karte hain. Loop variable `i` box number hai, aur item number `i + 1` hai.

```python
def print_numbered(a):
    n = len(a)
    for i in range(n):
        print(str(i + 1) + ": " + str(a[i]))
```

Chalo `40 15 120 15 60` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: `a[0] = 40`, number `0 + 1 = 1`. `1: 40` print karo.
- `i = 1`: `a[1] = 15`, number `2`. `2: 15` print karo.
- `i = 2`: `a[2] = 120`, number `3`. `3: 120` print karo.
- `i = 3`: `a[3] = 15`, number `4`. `4: 15` print karo.
- `i = 4`: `a[4] = 60`, number `5`. `5: 60` print karo. Phir `i = 5`, aur `5 < 5` false hai, to loop ruk jaata hai.

Ek galat raasta jo dekhna chahiye: kisi ko yaad hai "aakhri index `n - 1` hai" aur wo loop `for (i = 0; i < n - 1; i++)` likh deta hai. Hamare example par ye `i = 3` ke baad ruk jaata hai, to `5: 60` kabhi print nahi hota. Aakhri index `n - 1` hai, aur isi wajah se condition `i < n` hai: ye `i` ko `n - 1` tak pahunchne deti hai. **Seekh: "aakhri index `n - 1`" aur "loop jab tak `i < n`" ek hi baat kehte hain. Dono ko milaane se aakhri item kho jaata hai.**

> **Note:** Doosri aam phisalan hai `i + 1` ki jagah `i` print karna. Tab list `0: 40` se shuru hoti hai. Har daam sahi hai aur har number galat, jo sirf daam dekhne par aasani se chhoot jaata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop `i = 0` se `n - 1` tak chalta hai? Haan, `i < n`.
- Kya hum `i` nahi, `i + 1` print karte hain? Haan.
- Kya format `number: daam` ek space ke saath hai? Haan, hum beech me `": "` print karte hain.
- Kya `4·10^4` lines ke liye output tez hai? Hum text banakar ek baar print karte hain (C++ aur Java), ya har line buffered stream me likhte hain (Python).

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: pointer `i` boxes par chalta hai, aur har kadam ek numbered line print karta hai.

[[visual:numbered-list-dry-run]]

### Time complexity kya hai?

`n` boxes par ek loop, har box par `O(1)` kaam, to time complexity `O(n)` hai.

### Space complexity kya hai?

Daamon ke array aur output text ke liye `O(n)`. Loop ko khud `O(1)` extra chahiye.

### Dilchasp observations

- Index `i` do kaam karta hai: ye box `a[i]` chunta hai aur, `+ 1` ke saath, wo number deta hai jo log dekhte hain.
- `i < n` aur "aakhri index `n - 1`" ek hi tathya hain. Inhe jodi ki tarah yaad karo.
- Brute force me counter aur loop alag-alag bhatak sakte the. Index use karne se ye khatra hat jaata hai.

### Aam galtiyan

- `i + 1` ki jagah `i` print karna, jisse list `0:` se shuru hoti hai.
- `i < n - 1` ya `i <= n - 2` lagana, jisse aakhri item kho jaata hai.
- `i <= n` lagana, jisse loop `a[n]` padhta hai, jo box hai hi nahi.
- `3 : 120` ya `3:120` likhna: spaces bilkul match hone chahiye.

### Edge cases jo hamare tests jaanchte hain

Ek item, do items, saare daam barabar, item number ke barabar daam, do aur zyada digit wale item numbers, sabse chhote aur sabse bade daam, aur `4·10^4` items ki lambi lists.

### Interview follow-ups

- "List ko aakhri item se pehle tak print karo, par har item ka apna number rakho." `i` ko `n - 1` se `0` tak neeche chalao aur phir bhi `i + 1` print karo.
- "Sirf `100` se mehenge items ko `1, 2, 3, ...` number do." Ab number `i + 1` nahi hai; tumhe alag counter chahiye, jo brute force wala idea hai, sahi wajah se use kiya hua.

**Reflection naye idea ko purane se jodta hai: index `0` se gini gayi position hai, aur `1` jodne se wo position ban jaati hai jo log `1` se ginte hain.**
