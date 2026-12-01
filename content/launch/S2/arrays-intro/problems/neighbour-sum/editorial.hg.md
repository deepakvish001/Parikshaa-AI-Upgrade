## Samasya

**Hume ek line me khade `n` gharon ka shor milta hai. Har ghar ke liye hume uske left padosi aur right padosi ka jod lautana hai, jahan jo padosi nahi hai wo `0` gina jaata hai, ek naye array me jo `neighbourSum(a)` banata hai.**

```text
Input                Output
6                    1 11 3 16 5 9
4 1 7 2 9 3
```

Ghar 2 sunta hai `4 + 7 = 11`. Ghar 1 ka koi left padosi nahi, isliye wo sunta hai `0 + 1 = 1`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **gharon ki ginti**, aur phir `n` **shor ki values**, pehle ghar se aakhri tak.
- Ghar `i + 1` box `i` me hai. Uske padosi **box `i - 1` aur box `i + 1`** hain. Uska apna box **nahi** gina jaata.
- Dono siron par ek padosi nahi hota, aur **jo padosi nahi hai wo `0` gina jaata hai**. Ye zaroori hai.
- Hume size `n` ka **naya array lautana hai**. Print harness karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> neighbourSum(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    // fill b: box i gets the box before it plus the box after it
    return b;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array `a`), bahar kya aata hai (naya array `b`), aur `b` ke har box ke liye `a` ke do boxes padhe jaate hain.

### Gali ke baare me sawaal

- Kya gali khaali ho sakti hai? **Nahi**. Kam se kam 1 ghar hota hai.
- Kya sirf 1 ghar ho sakta hai? **Haan**. Tab dono padosi nahi hote aur jawab `0` hai.
- Zyada se zyada kitne ghar? **10^5 tak.**

### Shor ke baare me sawaal

- Kya shor negative ho sakta hai? **Nahi**. Ye 0 se 10^5 tak hai.
- Kya zero ho sakta hai? **Haan**. Ek shaant ghar.
- Shor kitna bada ho sakta hai? **Zyada se zyada `100000 + 100000 = 200000`.** 32-bit `int` kaafi hai.

> **Note:** Yahan sabse kaam ka sawaal hai "siron par kya hota hai?". Jab `i = 0` hai to box `i - 1` nahi hota, aur jab `i = n - 1` hai to box `i + 1` nahi hota. Har padosi wale problem me ye do kinaare hote hain.

### Output ke baare me sawaal

- Ek line, `n` numbers, single spaces. Ye kaam harness hamare liye karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 1 7 2 9 3     ->  1 11 3 16 5 9
```

**Kyun ye example?** Alag-alag values wale chhe ghar: dono sire, aur beech ke chaar ghar. Har box aankh se jaanch sakte hain.

```text
100000          ->  0
```

**Kyun ye example?** Ek ghar, koi padosi nahi. Uska apna shor bahut bada hai, par wo jawab me nahi aana chahiye.

```text
0 0 9 0 0       ->  0 9 0 9 0
```

**Kyun ye example?** Beech me ek tez ghar. Uske dono padosi use sunte hain, aur tez ghar khud kuch nahi sunta. Isse saaf dikhta hai ki koi box khud ko nahi jodta.

Haath se chalane ke liye hum pehla example lenge. Chhe ghar dono sire aur beech dekhne ke liye kaafi hain.

Kuch observations:

- Har jawab ko `a` ke zyada se zyada **do boxes** chahiye: ek pehle wala aur ek baad wala.
- Sirf **pehle** aur **aakhri** box ko khaas dhyan chahiye.
- Box `i` ke jawab me **asli** `a[i - 1]` lagna chahiye, badla hua nahi.

### Brute force

Ek surakshit idea jo kabhi array se bahar nahi jaata: ghar `i` ke liye har ghar `j` dekho aur `a[j]` jodo agar `j` bilkul ek kadam door ho.

```python
for i in range(n):
    total = 0
    for j in range(n):
        if j == i - 1 or j == i + 1:
            total += a[j]
    noise.append(str(total))
```

Ye sahi hai, aur kabhi aisa box nahi padhta jo hai hi nahi. Par zyada se zyada `2` ghar dhoondhne ke liye ye `n` ghar jaanchta hai, isliye kaam `n^2` jaisa badhta hai. `10^5` gharon ke liye ye `10^10` checks hain. Hume pehle se pata hai ki kaunse do boxes chahiye.

### Optimal

Hum wo do boxes seedhe padhte hain, par sirf tab jab wo hon. `left` aur `right` ko `0` se shuru karo, phir:

```python
def neighbour_sum(a):
    n = len(a)
    b = [0] * n
    for i in range(n):
        left = 0
        if i > 0:
            left = a[i - 1]
        right = 0
        if i < n - 1:
            right = a[i + 1]
        b[i] = left + right
    return b
