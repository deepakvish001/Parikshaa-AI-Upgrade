## Samasya

**Hume list `a` aur list `b` milti hain. Ek function likho jo `b` ki har value, kram se, `a` ke ant me jode, aur khud `a` ko badle. `a` ka naya size aur `a` print karo.**

```text
Input          Output
3              8
4 -2 9         4 -2 9 1 -6 3 8 -1
5
1 -6 3 8 -1
```

`a` apni `3` values aage rakhti hai. `b` ki `5` values apne kram me uske baad aati hain, to naya size `3 + 5 = 8` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Function `a` ko badle, ya nayi list lautaye?" Yahan use **`a` badalna** hai, aur yahi ek jawab tay karta hai ki `a` kaise bheji jaayegi.

Chalo statement ko uske **key hisson** me todte hain:

- Do lists: `a` me `n` values aur `b` me `m` values.
- `b` ki values `a` ke **ant** me jaati hain, **b ke apne kram** me.
- Function **kuch nahi lautata**. Badlaav **caller ki** `a` me dikhna chahiye.
- Hum naya size, `n + m`, aur phir `a` print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void appendAll(vector<long long>& a, const vector<long long>& b) {
    // add every value of b to the end of a
}
```

Dono parameters dekho. `a` par bina `const` ke `&` hai: function use badal sakta hai, aur badlaav caller tak pahunchta hai. `b` par `const &` hai: na copy, na badlaav.

### Lists ke baare me sawaal

- Kya `a` khaali ho sakti hai? **Haan** (`n = 0`, ek khaali line).
- Kya `b` khaali ho sakti hai? **Haan**, aur tab `a` nahi badalti.
- Kya dono khaali ho sakti hain? **Haan**: `0` aur ek khaali line print karo.
- Kitni lambi? **Har ek 3·10^4 tak.**
- Values kitni badi? **-10^9 se 10^9 tak**, isliye `long long` / `long`.

> **Note:** Java me `ArrayList` parameter **reference** ki copy hai, isliye method ke andar `a.add(x)` caller ki list badalta hai. Par method ke andar `a = new ArrayList<>()` sirf local naam ko kahin aur ishara karata hai. Python lists bhi aise hi chalti hain.

### Output ke baare me sawaal

- Line 1 `n + m` hai. Line 2 poori `a`, phir poori `b`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 4 -2 9,  b = 1 -6 3 8 -1   ->  8 / 4 -2 9 1 -6 3 8 -1
```

**Kyun ye example?** Dono lists me values hain, dono sign hain, aur `b` kisi khaas kram me nahi, to ulti `b` turant dikh jaati.

```text
a = (empty),  b = 7 -7 7   ->  3 / 7 -7 7
```

**Kyun ye example?** `a` khaali shuru hoti hai, to jodne ke baad ye theek `b` hai. Ye jaanchta hai ki `a` ka size `0` ho tab bhi code chale.

```text
a = 1 2 3,  b = (empty)   ->  3 / 1 2 3
```

**Kyun ye example?** Jodne ko kuch nahi. Loop zero baar chalta hai aur `a` bina badle print hoti hai.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- `a` theek `m` values se badhti hai. Uski purani values kabhi nahi khiskti.
- `b` ke andar ka kram bana rehna chahiye, isliye hum `b` par **aage**, box 0 se chalte hain.
- Kaam `O(m)` hai: `b` ki har value ek baar chhoote hain aur `a` ki purani values ko kabhi nahi.

### Brute force

Bahut logon ka pehla idea: ek **nayi** list banao.

```python
joined = []
for x in a:
    joined.append(x)
for x in b:
    joined.append(x)
```

Agar `joined` print karein, to output sahi hai. Par kaam function se **`a` badalne** ko kehta hai, aur ye nahi badalta. Ye bina wajah poori `a` copy bhi karta hai.

### Optimal

Seedha `a` me jodo. Dynamic array ant me badhta hai, aur hume theek yahi chahiye:

```cpp
for (int i = 0; i < (int)b.size(); i++) {
    a.push_back(b[i]);
}
```

