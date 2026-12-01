## Samasya

**`n` temperature readings di hain (aksar negative, kabhi barabar). Sabse badi reading aur wo pehla index jahan wo aati hai print karo, ek recursive function `bestIndexFrom(a, i)` se jo ek index lautata hai.**

```text
Input                      Output
6                          -15 1
-40 -15 -32 -15 -50 -21
```

Sabse garam reading `-15` hai. Ye index 1 par aur phir index 3 par aati hai, aur hum pehla wala, 1, print karte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Maximum ke liye poochho "kya har value negative ho sakti hai?" aur "tie par kya print karna hai?". Har jawab code ki ek line badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` readings ka **ek array** milta hai.
- Hum **do numbers** print karte hain: sabse badi reading **aur** uska index. Dono chahiye.
- Tie par hum **pehla** index print karte hain. Ye zaroori hai.
- Hume `bestIndexFrom(a, i)` **recursively** likhna hai, array reference se aur saath me ek index.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int bestIndexFrom(const vector<long long>& a, int i) {
    // base case: one value left
    // recursive case: compare a[i] with the best of the rest
}
```

Value ki jagah **index** kyun lautayein? Kyunki index `k` se dono jawab mil jaate hain: value `a[k]` hai aur position `k`. Jo function value lautata hai use position ke liye doosri search karni padti.

### Array ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi.** `n ≥ 1`, to jawab hamesha hai.
- Kitna lamba? **5000 tak**, to 5000 calls tak gehra.
- Kya reading negative ho sakti hai? **Haan.** Cold room me zyaadatar hoti hain.
- Kya readings barabar ho sakti hain? **Haan**, aur sabse badi bhi dohra sakti hai.

### Output ke baare me sawaal

- Tie par kaunsa index? **Pehla wala.**
- Kya index 0 se shuru hai? **Haan.**

> **Note:** "Kya har value negative ho sakti hai?" base case tay karta hai. Agar jawab haan hai, to function ko kabhi 0 ko "ab tak sabse bada" maan kar shuru nahi karna chahiye, kyunki 0 shayad array me hai hi nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1
-7     ->  -7 0
```

**Kyun ye example?** Ek reading. Jawab wahi reading aur index 0 hai, bina kisi comparison ke. Yahi hamara base case hai.

```text
5
1 2 3 4 5   ->  5 4
```

**Kyun ye example?** Sabse badi value bilkul aakhri hai, to jawab sabse gehri call se aata hai aur poora upar tak jaata hai.

```text
6
-40 -15 -32 -15 -50 -21   ->  -15 1
```

**Kyun ye example?** Har reading negative hai, to 0 se shuru karna fail hota hai. Aur sabse badi value do baar aati hai, to strict `>` 1 ki jagah index 3 deta hai. Ek example dono jaal jaanchta hai. Hum ise haath se chalane ke liye lenge.

Kuch observations:

- `a[i ..]` ka sabse bada ya to khud `a[i]` hai ya `a[i + 1 ..]` ka sabse bada. Aur kuch nahi.
- Jab sirf `a[n - 1]` bacha ho, wo apne hisse ka sabse bada hai, to base case `i == n - 1` hai aur ye `i` lautata hai.
- `a[i]` aur `a[j]` me tie par index `i` chhota hai (wo left me hai), to `i` jeetna chahiye.

### Brute force

Do simple loops: ek sabse badi value dhoondhne ke liye, ek ye dhoondhne ke liye ki wo pehli baar kahan aati hai.

```python
best = a[0]
for x in a:
    if x > best:
        best = x
k = 0
while a[k] != best:
    k += 1
```

Ye sahi hai aur `O(n)` hai. Dhyan do ye `best` ko `a[0]` se shuru karta hai, ek asli reading se, 0 se nahi. Par ye do pass hain aur recursion nahi, aur yahan baat recursive roop ki hai.

### Optimal

Hum **leap of faith** lagate hain. Maan lo `bestIndexFrom(a, i + 1)` pehle se `j` lautata hai, `a[i + 1 ..]` me sabse badi value ka pehla index. To `a[i ..]` ka poora jawab ek comparison hai:

```python
def best_index_from(a, i):
    if i == len(a) - 1:
        return i
    j = best_index_from(a, i + 1)
    if a[i] >= a[j]:
        return i
    return j
