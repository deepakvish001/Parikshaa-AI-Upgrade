## Samasya

**Hume `n` roll numbers ki ek duty list aur dinon ki ginti `k` milti hai. Har din sabse upar wala student neeche chala jaata hai. Hume function `rotateLeft(a, k)` se `k` din baad ki list ka ek naya array lautana hai, tab bhi jab `k` 10^9 jitna bada ho.**

```text
Input                Output
6 8                  9 12 5 20 7 3
7 3 9 12 5 20
```

6 din baad list wapas shuruaat par aa jaati hai, isliye 8 din 2 din jaise kaam karte hain: `7` aur `3` neeche chale jaate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Ek din sabse upar wale roll number ko neeche le jaata hai. Ye ek **rotate left by 1** hai.
- `k` din ek **rotate left by `k`** hai.
- Hume **naya array lautana hai** aur `a` ko waise hi chhodna hai. C++ me `a` `const` hai, isliye compiler hume use badalne se rokta hai.
- `k` `n` se kahin bada ho sakta hai. Asli jaal yahi hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> rotateLeft(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> b(n);
    // fill b: the list after k days
    return b;
}
```

Hume pata hai kya andar jaata hai (list aur `k`), kya bahar aata hai (usi size ki nayi list), aur ye ki kuch judta ya hat'ta nahi. Sirf jagah badalti hai.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam 1 student hota hai.
- Kitni lambi ho sakti hai? **10^5 tak.**
- Kya do roll numbers barabar ho sakte hain? **Nahi**. Sab alag hain.

### `k` ke baare me sawaal

- Kya `k` 0 ho sakta hai? **Haan**. Tab kuch nahi hilta.
- Kya `k` `n` se bada ho sakta hai? **Haan**, 10^9 tak.
- Kya `k` 32-bit `int` me aata hai? **Haan**. 10^9, 2^31 - 1 se chhota hai. Jis problem me `k` isse bada ho sakta hai, wahan use `long long` me padho.

> **Note:** "`n` ke mukaable `k` kitna bada ho sakta hai?" yahi sawaal is problem ka faisla karta hai. Rotations, ghadi aur gol lists me ye sawaal hamesha poochho.

### Output ke baare me sawaal

- Ek line, `n` numbers, single spaces. Jo array hum lautate hain, harness use print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 6, k = 8:  7 3 9 12 5 20  ->  9 12 5 20 7 3
```

**Kyun ye example?** `k` `n` se bada hai, par bahut zyada nahi. Ise abhi bhi haath se chala kar dohraav dekh sakte hain.

```text
n = 5, k = 5:  4 8 15 16 23   ->  4 8 15 16 23
```

**Kyun ye example?** `k` `n` ke barabar hai. Har student ne ek duty kar li aur list wapas aa gayi. Isse dikhta hai ki `n` din kuch nahi badalte.

```text
n = 1, k = 1000000000:  9     ->  9
```

**Kyun ye example?** Ek student aur bahut bada `k`. Jo jawab yahan `k` kadam chalne ki koshish kare, wo kabhi khatam nahi hoga.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- `n` se rotate karne par kuch nahi badalta, isliye `k` se rotate karna `k % n` se rotate karne jaisa hi hai.
- `k` din baad (jab `k < n`), list ke sabse upar wo student hai jo box `k` par tha.
- Gol ghere me kram kabhi nahi badalta. Sirf shuruaat ki jagah hilti hai.

### Brute force

Pehla idea: din ek-ek karke chalao. Ek din ek rotate left by 1 hai: `a[0]` bachao, sabko upar khiskao, bachayi value aakhir me rakho.

```python
for _ in range(k % n):
    first = a[0]
    for i in range(n - 1):
        a[i] = a[i + 1]
    a[n - 1] = first
```

`% n` ke bina ye loop 10^9 baar chalta. `% n` ke saath behtar hai, par `k % n` phir bhi `n` ke paas ho sakta hai. `n = 10^5` par ye lagbhag 10^10 kadam hain. **Bahut dheema.** Hume chahiye ki har box seedha apni nayi jagah par kood jaaye.

### Optimal

