## Samasya

**Ek desk par `n` books ki ek line hai. 1 se ginti karke, har `k`-th book repair me jaati hai. Ek function `skipEveryKth(v, k)` likho jo rehne wali books ki nayi list unke kram me lautaye.**

```text
Input                    Output
7 3                      5
41 8 15 23 4 16 42       41 8 23 4 42
```

Positions 3 aur 6, 3 ke multiples hain, isliye books `15` aur `16` repair me jaati hain. Baaki paanch books usi kram me wapas jaati hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ek chhota jawab, jaise "positions 0 se gini jaati hain ya 1 se?", tumhare code ki poori line badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume ek line me `n` book codes milte hain, aur ek step `k`.
- **Positions 1 se shuru hoti hain.** Pehli book position 1 par hai, 0 par nahi. Ye zaroori hai, kyunki hamare boxes 0 se shuru hote hain.
- Book repair me tab jaati hai jab uski position `k` ka **multiple** ho: `k`, `2k`, `3k`, aur aage.
- Hum **nayi list lautate hain**. Line `v` khud nahi badalti.
- Hum nayi list ka size print karte hain, phir uski values.

Koi logic likhne se pehle function ka dhaancha ye hai:

```cpp
vector<long long> skipEveryKth(const vector<long long>& v, int k) {
    vector<long long> kept;
    // add every book that stays
    return kept;
}
```

Andar ka code abhi nahi pata, par ye pata hai ki andar kya jaata hai (ek list aur ek number) aur bahar kya aata hai (anjaan size ki nayi list).

### Line ke baare me sawaal

- Kya line khaali ho sakti hai? **Nahi**, `n` kam se kam 1 hai.
- Kya do books ka code same ho sakta hai? **Haan.** Wo phir bhi do books hain, har ek ki apni position.
- Code kitna bada ho sakta hai? **10^6 tak.**

### k ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab har position 1 ka multiple hai, aur har book jaati hai.
- Kya `k`, `n` se bada ho sakta hai? **Haan.** Tab koi position `k` tak nahi pahunchti, aur har book rehti hai.

> **Note:** "Jawab me kitni values hongi?" Yahan jawab hai "dekhe bina nahi pata". Yahi dynamic list ka ishaara hai: khaali shuru karo aur push karo.

### Output ke baare me sawaal

- Pehle ginti, phir codes ek line me.
- Agar kuch na bache, to doosri line khaali hoti hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 3:   41 8 15 23 4 16 42   ->   41 8 23 4 42
```

**Kyun ye example?** Ye ek normal case hai jisme do books hatti hain, aur aakhri book rehti hai, to hum jaanch sakte hain ki loop jaldi nahi rukta.

```text
k = 1:   9 9 2 9 2   ->   (nothing)
```

**Kyun ye example?** Har book jaati hai. Jawab ki list khaali hai, isliye output ki doosri line khaali hai.

```text
k = 5:   6 7 8   ->   6 7 8
```

**Kyun ye example?** `k`, `n` se bada hai, isliye kuch nahi hatta. Jawab line ki copy hai.

Haath se chalane ke liye hum pehla example lenge. Isme beech me books hatti hain aur dono siron par books rehti hain.

Kuch observations:

- Book rahegi ya nahi, ye **sirf uski apni position** par tika hai, doosri books par nahi.
- Box `i` me position `i + 1` wali book hai.
- To "repair me jaati hai" ka test `(i + 1) % k == 0` hai.

### Brute force

Ek seedha idea: pehle kharab positions `k, 2k, 3k, ...` ek set me likh lo. Phir 1 se `n` tak saari positions par chalo aur jo set me nahi hain unhe copy karo.

```python
marked = set()
pos = k
while pos <= n:
    marked.add(pos)
    pos += k
