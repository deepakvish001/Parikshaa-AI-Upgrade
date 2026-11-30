## Samasya

**Hume `n` ride numbers milte hain, har ek `0` se `100000` tak, aur ek number `k`. Function `valuesSeenK(a, k)` ke andar har wo value lautani hai jo theek `k` baar aati hai, chhote se bade. Agar koi nahi hai, to program `NONE` print karta hai.**

```text
Input                Output
8 2                  5 9
5 3 5 9 3 3 0 9
```

Rides `5` aur `9` ke theek `2` tickets bike. Ride `3` ke `3` aur ride `0` ka `1` bika, isliye wo chhoot jaati hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is statement ka ek shabd, "theek", poora test tay kar deta hai jo hum likhenge.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **ride numbers** milte hain, har ticket ka ek. Ek hi number kai baar aata hai.
- Hume wo numbers chahiye jo **theek** `k` baar aate hain. Jo number `k + 1` baar aaye, wo jawab **nahi** hai. Ye zaroori hai.
- Jawab me kai numbers ho sakte hain. Unhe **chhote se bade** print karna hai, input ke kram me nahi.
- Jawab **khaali** bhi ho sakta hai. Tab line `NONE` hoti hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> valuesSeenK(const vector<int>& a, int k) {
    // count how many times each value appears
    // then walk the counts and keep every value whose count is k
    return found;
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array aur `k`), bahar kya aata hai (values ki ek list, shayad khaali), aur ki jawab is baat se aata hai ki **har value kitni baar aayi**.

### Array ke baare me sawaal

- Kya array khaali ho sakta hai? **Nahi**. Kam se kam 1 ticket hai.
- Kitna lamba ho sakta hai? **10^5 tickets tak.**
- Kya sorted hai? **Nahi**.

### Values ke baare me sawaal

- Kya value `0` ho sakti hai? **Haan**. To box `0` ek asli box hai.
- Sabse badi value kya hai? **100000.** Itni chhoti ki har value ka ek box ban sake.

### k ke baare me sawaal

- Kya `k` `1` ho sakta hai? **Haan**. Tab hume wo numbers chahiye jo ek baar aate hain.
- Kya `k` har count se bada ho sakta hai? **Haan**. Tab jawab `NONE` hai.

> **Note:** "Theek", "kam se kam" aur "zyada se zyada" teen alag test hain: `==`, `>=` aur `<=`. `if` likhne se pehle statement me us shabd ke neeche line kheencho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 2:  5 3 5 9 3 3 0 9   ->  5 9
```

**Kyun ye example?** Isme `1`, `2` aur `3` ke counts hain. Sirf theek count `2` jawab hai, aur count `3` jaal hai. Isme value `0` bhi hai.

```text
k = 4:  1 1 1 1 1 2   ->  NONE
```

**Kyun ye example?** Koi value theek `4` baar nahi aati, to jawab khaali hai. Value `1` `5` baar aati hai, jo `4` se zyada hai, par phir bhi jawab nahi hai.

```text
k = 2:  9 9 8 8 7 7 7   ->  8 9
```

**Kyun ye example?** Input me jawab `9` pehle aur `8` baad me aate hain, par hume unhe chhote se bade print karna hai.

Haath se chalane ke liye hum pehla example lenge. Ye chhota hai aur isme har tarah ka count hai.

Kuch observations:

- Jawab sirf har value ke **count** par tika hai, tickets ke kram par nahi.
- Ek value tab jawab hai jab uska count `k` ke **barabar** ho. Aur kuch maayne nahi rakhta.
- Agar hum values ko `0` se upar ki taraf dekhein, to jawab pehle se sorted nikalte hain.

### Brute force

Sabse seedha idea: har alag value ko poore array me dobara gino.

```python
found = []
for v in sorted(set(a)):
    if a.count(v) == k:
        found.append(v)
