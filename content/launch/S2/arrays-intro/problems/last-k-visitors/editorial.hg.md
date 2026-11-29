## Samasya

**Ek array me `n` visitors ke ticket numbers hain, usi kram me jisme wo andar aaye. Unme se aakhri `k` usi kram me print karo, ek function `lastK(a, k)` se jo size `k` ka naya array lautaye.**

```text
Input                                          Output
9 5                                            4040 4057 4061 4078 4090
4012 4013 4021 4034 4040 4057 4061 4078 4090
```

9 visitors indexes `0` se `8` tak hain. Aakhri 5 wo boxes hain jo index `4` se index `8` tak hain. Hum unhe pehle aane wale ko pehle rakh kar print karte hain: `4040`, `4090` se pehle aaya tha.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kis kram me?" aisa sawaal hai jo log bhool jaate hain, aur yahan poora jaal wahi hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` ticket numbers milte hain aur hum unhe array `a` me rakhte hain. Index `0` pehla visitor hai, index `n - 1` sabse naya.
- Hume us array ke **sirf aakhri `k` boxes** chahiye.
- Hum unhe **usi kram me print karte hain jisme wo aaye**, sabse naya pehle nahi. Ye zaroori hai.
- Function `lastK(a, k)` print nahi karta. Wo size `k` ka ek **naya array `r` lautata hai**, aur program `r` print karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> lastK(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> r(k);
    // fill r with the last k values of a, in order
    return r;
}
```

Loop abhi nahi pata. Par ye pata hai ki jawab ka size kya hai (`k` boxes), wo kahan jaata hai (`r`) aur kahan se aata hai (`a` ka aakhri hissa).

### List ke baare me sawaal

- Kya sirf ek visitor ho sakta hai? **Haan**, `n = 1`. Tab `k` bhi `1` hi hoga.
- Kya ticket numbers dohra sakte hain? **Haan**, koi rok nahi. Hum values copy karte hain; wo kya hain isse farak nahi padta.
- Kya numbers sorted hain? **Nahi**. Values ke kisi kram par bharosa mat karo, sirf boxes ke kram par.

### `k` ke baare me sawaal

- Kya `k` ki value `1` ho sakti hai? **Haan**. Tab hum sirf `a[n - 1]` print karte hain.
- Kya `k` ki value `n` ke barabar ho sakti hai? **Haan**. Tab hum poora array print karte hain.
- Kya `k` ki value `0` ya `n` se badi ho sakti hai? **Nahi**. Constraints kehte hain `1 ≤ k ≤ n`.

> **Note:** `k` ki range ke do sire, `1` aur `n`, wahi jagah hain jahan off-by-one bugs dikhte hain. Plan banate waqt dono ko yaad rakho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 5, k = 1, a = 10 20 30 40 50   ->  50
```

**Kyun ye example?** Ye sabse aasan case hai: sirf bilkul aakhri box, `a[4]`, jo `a[n - 1]` hai.

```text
n = 5, k = 2, a = 10 20 30 40 50   ->  40 50
```

**Kyun ye example?** Do boxes sabse chhota case hai jahan kram zaroori hai. `50 40` galat hoga. Copy index `3` se shuru hoti hai, jo `5 - 2` hai.

```text
n = 4, k = 4, a = 7 3 9 1          ->  7 3 9 1
```

**Kyun ye example?** `k = n` edge case hai. Copy ko index `0` se shuru hona chahiye, jo `4 - 4` hai, ek box pehle se nahi.

Haath se chalane ke liye hum pehla sample (`n = 9`, `k = 5`) lenge. Ye itna lamba hai ki pattern dikhe, aur itna chhota ki dimaag me aa jaaye.

Kuch observations:

- Aakhri box hamesha `n - 1` hai. Aakhri `k` boxes wahin khatam hote hain.
- `n - 1` se peeche ginne par unme pehla `k - 1` kadam pehle hai: `n - 1 - (k - 1)`, yaani **`n - k`**.
- To jawab boxes ki wo line hai jo **`n - k` se `n - 1` tak** hai, jo theek `k` boxes hain.

### Brute force

Sabse seedha idea: har box dekho aur use tabhi rakho jab wo aakhri `k` me se ho. Box `i` unme se hai jab `i >= n - k`.

```python
kept = []
for i in range(n):
    if i >= n - k:
        kept.append(a[i])
```

Ye sahi hai, aur kram bhi sahi hai, kyunki hum boxes ko baayen se daayen dekhte hain. Par jab `n = 50000` aur `k = 2` ho, to ye sirf 2 rakhne ke liye 50,000 boxes dekhta hai. Hume pehle se pata hai ki aakhri `k` kahan se shuru hote hain, to hum seedha wahan kood sakte hain.

### Optimal

