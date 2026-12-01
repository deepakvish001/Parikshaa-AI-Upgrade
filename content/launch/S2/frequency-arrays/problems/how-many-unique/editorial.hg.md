## Samasya

**Hume `n` book codes milte hain, har ek `0` se `1000000` tak. Function `uniqueCounts(a)` ke andar do numbers lautane hain: kitne alag codes aaye, aur kitne codes theek ek baar aaye.**

```text
Input                Output
8                    5 3
4 0 7 4 2 7 7 9
```

Alag codes `0`, `2`, `4`, `7` aur `9` hain, isliye pehla number `5` hai. Sirf `0`, `2` aur `9` ek baar aate hain, isliye doosra number `3` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek jawab, values ki range, poora tareeka tay kar deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **book codes** milte hain, har borrowing ka ek. Ek hi code kai baar aa sakta hai.
- Pehla jawab hai **alag** codes ki ginti. Jo code 3 baar aaye, wo `1` jodta hai, `3` nahi.
- Doosra jawab hai un codes ki ginti jo **theek ek baar** aaye. Jo code 2 baar aaye, wo yahan kuch nahi jodta.
- To jo code doosre jawab me gina jaata hai, wo pehle me bhi gina jaata hai. Doosra number kabhi pehle se bada nahi hota.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
UniqueCounts uniqueCounts(const vector<int>& a) {
    // count how many times each value appears
    // then walk the counts and fill distinct and once
    return {distinct, once};
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array), bahar kya aata hai (ek chhote record me do numbers), aur ki dono jawab is baat se aate hain ki **har value kitni baar aayi**.

### Array ke baare me sawaal

- Kya array khaali ho sakta hai? **Nahi**. Kam se kam 1 code hai.
- Kitna lamba ho sakta hai? **10^5 codes tak.**
- Kya codes dohra sakte hain? **Haan**. Poori baat yahi hai.
- Kya sorted hai? **Nahi**.

### Values ke baare me sawaal

- Kya code negative ho sakta hai? **Nahi**. Codes `0` se shuru hote hain.
- Kya code `0` ho sakta hai? **Haan**. To hamare count array ka box `0` ek asli box hai.
- Sabse bada code kya hai? **1000000.** Itna chhota hai ki har value ka ek box ban sakta hai.

> **Note:** "Value kitni badi ho sakti hai?" yahi sawaal auzaar chunta hai. Lagbhag `10^6` tak count array chalta hai. `10^9` tak hashing chahiye, jo stage S3 me aayegi.

### Output ke baare me sawaal

- Ek line me do numbers. Pehla kam se kam `1` hai, kyunki kam se kam ek code hai. Doosra `0` ho sakta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 0 7 4 2 7 7 9   ->  5 3
```

**Kyun ye example?** Isme aise codes hain jo ek baar, do baar aur teen baar aate hain, aur code `0` bhi hai. Aath numbers me teeno tarah ke count dikh jaate hain.

```text
1000000 5 1000000 5 5 1000000   ->  2 0
```

**Kyun ye example?** Koi bhi code theek ek baar nahi aata, isliye doosra jawab `0` hai. Aur isme sabse bada code `1000000` hai, jo bilkul aakhri box me rehta hai.

```text
3 3   ->  1 0
```

**Kyun ye example?** Ek book do baar li gayi. Ek alag code, aur ek baar aane wale zero codes. Jo code dohraaye, wo bhi alag gina jaana chahiye.

Haath se chalane ke liye hum pehla example lenge. Ye chhota hai, isme har tarah ka count hai, aur ye box `0` use karta hai.

Kuch observations:

- Dono jawab sirf har value ke **count** par tike hain, kram par nahi.
- Jis value ka count `0` hai, wo aayi hi nahi. Count `1` matlab "ek baar". Count `2` ya zyada matlab "dohraayi", par phir bhi "alag".
- To pehla jawab un boxes ki ginti hai jahan `cnt[v] > 0`, aur doosra un boxes ki jahan `cnt[v] == 1`.

### Brute force

Sabse seedha idea: jo codes dekh liye unki ek list rakho. Har code ke liye, agar wo list me nahi hai, to jod do. Phir us list ke har code ko poore array me dobara gino.

```python
different = []
for x in a:
    if x not in different:
        different.append(x)
once = 0
for v in different:
    if a.count(v) == 1:
        once += 1
```

Ye sahi hai. Par `x not in different` aur `a.count(v)` dono har baar poori list chalte hain, to kaam lagbhag `n * n` hai. `10^5` codes ke liye ye `10^10` kadam hain: bahut dheema.

### Optimal

Hum lesson wala **count array** lete hain. Uska size **sabse badi value + 1** hona chahiye, kyunki box `0` bhi use hota hai. Pehle sabse bada code `top` dhoondhte hain, phir `top + 1` boxes banate hain, sab `0`. Har code `x` ke liye `cnt[x] += 1` karte hain. Phir boxes ko `0` se `top` tak ek baar chalte hain:

```python
for v in range(top + 1):
    if cnt[v] > 0:
        distinct += 1
    if cnt[v] == 1:
        once += 1