```

Ye sahi hai. Par `a.count(v)` har baar poora array chalta hai, to kaam lagbhag `n * n` hai. `10^5` tickets aur bahut saari alag values ke saath ye lagbhag `10^10` kadam hai: bahut dheema.

### Optimal

Hum lesson ka **count array** use karte hain. Iska size **sabse badi value + 1** hai, kyunki box `0` bhi use hota hai. Har value `x` ke liye `cnt[x] += 1` karte hain. Phir boxes ko `0` se `top` tak ek baar chalte hain:

```python
for v in range(top + 1):
    if cnt[v] == k:
        found.append(v)
```

Chalo `5 3 5 9 3 3 0 9` par `k = 2` ke saath haath se chalate hain. Yahan `top = 9`, to 10 boxes banate hain. Ginti ke baad: `cnt[0] = 1`, `cnt[3] = 3`, `cnt[5] = 2`, `cnt[9] = 2`, aur baaki `0`. Ab walk, box `0` se:

- `v = 0`: `cnt[0] = 1`. `2` nahi. Chhodo.
- `v = 1`, `v = 2`: `0`. Chhodo.
- `v = 3`: `cnt[3] = 3`. `2` nahi. Chhodo. **Jaal wala code yahi box le leta.**
- `v = 4`: `0`. Chhodo.
- `v = 5`: `cnt[5] = 2`. `k` ke barabar, to `found = [5]`.
- `v = 6`, `v = 7`, `v = 8`: `0`. Chhodo.
- `v = 9`: `cnt[9] = 2`. `found = [5, 9]`.

List `5 9` hai, pehle se badhte kram me, kyunki walk upar ki taraf jaata hai.

Ek galat raasta dekhne laayak hai: jaldi me pehli koshish `cnt[v] >= k` likh deti hai. Hamare example par ye `3 5 9` print karta hai, kyunki ride `3` ke `3` tickets bike, jo kam se kam `2` hai. Doosri chook khaali case hai. Agar kisi box me `k` nahi hai, to values print karne wala loop kuch bhi print nahi karta, aur khaali line galat jawab hai. **Seekh: "theek" ko `==` padho, aur hamesha poochho "agar kuch match na kare to?"**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya count array ka size sabse badi value **+ 1** hai? Haan, `top + 1`.
- Kya walk me box `top` shaamil hai? Haan, `v <= top`.
- Kya test `== k` hai, `>= k` nahi? Haan.
- List khaali ho to kya print hota hai? `NONE`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhein: pehle tickets boxes bharte hain, phir walk wo boxes chunta hai jinme theek `2` hai.

[[visual:seen-k-dry-run]]

### Time complexity kya hai?

Ginti me `O(n)` lagta hai aur walk me `O(top)`, zyada se zyada lagbhag `10^5` kadam. To Time complexity `O(n + top)` hai.

### Space complexity kya hai?

Count array ke liye `O(top)` extra, aur jawab ki list.

### Dilchasp observations

- Boxes ko kram me chalne se jawab muft me sorted milta hai. Hum kabhi sort nahi karte.
- Wahi walk "theek", "kam se kam" aur "zyada se zyada" wale sawaalon ka jawab deta hai. Sirf test badalta hai.
- Jawab lamba ho sakta hai: `k = 1` aur sab alag values ke saath har value print hoti hai.

### Aam galtiyan

- `>= k` likhna, jo `k` se zyada baar dikhi values bhi print kar deta hai.
- `NONE` ki jagah khaali line print karna.
- Values ko badhte kram ki jagah input ke kram me print karna.
- `top + 1` ki jagah `top` boxes banana, to sabse badi value array ke bahar likhti hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek ticket, values `0` aur `100000`, `k = 1`, `k = n`, ek value jo `k` se zyada baar dikhi (`>=` ka jaal), koi jawab hi nahi (`NONE`), aur aise jawab jo input me ulte kram me aate hain.

### Interview follow-ups

- "Wo values print karo jo kam se kam `k` baar dikhi." Test ko `>=` kar do.
- "Values `10^9` tak jaati hain." Hash map use karo, phir uski keys sort karo; ye stage S3 me aata hai.

**Reflection naye idea ko purane se jodta hai: ek count array, ek walk, aur sawaal sirf `if` ke andar ka test tay karta hai.**