Java me ye `a.add(b.get(i))` hai. Kyunki `a` caller ki list hai, `main` ko har judi value dikhti hai.

Chalo pehle example par haath se chalate hain. `a = [4, -2, 9]`, size `3`. Ab `i` `b` par box 0 se chalta hai:

- `i = 0`: `b[0] = 1`, to `a = [4, -2, 9, 1]`, size `4`.
- `i = 1`: `b[1] = -6`, size `5`.
- `i = 2`: `b[2] = 3`, size `6`.
- `i = 3`: `b[3] = 8`, size `7`.
- `i = 4`: `b[4] = -1`, to `a = [4, -2, 9, 1, -6, 3, 8, -1]`, size `8`.

> **Note:** C++ me bina `&` ke `void appendAll(vector<long long> a, ...)` bina kisi warning ke compile aur run hota hai. Ye ek **copy** me jodta hai, function khatam hote hi copy phenk di jaati hai, aur `main` purani `a` print karta hai. Chhoota hua `&` ek chupa hua bug hai.

Ek galat raasta jo dekhna chahiye: Python me pehli koshish me log aksar function ke andar `a = a + b` likhte hain. Lagta hai ki lists jud gayi, par `a + b` ek **nayi** list banata hai, aur `a = ...` sirf function ka apna naam badalta hai. Caller ki list ko koi nahi chhoota. **Seekh: caller ki list badalni ho to us par method bulao (`append`, `push_back`, `add`); parameter ko nayi list assign mat karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya C++ me `a` par `&` hai? Haan.
- Kya `b` par **aage**, box 0 se chala gaya? Haan.
- Kya function `a` ko nayi list assign karne se bachta hai? Haan: ye sirf `push_back` / `add` bulata hai.
- Kya khaali case surakshit hai? Haan: `m = 0` par loop kuch nahi karta.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par function ko kadam-kadam chalte dekhte hain: `b` ka har box aur `a` ka wo ant jahan wo pahunchta hai.

[[visual:join-two-lists-dry-run]]

### Time complexity kya hai?

`b` ki har value average me `O(1)` kaam se ek baar judti hai, to time complexity `O(m)` hai. Padhna aur print karna `O(n + m)` leta hai.

### Space complexity kya hai?

`a` `m` values se badhti hai, to `O(m)` aur memory.

### Dilchasp observations

- Function kuch nahi lautata aur phir bhi reference ke zariye apna poora kaam karta hai.
- `b` par `const &` aur `a` par saada `&` signature me hi bata dete hain ki kaun padha jaata hai aur kaun badla.
- C++ me `a.insert(a.end(), b.begin(), b.end())` bhi hai, aur Java me `a.addAll(b)`. Ye wahi loop tumhare liye chalate hain.

### Aam galtiyan

- C++ me `a` ko by value lena, jisse `main` ko badlaav kabhi nahi dikhta.
- Function ke andar Python me `a = a + b` ya Java me `a = new ArrayList<>(...)`.
- `b` par ulta chalna, jo use ulta kar deta hai.
- Bhool jaana ki koi bhi list khaali ho sakti hai.

### Edge cases jo hamare tests jaanchte hain

Dono lists khaali, `a` khaali, `b` khaali, har ek me ek value, saari values barabar, badhte kram wali `b` (taaki ulti `b` aasaani se pakdi jaaye), extreme values, aur har ek me `3·10^4` tak values wali lists.

### Interview follow-ups

- "Agar `appendAll(a, a)` bulao to kya hoga?" Tab `b` wahi list hai jo `a`, to har `push_back` ke saath `b.size()` badhta hai aur hamara loop kabhi khatam nahi hota. Loop se pehle `int m = b.size()` bacha lo.
- "`k` lists kaise jodoge?" Har list ke liye kram se ek baar `appendAll` bulao.

**Reflection naye idea ko purane se jodta hai: list ko reference se bhejna bilkul ek `int&` bhejne jaisa hai, bas ab jo badalta hai wo poori list hai.**
