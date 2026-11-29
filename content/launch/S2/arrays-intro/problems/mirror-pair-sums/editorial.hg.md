## Samasya

**Hume ek kaagaz ki patti par `n` numbers milte hain. Patti ko beech se modne par box `i` box `n - 1 - i` par aata hai. Hume har aisi jodi ka jod lautana hai, bahar se andar ki taraf, aur odd `n` me beech ka box khud me joda jaata hai. Function hai `mirrorPairSums(a)`.**

```text
Input                       Output
11                          13 8 6 13 6 18
3 8 1 6 2 9 4 7 5 0 10
```

`3 + 10 = 13`, `8 + 0 = 8`, aur aise hi aage. Box `5` (chhatha box) beech me hai, isliye wo `9 + 9 = 18` deta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **boxes ki ginti**, aur phir `n` **numbers**, left se right.
- Box `i` apne **mirror box `n - 1 - i`** se jodi banata hai. Box `0` box `n - 1` se jodi banata hai.
- Hum **bahar se andar** jaate hain, isliye jawab me har jodi ka ek jod hai.
- **Odd** `n` me beech ka box khud ka mirror hai aur **khud me joda** jaata hai. Ye zaroori hai.
- Hume `(n + 1) / 2` jod ka **naya array lautana hai**. Print harness karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<long long> mirrorPairSums(const vector<int>& a) {
    int n = a.size();
    int m = (n + 1) / 2;
    vector<long long> r(m);
    // fill r: box i gets a[i] plus its mirror box
    return r;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array `a`), bahar kya aata hai (`m` jod), aur jod 64-bit hain.

### Patti ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Kam se kam 1 box hota hai.
- Kya `n` odd ho sakta hai? **Haan**. Tab ek beech ka box hota hai.
- Kya `n` 1 ho sakta hai? **Haan**. Akela box hi beech ka box hai, aur jawab wo number do baar hai.
- Kitni lambi? **5·10^4 boxes tak.**

### Numbers ke baare me sawaal

- Kya ye negative ho sakte hain? **Nahi**. Ye 0 se 2·10^9 tak hain.
- Jod kitna bada ho sakta hai? **`2000000000 + 2000000000 = 4000000000`.** 32-bit `int` zyada se zyada `2147483647` rakhta hai, isliye jod ko C++ me `long long` aur Java me `long` chahiye.

> **Note:** "Jawab kitna bada ho sakta hai?" yahi sawaal yahan bachata hai. Har number `int` me aata hai, par do numbers ka jod nahi. Hamesha jawab ki range jaancho, sirf input ki nahi.

### Output ke baare me sawaal

- `(n + 1) / 2` numbers ki ek line: `n = 5` ke liye `3`, `n = 4` ke liye `2`, `n = 1` ke liye `1`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 8 1 6 2 9 4 7 5 0 10   ->  13 8 6 13 6 18
```

**Kyun ye example?** Ye odd hai, isliye isme beech ka box hai, aur saare numbers alag hain. Dikh jaata hai ki kaunsa box kisse milta hai.

```text
5                        ->  10
```

**Kyun ye example?** Ek box. Loop me bilkul ek kadam hai, aur us kadam me box khud se milta hai. Ye beech wale niyam ka sabse chhota case hai.

```text
2000000000 7 1 1500000000  ->  3500000000 8
```

**Kyun ye example?** Ye even hai, isliye beech nahi hai. Aur pehla jod kisi bhi 32-bit `int` se bada hai, isliye ye data type jaanchta hai.

Haath se chalane ke liye hum pehla example lenge. Gyarah boxes chhe kadam dete hain: paanch jodiyan aur beech.

Kuch observations:

- Box `i` ka mirror `n - 1 - i` hai. Dono indexes ka jod hamesha `n - 1` hota hai.
- Jaise-jaise `i` badhta hai, mirror ghat'ta hai. Dono beech me milte hain.
- Beech ke baad har jodi doosri taraf se phir aati. Isliye hum beech par ruk jaate hain.

### Brute force

Ek seedha idea: patti ko **ulta** karke ek doosre array me banao, phir dono arrays ko box-dar-box jodo. Ulti patti ka box `i` bilkul box `i` ka mirror hai.

```python
backwards = []
pos = n - 1
while pos >= 0:
    backwards.append(a[pos])
    pos -= 1
sums = []
for i in range(n):
    sums.append(a[i] + backwards[i])
```

Ye sahi hai, par ye `n` jod banata hai, aur doosra aadha pehle aadhe ko ulte kram me dohraata hai. Phir list ko `(n + 1) // 2` jod tak kaatna padta hai. Hum extra array aur extra aadha dono chhod sakte hain.