Chalo observation ka use karte hain: **copy `n - k` se shuru hoti hai**. Jawab ka pehla box, `r[0]`, `a[n - k]` paata hai. Agla, `r[1]`, `a[n - k + 1]` paata hai. Aam taur par:

```python
def last_k(a, k):
    n = len(a)
    r = [0] * k
    for j in range(k):
        r[j] = a[n - k + j]
    return r
```

Chalo pehle sample par haath se chalate hain, `j = 0` se shuru karke, `n = 9` aur `k = 5` ke saath, to `n - k = 4`:

- `j = 0`: `r[0] = a[4 + 0] = a[4] = 4040`.
- `j = 1`: `r[1] = a[5] = 4057`.
- `j = 2`: `r[2] = a[6] = 4061`.
- `j = 3`: `r[3] = a[7] = 4078`.
- `j = 4`: `r[4] = a[8] = 4090`. Ye `a[n - 1]` hai, aakhri box. Loop ruk jaata hai.

To `r` hai `4040 4057 4061 4078 4090`, jaisa expected hai.

> **Note:** Kisi bhi index formula ko uske loop ke dono siron par jaancho. Yahan `j = 0` se `n - k` aana chahiye aur `j = k - 1` se `n - 1`. Dono sach hain: `n - k + k - 1 = n - 1`.

Ek galat raasta jo dekhna chahiye: kai log sochte hain "aakhri wale chahiye, to peeche se shuru karo" aur `for i from n - 1 down to n - k` likhte hain. Sahi visitors mil jaate hain, par output `4090 4078 4061 4057 4040` aata hai. **Seekh: loop ki disha output ka kram tay karti hai. Jab jawab ko apne asli kram me rehna ho, to aage ki taraf chalo.**

Do aur galat raaste shuruaati index se aate hain. `n - k - 1` se shuru karna aage ek visitor zyada copy karta hai aur `a[n - 1]` chhod deta hai; `k = n` par to `a[-1]` bhi padhta hai. `n - k + 1` se shuru karne par aakhri copy `a[n]` padhti hai, jo hai hi nahi, aur Java exception deta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `r` theek `k` boxes ka bana hai? Haan, `vector<int> r(k)`.
- Kya loop `k` baar chalta hai, `j = 0` se `k - 1` tak? Haan.
- Kya `j = 0` `a[n - k]` padhta hai aur `j = k - 1` `a[n - 1]`? Haan.
- Kya output ek line me hai, single spaces ke saath, aakhir me space nahi? Program pehle box ke baad wale boxes se pehle hi space print karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam `n - k` dhoondhne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko box-dar-box chalte dekhte hain: `a` ka kaunsa box padha gaya, aur wo `r` me kahan pahuncha.

[[visual:last-k-dry-run]]

### Time complexity kya hai?

Loop `k` baar chalta hai aur har kadam ek copy hai, to `lastK` `O(k)` hai. Input padhna `O(n)` hai, isliye poore program ki Time complexity `O(n)` hai.

### Space complexity kya hai?

Naye array `r` ke liye `O(k)`, aur input array ke liye `O(n)`.

### Dilchasp observations

- Do arrays, do indexes: `j` `r` me `0` se chalta hai, aur `n - k + j` usi raftaar se `a` me chalta hai. Dono ka farak hamesha `n - k` rehta hai.
- "Aakhri `k`" aur "pehle `k`" ek hi loop hain, bas shuruaat alag hai: pehle `k` ke liye `0`, aakhri `k` ke liye `n - k`.
- Brute force aur optimal ka output ek hi hai. Optimal bas un boxes ko chhod deta hai jinki zaroorat nahi.

### Aam galtiyan

- Peeche ki taraf chalna, jisse visitors sabse naye pehle print hote hain.
- `n - k - 1` ya `n - k + 1` se shuru karna: ek box pehle ya ek box baad.
- `r` ko `k` ki jagah `n` boxes ka banana, jisse extra zeros print hote hain.
- Aakhri number ke baad space print karna.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, `k = 1`, `k = n`, `k = n - 1`, saare ticket numbers barabar, badhti aur ghatti lists (taaki ulta jawab aasani se dikhe), sabse bada aur sabse chhota ticket number, aur 50,000 visitors wale lambe inputs.

### Interview follow-ups

- "Aakhri `k` ko ulte kram me print karo." Tab `n - 1` se `n - k` tak peeche wala loop bilkul sahi hai.
- "Naye array ke bina karo." `i` ke liye `n - k` se `n - 1` tak seedha `a[i]` print karo.

**Reflection naye idea ko purane se jodta hai: array me boxes ki koi bhi line bas ek shuruaati index aur ek lambai hai, aur `n - k` aakhri `k` ki shuruaat hai.**
