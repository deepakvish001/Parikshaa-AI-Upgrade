## Samasya

**Hume `n` stamp numbers milte hain, har ek `1` se `1000` tak. Function `leastCommon(a)` ke andar, jo numbers aate hain unme se wo lautana hai jiska count sabse chhota hai (tie par sabse chhota number).**

```text
Input              Output
7                  5
7 3 12 7 5 3 7
```

Number `7` 3 baar aata hai, `3` 2 baar, aur `12` aur `5` ek-ek baar. Sabse chhota count `1` hai, jo `5` aur `12` ka barabar hai, isliye chhota number, `5`, jawab hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Jo values kabhi nahi aatin, kya wo ginti me hain?" bachkaana lagta hai, par yahan poora jaal yahi hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **stamp numbers** milte hain, `1` se `1000` tak. Ye dohra sakte hain.
- Hume **sabse chhote count** wala number chahiye, lesson wali sabse aam value ka ulta.
- **Sirf aane wale numbers** hisse me hain. Jo stamp kisi ke paas nahi, uska count `0` hai, par wo jawab nahi.
- **Tie** par **sabse chhota number** jeetta hai.
- Hum **number** lautate hain, uska count nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int leastCommon(const vector<int>& a) {
    // count every stamp number in 1001 boxes
    // walk the boxes and keep the smallest count that is not 0
    return best;
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array), bahar kya aata hai (ek stamp number), aur ki sab kuch counts chalaate hain.

### Array ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Kam se kam 1 number hai, to jawab hamesha hota hai.
- Kitna lamba ho sakta hai? **10^5 numbers tak.**
- Kya numbers dohra sakte hain? **Haan**, bahut.

### Values ke baare me sawaal

- Sabse chhoti aur sabse badi value? **1 aur 1000.** To `1001` boxes, `0` se `1000`, kaafi hain. Box `0` kabhi use nahi hota.
- Kya `1` se `1000` tak har number aayega? **Nahi**. Zyaadatar boxes `0` reh sakte hain.

> **Note:** "Kya har box bharega?" ye sawaal tab poochho jab bhi count array par minimum dhoondh rahe ho. Khaali boxes me `0` hota hai, sabse chhota count, to jab tak unhe chhodo nahi, wahi jeetenge.

### Output ke baare me sawaal

- Ek number. Ye hamesha hota hai, kyunki list me kam se kam ek stamp hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
7 3 12 7 5 3 7   ->  5
```

**Kyun ye example?** Isme sabse chhote count par tie hai (`5` aur `12`), aur bada number `12` list me pehle aata hai. Aur numbers `1`, `2`, `4` aur kai aur kabhi nahi aate, to unke boxes `0` hain.

```text
1000 1 1000 1 1000 1   ->  1
```

**Kyun ye example?** Dono numbers 3 baar aate hain, to ye tie hai, aur dono numbers range ke do sire hain. Chhota wala, `1`, jeetna chahiye.

```text
8 8 8 2   ->  2
```

**Kyun ye example?** Ek aasan case: durlabh number list me aakhir me aata hai, aur uska count, `1`, pehla count nahi jo hume dikhta hai.

Haath se chalane ke liye hum pehla example lenge. Isme tie hai, chhodne ke liye zero hain, aur chaar alag numbers hain.

Kuch observations:

- Ye "sabse aam value" wala walk hai, ulta karke: hum sabse bada nahi, **sabse chhota** count rakhte hain.
- `0` wala box matlab "kisi ke paas nahi". Use **chhodna** hai, tulna nahi karni.
- Boxes ko `1` se `1000` tak upar chalna aur best ko sirf **strictly** chhote count par badalna, tie par sabse chhota number rakhta hai.

### Brute force

Sabse seedha idea: list ke har number ke liye use poori list me gino, aur sabse achha rakho.

```python
best = a[0]
for x in a:
    if a.count(x) < a.count(best) or (a.count(x) == a.count(best) and x < best):
        best = x
```

Ye sahi hai, aur ye kabhi un numbers ko nahi dekhta jo list me nahi hain, to isme zero wala jaal nahi. Par har `a.count` saare `n` numbers chalta hai. `10^5` numbers ke liye ye lagbhag `10^10` kadam hain.

### Optimal

Hum ek baar ginte hain, phir boxes chalte hain.

1. `1001` boxes banao, sab `0`, aur har `x` ke liye `cnt[x] += 1` karo.
2. `best_count` ko **har asli count se upar** shuru karo, jaise `n + 1`. Tab pehla aane wala number hamesha best ban jaata hai.
3. `v` ko `1` se `1000` tak chalao. Agar `cnt[v] > 0` aur `cnt[v] < best_count`, to `v` ko naya best lo.

```python
for v in range(1, MAXV + 1):
    if cnt[v] > 0:
        c = cnt[v]
        if c < best_count:
            best = v
            best_count = c
