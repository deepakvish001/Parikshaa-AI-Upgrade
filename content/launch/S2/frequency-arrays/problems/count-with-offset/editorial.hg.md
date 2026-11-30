## Samasya

**`n` readings `-1000` se `1000` tak ke whole numbers hain. Har alag reading aur wo kitni baar aayi, sabse chhoti reading se sabse badi tak print karo. `countWithOffset(a)` likho, ek count array jo reading `x` ke liye box `x + 1000` use karta hai.**

```text
Input                    Output
6                        -35 3
-35 12 -35 0 12 -35      0 1
                         12 2
```

`-35` teen baar aata hai, `0` ek baar aur `12` do baar, aur ye badhte kram me print hote hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Kisi value ko index banane se pehle sabse pehla sawaal hai "kya value negative ho sakti hai?". Index `0` ya usse bada hona chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **readings** milti hain, har ek **`-1000` se `1000`** tak.
- Hum **sirf wahi readings print karte hain jo aayin**, har ek ek baar, apni **ginti** ke saath.
- Lines **sabse chhoti reading se sabse badi tak** jaati hain.
- Readings **negative** ho sakti hain, par array ke boxes `0` se shuru hote hain. Ye zaroori hai: poori samasya yahi hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
const int OFFSET = 1000;

vector<int> countWithOffset(const vector<int>& a) {
    // return cnt with 2001 boxes, cnt[x + OFFSET] = how many times x appears
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (readings), bahar kya aata hai (count array), aur dono ko jodne wala niyam: **reading `x` box `x + 1000` me rehti hai**.

### Readings ke baare me sawaal

- Kya reading negative ho sakti hai? **Haan**, `-1000` tak.
- Kya reading `0` ho sakti hai? **Haan**.
- Kitni alag readings mumkin hain? **`2001`**: `1000` negative, `0`, aur `1000` positive.
- Kya readings kram me hain? **Nahi**.

### Output ke baare me sawaal

- Zyada se zyada kitni lines? **`2001`**, har mumkin reading ki ek.
- Kya hamesha kam se kam ek line hoti hai? **Haan**, `n ≥ 1`.

> **Note:** Output sorted hona chahiye, par hum kuch sort nahi karenge. Box `0` se upar chalaya gaya count array values ko muft me kram se deta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
0                  ->  0 1
```

**Kyun ye example?** Ek reading, aur wo `0` hai, range ka beech. Ye jaanchta hai ki `0` box `1000` me jaata hai, box `0` me nahi.

```text
1000 -1000 1000 7  ->  -1000 1 / 7 1 / 1000 2
```

**Kyun ye example?** Dono chhor. `-1000` ko box `0` me aur `1000` ko box `2000` me jaana chahiye, pehla aur aakhri box.

```text
-35 12 -35 0 12 -35   ->  -35 3 / 0 1 / 12 2
```

**Kyun ye example?** Negative, zero aur positive readings ka mel, dohraav ke saath, bina kram ke. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Values chhoti hain: sirf `2001` mumkin readings, isliye har reading ka ek box sasta hai.
- Sabse chhoti reading `-1000` hai. Agar har reading me **`1000` jod do**, to sabse chhoti `0` aur sabse badi `2000` ban jaati hai.
- Har value me ek hi number jodne se unka **kram bana rehta hai**. To boxes ka kram ab bhi readings ka kram hai.

### Brute force

Har value `v` ke liye `-1000` se `1000` tak, saari readings dekho aur `v` gino. Agar ginti `0` nahi, to `v` print karo.

```python
for v in range(-1000, 1001):
    c = 0
    for x in a:
        if x == v:
            c += 1
    if c > 0:
        print(v, c)
```

Ye sahi hai, aur kram me bhi print karta hai. Par ye list `2001` baar padhta hai: `10^5` readings par lagbhag `2·10^8` kadam. Python me bahut dheema.

### Optimal

Count array ekdum sahi rehta, bas `cnt[-35]` koi box nahi hai. Isliye hum **khiskaate** hain: reading `x` box **`x + OFFSET`** me jaati hai, `OFFSET = 1000` ke saath.

- `-1000 + 1000 = 0`, pehla box.
- `0 + 1000 = 1000`, beech ka box.
- `1000 + 1000 = 2000`, aakhri box.

To hume boxes `0` se `2000` tak chahiye: **`2001` boxes**. Print karte waqt hum ulta chalte hain: **box `b` reading `b - 1000` hai**.

```python
def count_with_offset(a):
    cnt = [0] * (2 * OFFSET + 1)
    for i in range(len(a)):
        x = a[i]
        cnt[x + OFFSET] += 1
    return cnt
```

Chalo `-35 12 -35 0 12 -35` par index 0 se haath se chalate hain:

- `i = 0`: `x = -35`, box `965` `1` ban jaata hai.
- `i = 1`: `x = 12`, box `1012` `1` ban jaata hai.
- `i = 2`: `x = -35`, box `965` `2` ban jaata hai.
- `i = 3`: `x = 0`, box `1000` `1` ban jaata hai.
- `i = 4`: `x = 12`, box `1012` `2` ban jaata hai.
- `i = 5`: `x = -35`, box `965` `3` ban jaata hai.

Print walk `b = 0, 1, 2, ...` chalti hai. Pehla bhara box `965` hai: `965 - 1000 = -35` aur `3` print karo. Phir box `1000`: `0 1`. Phir box `1012`: `12 2`.

Ek galat raasta jo dekhna chahiye: ginte waqt offset jodo, par print karte waqt use hatana bhool jao. Output ban jaata hai `965 3`, `1000 1`, `1012 2`. Ginti sahi hai aur kram bhi sahi, isliye ye lagbhag sahi dikhta hai, par har reading `1000` zyada hai. **Seekh: offset do kaamon ki jodi hai, andar jaate waqt `+1000` aur bahar aate waqt `-1000`. Dono ek saath likho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `2001` boxes hain, taaki box `2000` maujood ho? Haan: `2 * OFFSET + 1`.
- Kya har reading `x + OFFSET` use karti hai, kabhi `x` nahi? Haan.
- Kya print `b - OFFSET` use karta hai? Haan, harness yahi karta hai.
- Kya khaali boxes chhodte hain? Haan: `if cnt[b] > 0`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har reading apne khiske hue box me jaati hai, phir wo walk jo bhare boxes print karti hai.

[[visual:count-with-offset-dry-run]]

### Time complexity kya hai?

Ginna `O(n)` hai. Print walk hamesha `2001` boxes dekhti hai. Time complexity `O(n + 2001)` hai.

### Space complexity kya hai?

Count array ke liye `O(2001)`.

### Dilchasp observations

- Offset "`-1000` se `1000` tak ki values" ko "`0` se `2000` tak ke indexes" me badal deta hai, kram badle bina.
- Count array ko box ke kram me chalna ek sort hai: ye **counting sort** hai, aur isme koi tulna nahi lagi.
- Yahi trick kisi bhi chhoti range `L..R` par chalti hai: box `x - L`, aur `R - L + 1` boxes.

### Aam galtiyan

- Offset nahi: negative `x` ke saath `cnt[x]`. Java exception deta hai; C++ array ke bahar likh deta hai.
- `b - 1000` ki jagah `b` print karna.
- `2000` boxes banana, to `1000` bahar gir jaata hai.
- Khaali boxes ko `value 0` ki tarah print karna.

### Edge cases jo hamare tests jaanchte hain

`0` ki ek reading, `-1000` ki ek reading, sirf negative readings, sirf positive readings, sirf dono chhor, ek value aur uska negative, `-1000` ki `10^5` copies, aur ek test jisme saari `2001` readings aati hain.

### Interview follow-ups

- "Values `-10^9` se `10^9` tak?" Bahut zyada boxes; hash map lo, ya aage ke stage me sort karo.
- "Har reading ko utni baar print karo jitni baar wo aayi, sorted." Wahi walk, `value` ko `cnt[b]` baar print karo.

**Reflection naye idea ko purane se jodta hai: offset wahi "story number aur box number" wala khiskaav hai jo arrays chapter me tha, ab negative values ko fit karne ke liye.**
