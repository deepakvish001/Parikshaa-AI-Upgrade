## Samasya

**Students ek line me khade hain, har ek ke paas ek badge number hai. Pehla aur aakhri badge swap karo, baaki sabko apni jagah rehne do, aur nayi line print karo, function `swapEnds(a)` ka use karke.**

```text
Input          Output
5              6 3 9 27 14
14 3 9 27 6
```

Pehla badge `14` peeche jaata hai, aakhri badge `6` aage aata hai, aur beech ke `3 9 27` jahan the wahin rehte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Aksar sabse chhota input hi tay karta hai ki code ko alag case chahiye ya nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Hume line ke kram me `n` **badge numbers** milte hain.
- Sirf **do boxes badalte hain**: pehla aur aakhri. Baaki har badge apne box me rehta hai.
- Swap ke baad hum **poori line** print karte hain, ek line me single spaces ke saath.
- Function `swapEnds(a)` array ko **wahin (in place)** badalta hai. Ye naya array nahi lautata.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void swapEnds(vector<int>& a) {
    // swap a[first box] and a[last box]
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array, reference se, taaki badlaav `main` ko dikhe) aur bahar kuch nahi aata.

### Line ke baare me sawaal

- Kya line me sirf ek student ho sakta hai? **Haan**, `n` `1` ho sakta hai.
- Kya do ho sakte hain? **Haan**. Tab swap line ko ulta kar deta hai.
- Pehla student kis box me hai? **Box `0`.** Aur aakhri? **Box `n - 1`.**

### Badges ke baare me sawaal

- Kya do badges barabar ho sakte hain? **Haan**, pehla aur aakhri bhi.
- Badge kitna bada ho sakta hai? **10^9 tak**, jo `int` me aa jaata hai.

> **Note:** "Aakhri box ka index kya hai?" poochhna bahut aasan lagta hai. Par aakhri box ke liye `a[n]` likhna array ki sabse aam galtiyon me se ek hai, isliye ek baar zor se `n - 1` bolo.

### Output ke baare me sawaal

- Ek line me `n` numbers, single spaces, aakhir me koi space nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
14 3 9 27 6   ->  6 3 9 27 14
```

**Kyun ye example?** Ye normal case hai: siron par alag values aur beech me kuch values jo hilni nahi chahiye.

```text
8 5   ->  5 8
```

**Kyun ye example?** Do students me beech hota hi nahi. Pehla box `0` hai aur aakhri box `1`, ek-doosre ke bilkul paas.

```text
42   ->  42
```

**Kyun ye example?** Ek student ho to pehla box aur aakhri box **ek hi box** hai, `0`. Hume jaanchna hai ki hamara swap is case ko na tode.

Haath se chalane ke liye hum pehla example lenge, kyunki isme dono sire hilte hain aur beech wahin rehta hai.

Kuch observations:

- Sirf boxes `0` aur `n - 1` chhue jaate hain. Swap beech ko na padhta hai na likhta hai.
- Swap ko **ek value kahin rakhne ki jagah** chahiye, jab tak doosri value andar aati hai.
- `n = 1` par "pehla" aur "aakhri" ek hi box hai, isliye use khud se swap karne par wo waisa hi rehna chahiye.

### Brute force

Sabse seedha idea: ek bilkul nayi list banao. Aakhri value pehle rakho, phir beech ki values kram se copy karo, phir pehli value aakhir me rakho.

```python
b = [a[n - 1]]
for i in range(1, n - 1):
    b.append(a[i])
b.append(a[0])
```

Ye `n >= 2` ke liye sahi hai, par `n = 1` par wahi value do baar daal deta hai, isliye `if n == 1` wala case chahiye. Aur jab sirf do values badalti hain, tab bhi ye line ki har value copy karta hai.

### Optimal

Chalo dono boxes ko seedha swap karte hain. Do glass socho, ek me doodh aur ek me juice. Unhe badalne ke liye **teesra glass** chahiye. Doodh khaali glass me daalo, juice doodh wale glass me daalo, phir teesre glass ka doodh juice wale glass me daalo.

Code me teesra glass ek variable `temp` hai:

```python
def swap_ends(a):
    n = len(a)
    temp = a[0]
    a[0] = a[n - 1]
    a[n - 1] = temp