kept = [v[p - 1] for p in range(1, n + 1) if p not in marked]
```

Ye sahi hai, par ye ek aur structure banata hai sirf us sawaal ke liye jiska jawab har position par ek `%` de sakta hai.

### Optimal

Chalo line par ek baar chalte hain aur har book ka faisla wahi karte hain. Index 0 se shuru karo:

- `i = 0`, position 1. `1 % 3 = 1`, 0 nahi. `41` rakho. kept = `41`.
- `i = 1`, position 2. `2 % 3 = 2`. `8` rakho. kept = `41 8`.
- `i = 2`, position 3. `3 % 3 = 0`. `15` chhodo.
- `i = 3`, position 4. `23` rakho. `i = 4`, position 5. `4` rakho.
- `i = 5`, position 6. `6 % 3 = 0`. `16` chhodo.
- `i = 6`, position 7. `42` rakho. kept = `41 8 23 4 42`, size 5.

```python
def skip_every_kth(v, k):
    kept = []
    for i in range(len(v)):
        pos = i + 1
        if pos % k == 0:
            continue
        kept.append(v[i])
    return kept
```

Ek galat raasta jo dekhna chahiye: "kharab books ko `v` se hi hata do". C++ me ye loop ke andar `v.erase(v.begin() + i)` hai. Hamare example me `i = 2` par `15` erase hoti hai, aur phir baad ki har book ek box left khisak jaati hai: ab `23` box 2 me hai aur `16` box 4 me. `i = 5` par code position 6 jaanchta hai, par box 5 me ab `42` hai, to `42` erase hoti hai aur `16` reh jaati hai. **Seekh: list par indexes se chalte waqt usme se kabhi kuch mat hatao. Uski jagah nayi list banao.**

> **Note:** Doosri fisalan hai `i % k == 0` jaanchna. Ye box number leta hai, isliye boxes 0, 3, 6 hatata hai: 1st, 4th aur 7th books. Story ki position ko hamesha `i + 1` se box me badlo.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Kuch sanity checks:

- Kya test `(i + 1) % k == 0` hai, `+ 1` ke saath? Haan.
- Kya hum nayi list me jodte hain aur `v` ko nahi chhoote? Haan, C++ me `v` ek `const` reference hai.
- Kya khaali jawab par bhi khaali doosri line print hoti hai? Haan, khaali list ka join khaali hota hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har position, `%` ka test, aur nayi list ka badhna.

[[visual:skip-kth-dry-run]]

### Time complexity kya hai?

Hum har book ko ek baar dekhte hain aur ek `%` aur zyada se zyada ek push karte hain, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

Nayi list ke liye `O(n)` extra. Sabse bure case (`k > n`) me isme har book hoti hai.

### Dilchasp observations

- Jawab me theek `n - n / k` books hoti hain (integer division). `n = 7, k = 3` par ye `7 - 2 = 5` hai.
- Nayi list ne samasya aasan kar di: chalte waqt kuch nahi khisakta.
- Usi jagah erase karna dheema bhi hai: har erase baad ki har value ko khiskaata hai, isliye kai erase lagbhag `n * n` kadam lete hain.

### Aam galtiyan

- Chalte waqt usi list se erase karna. Positions khisak jaati hain.
- `(i + 1) % k` ki jagah `i % k` jaanchna.
- List khaali ho to khaali line ki jagah kuch bhi print na karna.

### Hamare tests kaunse edge cases jaanchte hain

`k = 1`, `k = n`, `k > n`, `k = 2`, barabar codes, ek book, aur 100,000 books ki lambi lines.

### Interview follow-ups

- "Kya ise usi jagah, bina nayi list ke, kar sakte ho?" Haan: ek write index `w` rakho, book rahe to `v[i]` ko `v[w]` me copy karo, aur ant me `v` ko `w` tak chhota karo.
- "Agar har k-th book baar-baar hatai jaaye jab tak ek book na bache?" Wo nayi samasya hai; tab har round ke baad position ka niyam badal jaata hai.

**Reflection naye idea ko purane se jodta hai: position se filter karna value se filter karne jaisa hi hai, bas test `v[i]` ki jagah `i + 1` ko dekhta hai.**