```

Chalo `7 3 12 7 5 3 7` par haath se chalate hain, jahan `n = 7`. Ginti ke baad: `cnt[3] = 2`, `cnt[5] = 1`, `cnt[7] = 3`, `cnt[12] = 1`, aur baaki har box `0`. Hum `best_count = 8` se shuru karte hain. Ab walk, `v = 1` se:

- `v = 1`, `v = 2`: count `0`. Chhodo.
- `v = 3`: count `2`. Kya `2 < 8`? Haan. `best = 3`, `best_count = 2`.
- `v = 4`: `0`. Chhodo.
- `v = 5`: count `1`. Kya `1 < 2`? Haan. `best = 5`, `best_count = 1`.
- `v = 6`: `0`. Chhodo.
- `v = 7`: count `3`. Kya `3 < 1`? Nahi.
- `v = 8` se `v = 11`: `0`. Chhodo.
- `v = 12`: count `1`. Kya `1 < 1`? Nahi. To `5` hi rehta hai.
- `v = 13` se `v = 1000`: `0`. Chhodo.

Jawab `5` hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `cnt[v] > 0` wala test bhool jaate hain. Tab `v = 1` par count `0` sabse chhota hota hai, aur code `1` lautata hai, ek aisa stamp jo kisi ke paas nahi. Doosri fisalan `<` ki jagah `<=` hai: `v = 12` par `1 <= 1` sach hai, to `12` `5` ki jagah le leta hai, aur tie par **sabse bada** number milta hai. **Seekh: counts par minimum me khaali boxes chhodo, aur upar chalte waqt strict `<` lagao taaki tie par sabse chhoti value rahe.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `1001` boxes hain, taaki box `1000` ho? Haan, `MAXV + 1`.
- Kya hum `0` wala har box chhodte hain? Haan, `cnt[v] > 0` pehle aata hai.
- Kya `best_count` har asli count se upar shuru hota hai? Haan, `n + 1`.
- Kya tulna strict, `<`, hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par walk dekhte hain: har bhara box jise hum dekhte hain, aur wo pal jab best number badalta hai.

[[visual:least-common-value-dry-run]]

### Time complexity kya hai?

Ginti `O(n)` hai aur walk `O(1000)`, to time complexity `O(n + 1000)` hai, jo `O(n)` hai.

### Space complexity kya hai?

Count array ke liye `O(1000)` extra: ek tay size, `n` chahe kuch bhi ho.

### Dilchasp observations

- Sabse aam aur sabse kam aam value ek hi walk use karti hain; sirf tulna aur shuruaati value badalti hai.
- Shuruaati value zaroori hai: `0` ko koi asli count kabhi nahi harayega, isliye hum `n + 1` se shuru karte hain.
- `0` wale boxes maximum ke liye bekhatar hain par minimum ke liye khatarnaak. Hamesha poochho ki tum kis tarah ki khoj kar rahe ho.

### Aam galtiyan

- Count `0` wale boxes ki tulna karna, jo list ke bahar ka number lautata hai.
- `<=` lagana, jo tie par sabse bada number rakhta hai.
- `best_count` ko `0` se shuru karna, to koi asli count kabhi chhota nahi hota aur jawab `0` reh jaata hai.
- `1000` boxes banana, to stamp `1000` ka box hi nahi.

### Edge cases jo hamare tests jaanchte hain

Ek stamp, stamps `1` aur `1000`, do aur teen numbers ke tie, `1` se `1000` tak har number maujood (koi zero box nahi), sirf bade numbers maujood (unke neeche kai zero boxes), ek number `100000` baar, aur lambi random lists.

### Interview follow-ups

- "Sabse chhote count wale saare numbers lautao." Ek walk se sabse chhota count dhoondho, phir dobara chalo aur us count wala har `v` print karo.
- "Numbers `10^9` tak jaate hain." Hash map lo; usme sirf aane wale numbers hote hain, to zero wala jaal gayab ho jaata hai.

**Reflection naye idea ko purane se jodta hai: count array par minimum, maximum wala walk ulta karke hai, ek extra niyam ke saath, khaali boxes chhodo.**
