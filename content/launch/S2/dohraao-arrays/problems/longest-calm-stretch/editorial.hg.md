## Samasya

**Hume `n` balance readings aur ek number `d` milta hai. Shaant hissa padosi readings ka aisa block hai jisme har badlav ka size zyada se zyada `d` ho. Sabse lambe shaant hisse ki lambai print karni hai.**

```text
Input                      Output
8 5                        5
10 12 9 30 33 31 36 35
```

Badlav `2, 3, 21, 3, 2, 5, 1` hain. Sirf 21 hi 5 se bada hai, isliye readings `10 12 9` aur `30 33 31 36 35` me bant jaati hain. Doosre block me 5 readings hain.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Revision set me wo shabd dhoondho jo pattern ka naam lete hain. "Lagaataar" aur "sabse lamba" saath me ek counter ka matlab hai jo badhta hai aur phir se shuru hota hai: barabar values ke sabse lambe block wala hi idea, bas test alag hai.

Chalo statement ko uske **key parts** me todte hain:

- Hume samay ke kram me `n` **readings** milti hain, aur ek seema `d`.
- `a[i - 1]` se `a[i]` ka kadam **shaant** hai jab badlav ka **size** zyada se zyada `d` ho: `|a[i] - a[i - 1]| <= d`.
- **Girna** bhi **badhne** jaisa gina jaata hai. Isiliye `| |` wali dandiyan hain. Ye zaroori hai.
- Shaant hissa **padosiyon** se banta hai. Ek bada kadam use tod deta hai.
- Akeli ek reading **lambai 1** ka hissa hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int longestCalm(const vector<long long>& a, long long d) {
    // walk once, grow or restart the current stretch, keep the best
    return best;
}

int main() {
    // read n and d, read the readings, print longestCalm(a, d)
    return 0;
}
```

### Readings ke baare me sawaal

- Kya list me ek hi reading ho sakti hai? **Haan**. Tab jawab 1 hai.
- Kya reading negative ho sakti hai? **Haan**. Balance zero se neeche ja sakta hai.
- Kitni badi? **-10^9 se 10^9 tak.** To ek badlav `10^9 - (-10^9) = 2·10^9` ho sakta hai.

> **Note:** `2·10^9` 32-bit `int` me bas aa jaata hai, jiski seema lagbhag `2.147·10^9` hai. Ye bahut kareeb hai, aur hisaab ka ek aur kadam overflow kar dega. Readings aur badlav ke liye C++ me `long long` aur Java me `long` lo.

### `d` ke baare me sawaal

- Kya `d` 0 ho sakta hai? **Haan**. Tab sirf barabar padosi shaant hain.
- Kya `d` har badlav se bada ho sakta hai? **Haan**. Tab poori list ek hi hissa hai.

### Output ke baare me sawaal

- 1 se `n` tak ka ek number.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
d = 5:  10 12 9 30 33 31 36 35      ->  5
```

**Kyun ye example?** Sabse lamba hissa **bilkul aakhir** me hai, aur uske andar girawat bhi hai (33 se 31, 36 se 35).

```text
d = 10: 500 490 480 -100 -95 -90    ->  3
```

**Kyun ye example?** Bada badlav 580 ki **girawat** hai, negative numbers me. Jo code girawat ka size bhool jaata hai, wo sab kuch jod kar 6 ka ek hissa bana deta hai.

```text
d = 0:  7                           ->  1
```

**Kyun ye example?** Ek reading. Loop kabhi nahi chalta, isliye shuruaati values hi jawab honi chahiye.

Kuch observations:

- Kadam `i` shaant hai ya nahi, ye sirf `a[i - 1]` aur `a[i]` par nirbhar hai.
- Har reading theek ek hisse ki hai, isliye ek walk har hissa ek baar dekhti hai.
- Jo reading hissa todti hai, wo agle hisse ki **pehli** reading hai.

### Brute force

Har reading ko shuruaat maano, aur tab tak aage chalo jab tak har kadam shaant ho:

```python
for start in range(n):
    end = start
    while end + 1 < n and abs(a[end + 1] - a[end]) <= d:
        end += 1
    best = max(best, end - start + 1)
```

Ye sahi hai. Par jab poori list shaant ho, to start 0 `n - 1` kadam chalta hai, start 1 `n - 2`, aur aise hi: `10^5` readings par lagbhag `n^2 / 2 = 5·10^9` kadam. Bahut dheema. Barbaadi saaf hai: ye ek hi hisse ko uske andar ki har reading se dobara naapta hai.

### Optimal