```

Chalo `4 0 7 4 2 7 7 9` par haath se chalate hain. Yahan `top = 9`, to hum 10 boxes banate hain. Ginti ke baad: `cnt[0] = 1`, `cnt[2] = 1`, `cnt[4] = 2`, `cnt[7] = 3`, `cnt[9] = 1`, aur baaki `0`. Ab walk, box `0` se:

- `v = 0`: `cnt[0] = 1`. Ye `0` se zyada hai, to `distinct = 1`. Ye theek `1` hai, to `once = 1`.
- `v = 1`: `cnt[1] = 0`. Kuch nahi badalta.
- `v = 2`: `cnt[2] = 1`. `distinct = 2`, `once = 2`.
- `v = 3`: `0`. Kuch nahi.
- `v = 4`: `cnt[4] = 2`. `distinct = 3`. Ye `1` nahi, to `once` `2` hi rehta hai.
- `v = 5`, `v = 6`: `0`. Kuch nahi.
- `v = 7`: `cnt[7] = 3`. `distinct = 4`. `once` `2` hi rehta hai.
- `v = 8`: `0`. Kuch nahi.
- `v = 9`: `cnt[9] = 1`. `distinct = 5`, `once = 3`.

Jawab `5 3` hai. **Dhyaan do ki dono `if` alag hain, `if` aur `else` nahi: jis value ka count `1` hai, wo dono jawabon me judti hai.**

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar dono numbers ke liye ek hi test, `cnt[v] == 1`, lagate hain. Hamare example par ye `3 3` deta hai, kyunki `4` aur `7` dohraate hain aur alag kabhi gine hi nahi jaate. Doosri fisalan walk ke ant par hai. Agar array me `1000001` boxes hain aur loop `v < 1000000` tak chalta hai, to box `1000000` kabhi dikhta hi nahi, aur doosra sample `2 0` ki jagah `1 0` print karta hai. **Seekh: walk ko aakhri box tak pahunchna chahiye. Agar size `top + 1` hai, to loop `v <= top` hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya count array ka size sabse badi value **+ 1** hai? Haan, `top + 1`.
- Kya walk box `top` ko bhi leta hai? Haan, `v <= top`.
- Kya dono test alag `if` hain? Haan, count `1` dono me judta hai.
- Kya dono jawab `0` se shuru kiye? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par walk ko box-dar-box dekhte hain: kaunse box bhare hain, aur dono jawab kaise badhte hain.

[[visual:unique-counts-dry-run]]

### Time complexity kya hai?

`top` dhoondhna aur ginti karna `O(n)` lete hain. Walk `O(top)` leta hai, zyada se zyada lagbhag `10^6` kadam. To time complexity `O(n + top)` hai.

### Space complexity kya hai?

Count array ke liye `O(top)` extra, `top = 1000000` par lagbhag 4 MB `int`.

### Dilchasp observations

- Ek hi count array dono sawaalon ka jawab deta hai. Humne sirf test badla: "alag" ke liye `> 0`, "ek baar" ke liye `== 1`.
- Walk boxes ko kram se chalta hai, to ye codes ko chhote se bade tak list bhi kar deta hai. Yahi counting sort hai.
- Input ka kram kabhi zaroori nahi tha. Sirf ye ki har value kitni baar aayi.

### Aam galtiyan

- Dono jawabon ke liye `cnt[v] == 1` lagana, jo har dohraayi value chhod deta hai.
- `top + 1` ki jagah `top` boxes banana. Java me sabse badi value `ArrayIndexOutOfBoundsException` deti hai; C++ me ye array ke bahar likhti hai.
- Walk ko ek box pehle rok dena, to sabse badi value kabhi gini nahi jaati.
- Doosre test ke liye `else if` likhna, to count `1` wali value sirf ek jagah judti hai.

### Edge cases jo hamare tests jaanchte hain

Ek code, codes `0` aur `1000000`, har code barabar, har code alag, har code theek do baar (doosra jawab `0`), sabse bada code theek ek baar, aur `100000` codes ki lambi lists.

### Interview follow-ups

- "Ab batao kitne codes theek `k` baar aate hain." Wahi walk, test `cnt[v] == k` ke saath.
- "Codes `10^9` tak jaate hain." Count array bahut bada hai; hash map lo, wahi idea, sirf zaroori boxes ke saath.

**Reflection naye idea ko purane se jodta hai: count array "kitni baar?" ko ek box bana deta hai, aur dohraav ka har sawaal un boxes par ek walk ban jaata hai.**