```

Chalo `4 1 7 2 9 3` par haath se chalate hain, jahan `n = 6`, index `0` se shuru karke:

- `i = 0`: koi left box nahi, `left = 0`. `right = a[1] = 1`. `b[0] = 0 + 1 = 1`.
- `i = 1`: `left = a[0] = 4`, `right = a[2] = 7`. `b[1] = 11`.
- `i = 2`: `left = a[1] = 1`, `right = a[3] = 2`. `b[2] = 3`.
- `i = 3`: `left = a[2] = 7`, `right = a[4] = 9`. `b[3] = 16`.
- `i = 4`: `left = a[3] = 2`, `right = a[5] = 3`. `b[4] = 5`.
- `i = 5`: `left = a[4] = 9`. `i < n - 1` false hai, isliye `right = 0`. `b[5] = 9`.

Jawab `1 11 3 16 5 9` hai, bilkul expected output.

Ek galat raasta jo dekhna chahiye: "Chalo jawab seedha `a` me likh dete hain." `i = 0` par `a[0]` ban jaata hai `1`. `i = 1` par left padosi ab `1` padha jaata hai, `4` nahi, to ghar 2 ko `11` ki jagah `1 + 7 = 8` milta hai. Uske baad har ghar isi tarah galat hota hai. **Seekh: jab agla kadam abhi bhi purani value padhta hai, to jawab naye array me likho.**

> **Note:** Python ek doosra jaal chhupata hai. `i > 0` check ke bina, `i = 0` par `a[i - 1]` ban jaata hai `a[-1]`, jise Python **aakhri** box padhta hai. Koi error nahi, bas galat jawab. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai, aur C++ chupchap kachra padhta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `a[i - 1]` sirf tab padha jaata hai jab `i > 0`? Haan.
- Kya `a[i + 1]` sirf tab padha jaata hai jab `i < n - 1`? Haan.
- Kya `left` aur `right` **har** kadam par `0` se shuru hote hain? Haan, loop ke andar.
- Kya `a[i]` khud jod se bahar rehta hai? Haan.
- Kya hum `b` me likhte hain, `a` me nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `a` ke kaunse boxes padhe gaye aur `b` ka kaunsa box bhara gaya.

[[visual:neighbour-sum-dry-run]]

### Time complexity kya hai?

Loop har ghar ke liye ek baar chalta hai aur har kadam do checks aur ek jod karta hai, to time complexity `O(n)` hai.

### Space complexity kya hai?

Naye array `b` ke liye `O(n)` extra. Yahan iski sach me zaroorat hai, kyunki har kadam wo boxes padhta hai jo baad wala kadam bhi padhta hai.

### Dilchasp observations

- Sirf siron wale boxes khaas case hain. Unhe `i > 0` aur `i < n - 1` se bachane par beech ka kaam apne aap chalta hai.
- `left` aur `right` ko `0` se shuru karna "padosi nahi hai" ko "padosi shaant hai" bana deta hai. Ek hi niyam dono siron ko sambhal leta hai.
- Naya array input ko surakshit rakhta hai jab tak hum use padh rahe hain.

### Aam galtiyan

- Aakhri ghar par `a[i + 1]`, ya pehle ghar par `a[i - 1]`, bina check ke padhna.
- Jawab wapas `a` me likhna, jisse agla ghar padosi ke roop me nayi value padhta hai.
- "Surakshit rehne ke liye" dono siron wale ghar chhod dena. Har ek ka abhi bhi ek asli padosi hai.
- Jod me `a[i]` khud ko jod dena.

### Edge cases jo hamare tests jaanchte hain

Ek akela ghar, do ghar, teen ghar, ek shaant gali, beech me ek tez ghar, sirf dono siron par tez ghar, har ghar barabar, sabse bada shor `200000`, aur `100000` gharon ki lambi galiyan.

### Interview follow-ups

- "Doosre array ke bina karo." `a[i]` overwrite karne se pehle left box ki purani value ek variable `prev` me rakho.
- "Ab har ghar 2 ghar door tak ke padosiyon ko sunta hai." `i - 2` aur `i + 2` ke liye wahi checks lagao, ya bounds check ke saath ek chhota andar wala loop.

**Reflection naye idea ko purane se jodta hai: index ke do kinaare hote hain, aur har `i - 1` ya `i + 1` ko us kinaare par check chahiye jise wo paar kar sakta hai.**