`cur` rakho, box `i` par **khatam hone wale** shaant hisse ki lambai, aur `best`. Dono 1 se shuru hote hain, box 0 ke liye. Phir 1 se har `i` ke liye:

1. `gap = abs(a[i] - a[i - 1])`.
2. Agar `gap <= d`, hissa aage badhta hai: `cur += 1`. Warna box `i` par naya hissa shuru hota hai: `cur = 1`.
3. `best = max(best, cur)`, **har** kadam par.

```python
def longest_calm(a, d):
    best = 1
    cur = 1
    for i in range(1, len(a)):
        gap = abs(a[i] - a[i - 1])
        if gap <= d:
            cur += 1
        else:
            cur = 1
        best = max(best, cur)
    return best
```

Chalo pehle sample par haath se chalate hain, `d = 5`, index 0 se shuru karke:

- `i = 0`: `cur = 1`, `best = 1`.
- `i = 1`: gap `2`, shaant, `cur = 2`, `best = 2`.
- `i = 2`: gap `3`, shaant, `cur = 3`, `best = 3`.
- `i = 3`: gap `21`, shaant nahi, `cur = 1`, `best = 3`.
- `i = 4`: gap `3`, `cur = 2`. `i = 5`: gap `2`, `cur = 3`. `best` 3 hi rehta hai.
- `i = 6`: gap `5`, theek `d`, shaant, `cur = 4`, `best = 4`.
- `i = 7`: gap `1`, `cur = 5`, `best = 5`.

Jawab 5 hai. Best **aakhri** kadam par, loop ke andar hi, badla.

Ek galat mod jo dekhne layak hai: bahut log `best` ko sirf tab update karte hain jab hissa **toot-ta** hai, `else` branch me. Ye natural lagta hai, par aakhri hissa loop ke andar kabhi nahi toot-ta. Hamare sample par `best` `i = 3` par 3 banta hai aur aakhir ka 5 kabhi nahi dekhta, isliye code 3 print karta hai. Doosri fisalan hai `abs` ke bina `a[i] - a[i - 1] <= d` likhna: tab har girawat "shaant" ho jaati hai, aur doosra example 6 print karta hai. **Seekh: har kadam par compare karo, taaki aakhri group ke liye koi khaas case na lage, aur badlav ko uske size se naapo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `cur` aur `best` 1 se shuru hote hain? Haan.
- Kya loop `i = 1` se shuru hota hai, taaki `a[i - 1]` maujood ho? Haan.
- Kya badlav `abs` se, 64-bit me, naapa gaya? Haan.
- Kya naya hissa 1 se shuru hota hai, 0 se nahi? Haan.
- Kya `best` har kadam par update hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: `cur` kaise badhta hai, bade badlav par phir se shuru hota hai, aur `best` uske peeche kaise chalta hai.

[[visual:calm-stretch-dry-run]]

### Time complexity kya hai?

`n - 1` kadmon ki ek walk, har kadam `O(1)` kaam, isliye Time complexity `O(n)` hai. Brute force `O(n^2)` tha.

### Space complexity kya hai?

`O(1)` extra: `cur`, `best` aur `gap`. Readings khud `O(n)` leti hain.

### Dilchasp observations

- `d = 0` ke saath ye bilkul barabar values ka sabse lamba block hai.
- `cur` ka matlab hai "`i` par khatam hone wala hissa". 1 se shuru, 1 jodo, 1 se dobara: har niyam isi vaakya se nikalta hai.
- Sirf badlav ka size maayne rakhta hai, uski disha kabhi nahi.

### Aam galtiyan

- `best` ko sirf hissa tootne par update karna.
- `abs` nahi, isliye girawat shaant dikhti hai.
- Tootne par `cur = 0`, jisse baad ke hisse ek chhote ho jaate hain.
- Bina gunjaaish ke 32-bit badlav.

### Hamare tests kin edge cases ko jaanchte hain

Ek reading, barabar aur alag readings ke saath `d = 0`, theek `d` ke barabar badlav, baari-baari badhna aur girna, aakhir me sabse lamba hissa, `-10^9` aur `10^9` ki readings jinka badlav `2·10^9` hai, aur poori shaant list.

### Interview follow-ups

- "Batao sabse lamba hissa kahan shuru hota hai." Jab `cur` `best` ko peeche chhode, hissa `i - cur + 1` par shuru hua tha.
- "Ek hisse ke andar ek bada badlav chalne do." Do counters rakho, ek jisme koi break use nahi hua aur ek jisme hua.

**Reflection naye idea ko purane se jodta hai: ye traversal ka sabse-lamba-block counter hai, jisme "barabar" ki jagah "kaafi kareeb" aa gaya.**