### Optimal

Hum mirror index seedha lete hain aur beech par ruk jaate hain. Loop `m = (n + 1) / 2` kadam chalta hai:

```python
def mirror_pair_sums(a):
    n = len(a)
    m = (n + 1) // 2
    r = [0] * m
    for i in range(m):
        r[i] = a[i] + a[n - 1 - i]
    return r
```

C++ me line `r[i] = (long long)a[i] + a[n - 1 - i];` hai, aur Java me `(long) a[i]`. Chalo hamare example par haath se chalate hain, jahan `n = 11` aur `m = 6`, index `0` se shuru karke:

- `i = 0`: mirror `10`. `r[0] = 3 + 10 = 13`.
- `i = 1`: mirror `9`. `r[1] = 8 + 0 = 8`.
- `i = 2`: mirror `8`. `r[2] = 1 + 5 = 6`.
- `i = 3`: mirror `7`. `r[3] = 6 + 7 = 13`.
- `i = 4`: mirror `6`. `r[4] = 2 + 4 = 6`.
- `i = 5`: mirror `5`. Box khud se milta hai. `r[5] = 9 + 9 = 18`. Ab `i` `6` ban jaata hai, `i < m` false hai, aur loop ruk jaata hai.

Jawab `13 8 6 13 6 18` hai, bilkul expected output.

Ek galat raasta jo dekhna chahiye: "`n` ka aadha `n / 2` hai, to `i < n / 2` tak loop chalao." `n = 11` ke liye `n / 2` `5` hai, to loop `i = 4` ke baad ruk jaata hai. Beech ka box kabhi nahi aata aur `r[5]` `0` hi rehta hai. Even `n` par ye chal jaata hai, isiliye ye bug itna achha chhupta hai. **Seekh: jab kisi cheez ko aadha karo, to haath se ek odd aur ek even size aazmao. `(n + 1) / 2` beech ko ginta hai; `n / 2` nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop `(n + 1) / 2` kadam chalta hai, `n / 2` nahi? Haan.
- Kya mirror `n - 1 - i` hai, `n - i` nahi? Haan: `i = 0` par ye aakhri box hai.
- Kya jod 64-bit me hota hai, `+` se pehle `a[i]` ko `long long` banakar? Haan.
- Kya `r` 64-bit values ka array hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: kaunse do boxes milte hain aur `r` me kaunsa jod likha jaata hai.

[[visual:mirror-pair-sums-dry-run]]

### Time complexity kya hai?

Loop `(n + 1) / 2` kadam chalta hai, har kadam ek jod, to time complexity `O(n)` hai.

### Space complexity kya hai?

Jawab wale array `r` ke liye `O(n)`, jisme lagbhag `n / 2` boxes hain. Aur kuch nahi rakha jaata.

### Dilchasp observations

- Box aur uske mirror ke index ka jod hamesha `n - 1` hota hai. Yahi ek niyam doosre, ulte array ki jagah le leta hai.
- Odd aur even lambai sirf beech me alag bartaav karti hain. Formula `(n + 1) / 2` dono ko sambhalta hai.
- Java me do `int` values ke saath `long r = a + b;` phir bhi overflow hota hai: `+` pehle `int` me hota hai. Cast jod se **pehle** aana chahiye.

### Aam galtiyan

- `i < n / 2` tak loop chalana, jo odd `n` me beech ka box chhod deta hai.
- Do `int` values jodkar result `long` me rakhna, jab wo pehle hi overflow ho chuka ho.
- Saare `n` boxes par loop chalana, jisse har jodi do baar print hoti hai.
- Mirror ko `n - i` likhna, jo `i = 0` par aakhri box se ek aage padhta hai.

### Edge cases jo hamare tests jaanchte hain

Ek akela box, do boxes, teen boxes, odd aur even pattiyan, aisi patti jisme sirf beech zero nahi hai, sab zero, jodi aur beech dono ke liye sabse bada jod `4000000000`, aur `50000` aur `49999` boxes ki lambi pattiyan.

### Interview follow-ups

- "Jod ki jagah jodi ko do numbers ki tarah print karo." Wahi loop, `a[i]` aur `a[n - 1 - i]` print karo; beech ke liye statement se tay karo ki use ek baar print karna hai ya do baar.
- "Kya modne ke baad patti box-dar-box ek jaisi hai?" Sirf pehle aadhe ke liye `a[i] == a[n - 1 - i]` jaancho: ye palindrome test hai.

**Reflection naye idea ko purane se jodta hai: reverse loop ne dikhaya ki `i` aur `n - 1 - i` saath chalte hain, aur yahan hum ek hi kadam me dono sire padhte hain.**
