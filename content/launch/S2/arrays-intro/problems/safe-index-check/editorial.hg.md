## Samasya

**`n` lockers ki ek line me paise rakhe hain, har locker me ek amount, indexes `0` se `n - 1` tak. Har type kiye locker number `k` ke liye locker `k` ke paise print karo, ya `INVALID` agar aisa locker hai hi nahi. Ek function `isValidIndex(a, k)` likho jo bataye ki `k` array `a` ka asli index hai ya nahi.**

```text
Input                Output
5                    450
120 0 450 75 300     INVALID
6                    INVALID
2                    120
5                    300
-1                   INVALID
0
4
7
```

5 lockers hain, to asli numbers `0, 1, 2, 3, 4` hain. Locker `2` me `450` hain. Locker `5` paas ka lagta hai, par aakhri locker `4` hai. Locker `-1` aur locker `7` to hain hi nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "kya index galat ho sakta hai?", aur iska jawab sab kuch badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` amounts milte hain aur hum unhe ek array `a` me rakhte hain. Box `i` me locker `i` ke paise hain.
- Phir hume `q` type kiye numbers milte hain. Har ek ek index `k` hai jo **shayad maujood hi na ho**.
- Har `k` ke liye hum **ek line** print karte hain: box asli hai to `a[k]`, warna shabd `INVALID`.
- Jo function hum likhte hain wo print nahi karta. Wo sirf **haan ya nahi** batata hai: kya `k` asli index hai?

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isValidIndex(const vector<int>& a, int k) {
    // true if a has a box with index k, else false
}
```

Iske aas-paas ka program haan milne par `a[k]` pehle se print karta hai. To is function ka poora kaam us ek array access ki **hifazat** karna hai.

### Lockers ke baare me sawaal

- Kya sirf ek locker ho sakta hai? **Haan**, `n = 1`. Tab sirf `0` asli index hai.
- Kya kisi locker me `0` rupees ho sakte hain? **Haan**. Ye asli value hai, isliye hum `0` print karte hain, kabhi `INVALID` nahi.
- Indexes kahan se shuru hote hain? **`0` se**. Aakhri `n - 1` hai, `n` nahi.

### Type kiye number ke baare me sawaal

- Kya `k` negative ho sakta hai? **Haan**, `-10^6` tak.
- Kya `k` ki value `n` ho sakti hai? **Haan**, aur ye sabse aam typo hai.
- Kya `k`, `n` se bahut bada ho sakta hai? **Haan**, `10^6` tak.
- Kya wahi `k` do baar aa sakta hai? **Haan**. Hum har baar jawab dete hain.

> **Note:** "Kya negative ho sakta hai?" chhota sawaal lagta hai. Yahan isi se tay hota hai ki program crash hoga ya nahi. Java `a[-1]` par exception deta hai, aur Python usse bhi buri cheez karta hai: wo chupchaap aakhri box padh leta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Array `120 0 450 75 300` lo, jisme `n = 5`.

```text
k = 2   ->  450
```

**Kyun ye example?** Ye sabse aasan case hai: beech ka ek asli locker. Check ko haan kehna chahiye, aur hum `a[2]` padhte hain.

```text
k = 5   ->  INVALID
```

**Kyun ye example?** `5` ki value `n` ke barabar hai. Ye aakhri box, yaani `a[4]`, se ek kadam aage hai. Yahi wo seema hai jahan off-by-one galtiyan rehti hain.

```text
k = -1  ->  INVALID
```

**Kyun ye example?** Ye doosri taraf ki seema hai. Kai log sirf upar wala sira jaanchte hain aur bhool jaate hain ki number bahut chhota bhi ho sakta hai.

Haath se chalane ke liye hum pehla sample lenge, kyunki usme teeno tarah ke number hain: asli lockers, `k = n` aur negative `k`.

Kuch observations:

- Asli indexes ek lagaataar range banate hain: `0, 1, ..., n - 1`. Isme koi chhed nahi hai.
- To "kya `k` asli hai?" wahi sawaal hai jo "kya `k` us range ke andar hai?"
- Range ke **do sire** hote hain, aur galat number **kisi bhi sire** se bahar gir sakta hai.

### Brute force

Sabse seedha idea: saare boxes par chalo aur dekho ki kisi ka index `k` hai ya nahi.

```python
answer = "INVALID"
for i in range(n):
    if i == k:
        answer = str(a[i])
        break
```

Ye sahi hai, aur kabhi aise box ko nahi chhoota jo maujood nahi, kyunki `i` hamesha `0` aur `n - 1` ke beech rehta hai. Par har type kiye number ke liye ye saare `n` boxes par chal sakta hai. Jab `n` aur `q` dono `5·10^4` tak hon, to ye `2.5·10^9` kadam tak hai. Bahut dheema, aur bekaar bhi: bina chale hi hume pata hai ki kaunse indexes maujood hain.

### Optimal

Chalo observation ka use karte hain. `k` asli hai jab wo **pehle index se neeche nahi** aur **aakhri index se aage nahi**:

- pehle index se neeche nahi: `k >= 0`;
- aakhri index se aage nahi: `k <= n - 1`, jo `k < n` ke barabar hai.