```

Chalo `14 3 9 27 6` par haath se chalate hain, index 0 se shuru karke. Yahan `n = 5` hai, to aakhri box `4` hai.

- `temp = a[0]`: `temp = 14`.
- `a[0] = a[4]`: box `0` `6` ban jaata hai. Line `6 3 9 27 6` hai. `14` array se chala gaya, par `temp` me surakshit hai.
- `a[4] = temp`: box `4` `14` ban jaata hai. Line `6 3 9 27 14` hai. Ho gaya.

Ab `n = 1` aur `42`: `temp = a[0] = 42`, phir `a[0] = a[0]`, abhi bhi `42`, phir `a[0] = temp = 42`. **Koi alag case nahi chahiye.**

Ek galat raasta jo dekhna chahiye: pehli koshish aksar do lines hoti hai, `a[0] = a[n - 1]` aur phir `a[n - 1] = a[0]`. Hamare example par pehli line box `0` ko `6` bana deti hai, aur doosri line wahi `6` wapas box `4` me copy kar deti hai. Line `6 3 9 27 6` ban jaati hai: `14` gayab ho gaya. **Seekh: assignment purani value mita deta hai. Agar purani value abhi chahiye, to pehle uski copy bana lo.**

> **Note:** Ek aur galat raasta hai `temp = a[0]; a[0] = a[n]; a[n] = temp;`. Boxes `0` se `n - 1` tak hain, isliye `a[n]` maujood hi nahi. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai; C++ chupchaap us memory ko padhta aur likhta hai jo hamari nahi hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya aakhri box ke liye `n - 1` use kiya, kabhi `n` nahi? Haan.
- Kya `temp` ko value box `0` overwrite hone se **pehle** milti hai? Haan, ye pehli line hai.
- Kya function caller ka array badalta hai? C++ me hum `vector<int>&` dete hain; Java aur Python me array share hota hai.
- Kya `n = 1` chalta hai? Haan, jaise humne haath se jaancha.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: boxes ek-ek karke bharte hain, phir teen kadam me `temp`, box `0` aur box `n - 1` badalte hain.

[[visual:swap-ends-dry-run]]

### Time complexity kya hai?

Swap khud teen assignments hai, to ye `O(1)` hai. Line padhna aur print karna `O(n)` hai, to poore program ki time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: bas `temp`. Brute force ko apni nayi list ke liye `O(n)` extra chahiye.

### Dilchasp observations

- Teen line wala swap ek pattern hai jo tum baar-baar use karoge: array ulta karne me, sorting me, har jagah.
- Achha swap `n = 1` par apne aap chalta hai. Jab hal ko sabse chhote input ke liye alag case chahiye, to poochho ki kya koi saaf idea use hata sakta hai.
- `a[0]` aur `a[n - 1]` har array ke do sire hain. Inhe ek baar sahi likhne ki practice kaam ki hai.

### Aam galtiyan

- Bina temporary ke swap karna, jisse dono siron par ek hi value aa jaati hai.
- Aakhri box ke liye `a[n]` use karna.
- C++ me `&` ke bina `vector<int> a` dena, jisse function ek copy swap karta hai aur `main` purani line print karta hai.
- Aakhri badge ke baad space print karna.

### Edge cases jo hamare tests jaanchte hain

Ek student, do students, teen students, siron par barabar badges, saare badges barabar, sabse chhote aur sabse bade badges, aur `5·10^4` students ki lambi lines.

### Interview follow-ups

- "Kya bina temporary ke swap kar sakte ho?" Numbers ke saath `a = a + b; b = a - b; a = a - b` chalta hai par overflow ho sakta hai. Temporary zyada saaf aur surakshit hai.
- "Ab poore array ko wahin ulta karo." Box `0` ko box `n - 1` se swap karo, box `1` ko box `n - 2` se, aur aise hi, jab tak dono pointers mil na jaayein.

**Reflection naye idea ko purane se jodta hai: do array boxes ka swap wahi teen kadam wala swap hai jo tum do variables ke liye jaante ho, bas naamon ki jagah indexes.**