Chalo dekhte hain har value kahan jaati hai. `k` din baad box `0` me `a[k]` hai, box `1` me `a[k + 1]`, aur aise hi. Jab `a` ka end paar hota hai, hum ghoom kar box `0` par aate hain. Ye ghoomna `%` hamare liye karta hai:

```python
def rotate_left(a, k):
    n = len(a)
    b = [0] * n
    k = k % n
    for i in range(n):
        b[i] = a[(i + k) % n]
    return b
```

Lesson yahi idea doosri taraf se likhta hai: box `i` ki value box `(i - k + n) % n` me jaati hai. Dono sahi hain. Hamara wala padhta hai "jawab ka box `i` box `i + k` se leta hai", jisme minus sign ki chinta nahi.

Chalo `7 3 9 12 5 20` par haath se chalate hain, jahan `n = 6` aur `k = 8`, index `0` se shuru karke:

- `k = 8 % 6 = 2`.
- `i = 0`: `b[0] = a[2] = 9`.
- `i = 1`: `b[1] = a[3] = 12`.
- `i = 2`: `b[2] = a[4] = 5`.
- `i = 3`: `b[3] = a[5] = 20`.
- `i = 4`: `(4 + 2) % 6 = 0`, to `b[4] = a[0] = 7`.
- `i = 5`: `(5 + 2) % 6 = 1`, to `b[5] = a[1] = 3`.

Jawab `9 12 5 20 7 3` hai. Mel khaata hai.

Ek galat raasta jo dekhna chahiye: "Kyun na `k % n` chhod kar `if (j >= n) j -= n` se ek baar ghuma dein?" `k = 8` aur `i = 4` par `j = 12 - 6 = 6`, aur box `6` hota hi nahi. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai. Doosri galti disha ki hai: `b[(i + k) % n] = a[i]` har student ko list me **neeche** bhejta hai, aur hume `5 20 7 3 9 12` milta hai, jo right rotation hai. **Seekh: pehle `k` chhota karo, phir ek chhote example par haath se disha jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop se pehle `k = k % n` karte hain? Haan.
- Kya `b` ka box `i` `a[(i + k) % n]` se leta hai, ulta nahi? Haan.
- Kya har index `0..n - 1` ke andar rehta hai? Haan, `%` ki wajah se.
- Kya `a` ko bina badle chhodte hain aur `b` lautate hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: pehle `k` chhota hota hai, phir `b` ka har box bharta hai.

[[visual:rotate-left-dry-run]]

### Time complexity kya hai?

`k` ke liye ek `%` aur har box ki ek copy, to time complexity `O(n)` hai, `k` kitna bhi bada ho.

### Space complexity kya hai?

Naye array `b` ke liye `O(n)` extra. Sawaal naya array maangta hai. Lesson teen reversals wala in place tareeka bhi dikhata hai, jise `O(1)` extra chahiye.

### Dilchasp observations

- `k % n` bade number ko chhota bana deta hai, jawab badle bina.
- Loop ke andar ka `%` array ke end par ghoomne ka kaam karta hai.
- C++ aur Java me negative number ka `%` negative hota hai. Isiliye lesson `(i - k + n) % n` me `+ n` jodta hai. Hamara formula sirf jodta hai, isliye kabhi negative nahi hota.

### Aam galtiyan

- `k % n` bhoolna, jisse index end ke paar chala jaata hai.
- Galat disha me rotate karna.
- C++ ya Java me `+ n` ke bina `(i - k) % n` likhna: negative index.
- `a` ko badalte hue usi se padhte rehna.

### Edge cases jo hamare tests jaanchte hain

`k = 0`, `k = n`, `k = n - 1`, `n` aur `2n` ke beech `k`, `n = 1` ke saath `k = 10^9`, `n` ke bade multiples, aur `10^5` students ki lists.

### Interview follow-ups

- "Ise in place karo, bina naye array ke." Poore array ko ulta karo, phir pehle `n - k` boxes aur aakhri `k` boxes ko ulta karo, jaisa lesson me hai.
- "Iski jagah right rotate karo." `k` se right rotate karna `n - k` se left rotate karna hai, `% n` ke baad.

**Reflection naye idea ko purane se jodta hai: rotation wahi rotate-by-one hai jo hum jaante hain, aur `% n` batata hai ki unme se kitne sach me ginte hain.**
