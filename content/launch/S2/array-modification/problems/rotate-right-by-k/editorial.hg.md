## Samasya

**Hume `n` song numbers ki ek playlist aur ghanton ki ginti `k` milti hai. Har ghante aakhri gaana aage aa jaata hai. Hume function `rotateRight(a, k)` se `k` ghante baad ki playlist ka ek naya array lautana hai, tab bhi jab `k` 10^9 jitna bada ho.**

```text
Input                Output
6 8                  2 60 31 7 18 44
31 7 18 44 2 60
```

6 ghante baad playlist wapas shuruaat par aa jaati hai, isliye 8 ghante 2 ghante jaise kaam karte hain: aakhri do gaane, `2` aur `60`, aage aa jaate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Ek ghanta aakhri gaane ko aage laata hai aur baaki har gaane ko **ek slot aage** khiskata hai. Ye ek **rotate right by 1** hai.
- `k` ghante ek **rotate right by `k`** hai.
- Hume **naya array lautana hai**. `a` waise hi rehta hai; C++ me wo `const` hai.
- `k` `n` se kahin bada ho sakta hai.
- **Disha** maayne rakhti hai. Left aur right rotation ek jaise dikhte hain, aur galat wala likhna aasan hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> rotateRight(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> b(n);
    // send every song to its slot after k hours
    return b;
}
```

### Playlist ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Kam se kam 1 gaana hota hai.
- Kitni lambi ho sakti hai? **10^5 tak.**
- Kya ek gaana do baar aa sakta hai? **Haan**. Wo baaki gaanon ki tarah hi khisakta hai.

### `k` ke baare me sawaal

- Kya `k` 0 ho sakta hai? **Haan**. Tab kuch nahi hilta.
- Kya `k` `n` se bada ho sakta hai? **Haan**, 10^9 tak.
- Kya `k` `n` ka poora multiple ho sakta hai? **Haan**. Tab bhi kuch nahi hilta.

> **Note:** Yahan do cases alag dikhte hain par jawab ek hi dete hain: `k = 0` aur `k = n`. Achhe hal ko dono me se kisi ke liye special case nahi chahiye.

### Output ke baare me sawaal

- Ek line, `n` numbers, single spaces. Jo array hum lautate hain, harness use print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 6, k = 8:  31 7 18 44 2 60  ->  2 60 31 7 18 44
```

**Kyun ye example?** `k` `n` se bada hai, saare gaane alag hain, aur `2` se left rotation `18 44 2 60 31 7` deta, jo saaf alag hai. To ye example galat disha pakad leta hai.

```text
n = 5, k = 5:  3 6 9 12 15      ->  3 6 9 12 15
```

**Kyun ye example?** `k` `n` ke barabar hai, isliye jawab input hi hai. Isse dikhta hai ki `k` chhota kyun karte hain.

```text
n = 4, k = 3:  7 7 7 7          ->  7 7 7 7
```

**Kyun ye example?** Har gaana same hai. Kram nahi dikhta, par phir bhi jaanch sakte hain ki har slot ko gaana mila aur koi `0` nahi bacha.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- `n` se rotate karne par kuch nahi badalta, isliye sirf `k % n` maayne rakhta hai.
- Ek ghante me slot `i` ka gaana slot `i + 1` par jaata hai, aur aakhri wala ghoom kar slot `0` par.
- To `k` ghante me slot `i` ka gaana slot `i + k` par jaata hai, ghoom kar. Yani `(i + k) % n`.

### Brute force

Pehla idea: ghante ek-ek karke chalao. Ek ghanta hai: aakhri gaana bachao, har gaane ko **right end se** ek slot aage khiskao, aur bachaya gaana slot `0` me rakho.

```python
for _ in range(k % n):
    last = a[n - 1]
    for i in range(n - 1, 0, -1):
        a[i] = a[i - 1]
    a[0] = last
```

Khiskana right se chalta hai taaki koi gaana hilne se pehle overwrite na ho. Ye sahi hai, par `k % n` `n` ke paas ho sakta hai, aur `n = 10^5` par ye lagbhag 10^10 kadam hain. **Bahut dheema.**

### Optimal

Hume pehle se pata hai har gaana kahan pahunchta hai: slot `(i + k) % n`. To hum `a` par ek baar chalte hain aur har gaane ko naye array me wahan **bhejte** hain:

```python
def rotate_right(a, k):
    n = len(a)
    b = [0] * n
    k = k % n
    for i in range(n):
        b[(i + k) % n] = a[i]
    return b
```

Chalo `31 7 18 44 2 60` par haath se chalate hain, jahan `n = 6` aur `k = 8`, index `0` se shuru karke:

- `k = 8 % 6 = 2`.
- `i = 0`: `31` slot `2` me jaata hai.
- `i = 1`: `7` slot `3` me jaata hai.
- `i = 2`: `18` slot `4` me jaata hai.
- `i = 3`: `44` slot `5` me jaata hai.
- `i = 4`: `(4 + 2) % 6 = 0`, to `2` slot `0` me jaata hai.
- `i = 5`: `(5 + 2) % 6 = 1`, to `60` slot `1` me jaata hai.

`b` hai `2 60 31 7 18 44`. Mel khaata hai.

Ek galat raasta jo dekhna chahiye: `b[i] = a[(i + k) % n]` likhne ka mann karta hai, jo lagbhag same dikhta hai. Hamare example par ye `18 44 2 60 31 7` deta hai. **Lekin ye galat jawab hai!** Ab box `i` `k` slot aage se **leta** hai, to har gaana aage ki taraf jaata hai: left rotation. Doosri galti hai memory "bachane" ke liye ek hi array me `b[(i + k) % n] = b[i]` se gaane khiskana. Slot `2` ka gaana hilne se pehle hi `31` se overwrite ho jaata hai, to wo kho jaata hai. **Seekh: "`a[i]` ko `(i + k) % n` par bhejo" aur "`(i + k) % n` se lo" ulti rotations hain. Ek chhote example par disha jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pehle `k = k % n` karte hain? Haan.
- Kya hum `b[(i + k) % n]` me **likhte** hain aur `a[i]` **padhte** hain? Haan.
- Kya sirf `a` se padhte aur sirf `b` me likhte hain? Haan, isliye kuch overwrite nahi hota.
- Kya `k = 0` bina special case ke chalta hai? Haan, har gaana apne hi slot me jaata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: `k` chhota hota hai, phir har gaana apne slot par bheja jaata hai.

[[visual:rotate-right-dry-run]]

### Time complexity kya hai?

`k` ke liye ek `%` aur har gaane ki ek copy, to time complexity `O(n)` hai, `k` kitna bhi bada ho.

### Space complexity kya hai?

Naye array `b` ke liye `O(n)` extra, jo sawaal maangta hai.

### Dilchasp observations

- `k` se right, `n - k` se left ke barabar hai, `% n` ke baad. Pehle `% n` na karo to `n - k` negative ho sakta hai.
- Copy padhne wale aur likhne wale hisse ko alag rakhti hai, isliye loop ka kram maayne nahi rakhta.
- Jab ek hi array me khiskate hain, tab loop ki disha maayne rakhti hai: right khiskao to **right end se**.

### Aam galtiyan

- `b[(i + k) % n] = a[i]` ke dono taraf ulat dena, jo left rotate karta hai.
- `k` chhota kiye bina `n - k` use karna: negative shift, aur Java negative index par exception deta hai.
- Usi array ke andar gaane khiskana, jisse kuch overwrite ho jaate hain.

### Edge cases jo hamare tests jaanchte hain

`k = 0`, `k = n`, `k = n - 1`, `n` aur `2n` ke beech `k`, chhote `n` ke saath `k = 10^9`, har gaana barabar, aur `10^5` gaanon ki playlists.

### Interview follow-ups

- "Ise in place karo." Poore array ko ulta karo, phir pehle `k` aur aakhri `n - k` boxes ko ulta karo.
- "Kya playlist rotate hui bhi?" `b` ko `a` se milao. Ye `k % n == 0` par same hote hain, par dohrati playlist jaise `1 2 1 2` aur `k = 2` par bhi, isliye andaaza lagane se milaana behtar hai.

**Reflection naye idea ko purane se jodta hai: right rotation wahi left rotation hai jo doosri taraf se dekha gaya, aur jaanchne ki ek hi cheez hai ki formula `=` ke kis taraf baitha hai.**