**Dono ek saath sach hone chahiye**, isliye hum unhe "and" se jodte hain:

```python
def is_valid_index(a, k):
    n = len(a)
    return k >= 0 and k < n
```

Chalo pehle sample par haath se chalate hain, pehle type kiye number se shuru karke, `n = 5` ke saath:

- `k = 2`: `2 >= 0` haan, `2 < 5` haan. Valid, `a[2] = 450` print karo.
- `k = 5`: `5 >= 0` haan, `5 < 5` nahi. `INVALID` print karo.
- `k = -1`: `-1 >= 0` nahi. `INVALID` print karo. Doosre check ki zaroorat hi nahi.
- `k = 0`: `0 >= 0` haan, `0 < 5` haan. `a[0] = 120` print karo.
- `k = 4`: `4 >= 0` haan, `4 < 5` haan. `a[4] = 300` print karo, aakhri box.
- `k = 7`: `7 < 5` nahi. `INVALID` print karo.

Output hai `450, INVALID, INVALID, 120, 300, INVALID`, jaisa expected hai.

> **Note:** Range check ko hamesha chaar numbers par jaancho: pehle index se ek neeche (`-1`), pehla index (`0`), aakhri index (`n - 1`) aur usse ek aage (`n`). Ye chaar lagbhag har bounds bug pakad lete hain.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `return k < n` likhte hain. Ye `k = 5` aur `k = 7` ko sahi pakadta hai, to theek lagta hai. Phir `k = -1` aata hai. Java me `a[-1]` `ArrayIndexOutOfBoundsException` deta hai aur program ruk jaata hai. Python me `a[-1]` jaayaz hai: iska matlab hai "aakhri box", to screen us locker ke liye `300` dikhati hai jo hai hi nahi. **Seekh: range ke do sire hote hain; har sire ke liye ek check likho.**

Ek aur galat raasta: `k <= n`. Ye `k = 5` ko andar aane deta hai, aur `a[5]` aakhri box se ek aage hai. C++ me to koi error message bhi nahi aata: program wahan jo bhi memory pada hai use padhta hai aur kachra print karta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **dono** sire jaanchte hain? `k >= 0` aur `k < n`.
- Kya `< n` hai, `<= n` nahi? Haan, aakhri box `n - 1` hai.
- Kya hum `a[k]` check ke haan kehne ke **baad hi** padhte hain? Program ye `if` ke andar karta hai.
- Kya `0` rupees wala locker `0` print karta hai? Haan, check `k` ko dekhta hai, value ko nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam do siron ke baare me sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko ek-ek type kiye number ke saath chalte dekhte hain: kaunse numbers check pass karte hain, aur screen kya dikhati hai.

[[visual:safe-index-dry-run]]

### Time complexity kya hai?

Har type kiye number me do tulna aur zyada se zyada ek array read hota hai, to har number `O(1)` hai. Input padhna `O(n + q)` hai, isliye kul Time complexity `O(n + q)` hai.

### Space complexity kya hai?

Amounts ke array ke liye `O(n)`. Check khud `O(1)` extra leta hai.

### Dilchasp observations

- Check array access ki **pehredaari** karta hai. "Pehle jaancho, phir chhoo" wala niyam hi wo tareeka hai jisse surakshit programs user ka input padhte hain.
- Ek hi bug har language me alag bartaav karta hai: Java exception ke saath ruk jaata hai, C++ kachra print karta hai, Python galat value deta hai. Sirf Java zor se batata hai.
- C++ me `k < a.size()` ko negative `int` ke saath likhne par `k` ek bahut bada unsigned number ban jaata hai, to wo sanyog se check fail kar deta hai. Is par bharosa mat karo: `int n = a.size()` rakho aur `int` ki tulna `int` se karo.

### Aam galtiyan

- Sirf `k < n` jaanchna aur negative numbers bhool jaana.
- `k <= n` likhna, jo aakhri box se ek aage wala box andar aane deta hai.
- `0` rupees wale locker par `INVALID` print karna, index ki jagah value jaanch kar.
- Check se pehle hi `a[k]` padh lena, "bas taiyaar rakhne ke liye".

### Edge cases jo hamare tests jaanchte hain

`n = 1`, `k = -1`, `k = 0`, `k = n - 1`, `k = n`, `k = -n` aur `k = -n - 1` (jahan Python ke negative indexes ghoom jaate hain ya crash hote hain), sabse chhota aur sabse bada allowed `k`, khaali lockers jinme `0` hai, aur 50,000 lockers aur 50,000 type kiye numbers wale lambe inputs.

### Interview follow-ups

- "Agar lockers `1` se `n` tak numbered hote to?" Tab check `k >= 1 && k <= n` hai, aur box `a[k - 1]` hai.
- "Agar input rows aur columns ka grid ho to?" Row ke dono sire aur column ke dono sire jaancho: chaar tulna.

**Reflection naye idea ko purane se jodta hai: array ka har index `0` aur `n - 1` ke beech rehta hai, aur surakshit program andar haath daalne se pehle dono deewarein jaanchta hai.**