```

**Base case** ek value bachi hai: `i` lautao. **Recursive case** `a[i]` ko `a[j]` se `>=` ke saath compare karta hai. Agar `a[i]` bada hai, `i` jeetta hai. Agar dono barabar hain, tab bhi `i` jeetta hai, kyunki wo pehle wala index hai. Warna `j` jeetta hai.

Chalo ise `-40 -15 -32 -15 -50 -21` par haath se chalate hain, sabse gehri call se upar ki taraf:

- `bestIndexFrom(a, 5)` base case hai aur 5 lautata hai (`a[5] = -21`).
- `i = 4`: `a[4] = -50`, `a[5] = -21`. Kya `-50 >= -21`? Nahi. 5 lautao.
- `i = 3`: `a[3] = -15`, `a[5] = -21`. Kya `-15 >= -21`? Haan. 3 lautao.
- `i = 2`: `a[2] = -32`, `a[3] = -15`. Nahi. 3 lautao.
- `i = 1`: `a[1] = -15`, `a[3] = -15`. Kya `-15 >= -15`? Haan, tie. 1 lautao.
- `i = 0`: `a[0] = -40`, `a[1] = -15`. Nahi. 1 lautao.

To `bestIndexFrom(a, 0) = 1`, aur hum `a[1] = -15` aur `1` print karte hain.

> **Note:** Tie `i = 1` par tay hota hai, stack ke beech me gehre. `>=` ki jagah `>` hota to wo frame 3 lautaata, aur uske upar ka har frame 3 hi upar bhejta. Ek frame me ek character aakhri jawab badal deta hai.

Ek galat raasta jo dekhna chahiye: aam pehla version `maxFrom(a, i)` hota hai jo value lautata hai, base case `if i == n: return 0` ke saath, "kuch nahi ka sabse bada 0 hai". Ye arrays chapter ke positive examples par chal jaata hai. Hamare sample par ye 0 lautata hai, aur 0 array me hai hi nahi. **Seekh: base case ko apne hisse ka asli jawab lautana chahiye. Ek value ka sabse bada wahi value hai; "kuch nahi ka sabse bada" hota hi nahi, to ek value bachne par ruko.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `i == n - 1` hai, jo `i` lautata hai? Haan, aur `n ≥ 1` ka matlab ye hamesha pahuncha jaata hai.
- Kya hum `>=` se compare karte hain, taaki tie par pehla index rahe? Haan.
- Kya hum `a[k]` aur `k` print karte hain, pehle value? Haan.
- Kya C++ me array reference se jaata hai? Haan, `const vector<long long>&`.
- Kya gehraai surakshit hai? Zyada se zyada 5000 frames; Python apni limit 20000 kar leta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam base case aur ek comparison me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har frame apni reading ko apne baad wali best reading se compare karta hai.

[[visual:array-max-recursive-dry-run]]

### Time complexity kya hai?

`n` calls hain, har ek me ek comparison, to time complexity `O(n)` hai.

### Space complexity kya hai?

Ek saath call stack par `n` frames tak, to `O(n)`. Loop version `O(1)` hai.

### Dilchasp observations

- Index lautana value lautane se zyada kaam ka hai: value hamesha ek lookup door hai.
- `>=` aur `>` me hi "pehla index" aur "aakhri index" ka poora farq hai. Agar problem aakhri index maangti, to `>` sahi hota.
- Comparisons **wapas aate waqt** hote hain, right end se left ki taraf. Sabse pehli reading sabse aakhir me compare hoti hai, aur isiliye `>=` use jeetne deta hai.

### Aam galtiyan

- 0 ko "ab tak sabse bada" maan kar shuru karna: jab har reading negative ho tab galat.
- Strict `>`: barabar maximum ka aakhri index print karta hai.
- Base case `i == n` jiske paas lautane ko koi asli value nahi.
- Sirf value, ya sirf index print karna.

### Edge cases jo hamare tests jaanchte hain

Ek reading, sab barabar, sab negative, sabse bada pehle aur sabse bada aakhir me, sabse badi value teen baar, values `-10^9` aur `10^9`, aur 5000 readings wale arrays.

### Interview follow-ups

- "Sabse chhoti reading aur uska aakhri index nikaalo." `i` tabhi lautao jab `a[i] < a[j]`: strict `<` tie par `j` rakhta hai, jo baad wala index hai.
- "`n = 10^6` ke liye bina recursion ke karo." Ek loop, `best` index 0 se shuru.

**Reflection naye idea ko purane se jodta hai: arrays chapter ka chalta hua maximum ab "ye value" aur "baaki ka best" ke beech ek comparison ban jaata hai, aur jo tie ka niyam loop me ek `if` tha wo recursion me ek `>=` hai.**
