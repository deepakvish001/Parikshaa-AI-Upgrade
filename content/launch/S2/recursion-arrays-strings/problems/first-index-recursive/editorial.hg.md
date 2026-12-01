## Samasya

**Har query `x` ke liye array me `x` ka pehla index print karo, ya `-1`, aisi recursive search se jo index 0 se shuru hoti hai.**

```text
Input          Output
5              1
4 7 2 7 9      -1
2
7 5
```

`7` index 1 par hai aur phir index 3 par; pehla wala 1 hai. `5` array me nahi hai, to jawab `-1` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me poochho ki value na mile to kya lautana hai, aur do baar aaye to kya. Yahan: `-1`, aur **pehla** (sabse chhota) index.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` values ka ek **array** milta hai aur phir `q` **queries**.
- Har query `x` ke liye hum ek **index** print karte hain, **0 se** gina hua.
- Agar `x` kai baar aaye, to hume **pehla** chahiye. Ye zaroori hai.
- Agar `x` nahi hai, to hum **`-1`** print karte hain, kabhi 0 nahi (0 ek asli index hai).

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int firstIndex(const vector<long long>& a, int i, long long x) {
    // base case: i == a.size()  -> not found
    // base case: a[i] == x      -> found at i
    // otherwise: search the rest, from i + 1
}
```

Array reference se jaata hai, aur sirf index `i` aage badhta hai. Is chapter ka yahi mukhya idea hai.

### Array ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**, `n ≥ 1`.
- Kya values dohra sakti hain? **Haan.** Hume pehla chahiye.
- Kya values negative ya 0 ho sakti hain? **Haan**, `-10^9` se `10^9` tak.

### Queries ke baare me sawaal

- Kitni? **200 tak.**
- Kya koi query array me na ho, aisa ho sakta hai? **Haan**, tab `-1`.

### Output ke baare me sawaal

- Range kya hai? `-1` se `n - 1` tak.
- Recursion kitni gehri hai? **Zyada se zyada 5001 calls**: index 0 se 5000 tak, aakhri wali "end ke paar" wali call hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 4 7 2 7 9,  x = 4   ->  0
```

**Kyun ye example?** Sabse aasan: bilkul pehli call me mil gaya. Ye ye bhi dikhata hai ki "nahi mila" 0 kyun nahi ho sakta.

```text
a = 4 7 2 7 9,  x = 7   ->  1
```

**Kyun ye example?** `7` do baar aata hai. Peeche se search pehle index 3 dhoondhti hai aur galat jawab deti hai.

```text
a = 4 7 2 7 9,  x = 9   ->  4
```

**Kyun ye example?** Value sirf aakhri box me hai. Jo base case ek kadam pehle ruk jaata hai wo ise chhod deta hai.

Haath se chalane ke liye hum `a = 4 7 2 7 9` ko `x = 7` aur `x = 5` ke saath lenge.

Kuch observations:

- Agar `a[i] == x`, to `i` hi jawab hai, **kyunki `i` se pehle ka har index pehle hi jaancha ja chuka hai** aur `x` nahi tha.
- Agar `a[i] != x`, to `i` ka jawab theek `i + 1` ka jawab hai.
- Agar `i == n`, to dekhne ko kuch nahi bacha: jawab `-1` hai.

### Brute force

Baayein se loop wala version:

```python
answer = -1
for i in range(n):
    if a[i] == x:
        answer = i
        break
```

Ye sahi aur simple hai. `break` zaroori hai: uske bina loop chalta rehta hai aur `answer` aakhir me **aakhri** index ban jaata hai.

### Optimal

Recursive version wahi baat kehta hai, har call me ek index. **Leap of faith** use karo: bharosa karo ki `first_index(a, i + 1, x)` `i` ke baad wale hisse me pehla `x` lautata hai.

```python
def first_index(a, i, x):
    if i == len(a):
        return -1
    if a[i] == x:
        return i
    return first_index(a, i + 1, x)
```

**Do base cases** hain: end ke paar (`-1`) aur mil gaya (`i`). **Recursive case** ek kadam daayein jaata hai aur wo call jo bhi lautaye, bina badle wahi lautata hai.

Chalo `x = 7` par haath se chalate hain, index 0 se shuru karke:

```text
firstIndex(a, 0, 7): a[0] = 4, not 7  -> ask index 1
  firstIndex(a, 1, 7): a[1] = 7       -> return 1
```

- Index 0 par value 4 hai, to hum index 1 wali call se poochhte hain.
- Index 1 par value 7 hai: mil gaya. Ye 1 lautata hai, aur index 0 us 1 ko bina badle upar bhej deta hai.

Aur `x = 5` par:

```text
firstIndex(a, 0, 5) -> 1 -> 2 -> 3 -> 4 -> firstIndex(a, 5, 5): i == 5, return -1
```

- Index 0 se 4 tak values 4, 7, 2, 7, 9 hain, inme se koi 5 nahi.
- `i = 5` wali call end ke paar hai aur `-1` lautati hai. Har frame `-1` ko upar bhej deta hai.

> **Note:** Array reference se jaata hai, isliye har call `O(1)` memory leti hai. Agar har call baaki array ki copy banati, to 5000 values ka matlab lagbhag 12.5 million copy ki hui values hota.

Ek galat raasta jo dekhna chahiye: search end ke paar jaaye to `0` lautao. Bekhatar dikhta hai, par tab "nahi mila" aur "index 0 par mila" ek hi cheez print karte hain. **Seekh: "nahi mila" wali value aisi honi chahiye jo kabhi asli jawab na ho sake.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya end check `i == n` `a[i]` padhne se **pehle** hota hai? Haan, to hum kabhi end ke paar nahi padhte.
- Kya aakhri value `a[n - 1]` jaanchi jaati hai? Haan, `i = n - 1` wali call use jaanchti hai.
- Kya har search index 0 se shuru hoti hai? Haan, `firstIndex(a, 0, x)`.
- Kya array bina copy ke bheja gaya? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam do base cases me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: `7` ki search index 1 par rukti hai, `5` ki search end tak chalti hai.

[[visual:first-index-recursive-dry-run]]

### Time complexity kya hai?

Ek query zyada se zyada `n + 1` calls karti hai, har ek `O(1)`. `q` queries ke saath time complexity `O(q · n)` hai, zyada se zyada lagbhag ek million calls.

### Space complexity kya hai?

Stack me zyada se zyada `n + 1` frames hote hain, to `O(n)`.

### Dilchasp observations

- Search pehle match par ruk jaati hai, to wo baad wali copies ko dekhti bhi nahi.
- Daayein end se search karne par **aakhri** index milta hai. Dono kaam ke hain; ye alag sawaal hain.
- Yahan ki recursion `break` wala loop hi hai, function ki tarah likha hua. Aisi har simple recursion ka ek loop version hota hai.

### Aam galtiyan

- Peeche se search karna: aakhri index, pehla nahi.
- "Nahi mila" ke liye 0 lautana.
- `i == n - 1` par ruk jaana, to aakhri value kabhi jaanchi nahi jaati.
- `i == n` jaanchne se pehle `a[i]` padhna.

### Edge cases jo hamare tests jaanchte hain

`n = 1` (mila aur nahi mila), sirf aakhri index par value, har box me wahi value, bahut saari dohraai values, negative values aur 0, aisi queries jo saari gayab hain, aur sabse gehri recursion ke liye gayab queries ke saath `n = 5000`.

### Interview follow-ups

- "Aakhri index lautao." `n - 1` se shuru karke neeche jao, ya baayein se search karke chalte raho.
- "`x` kitni baar aata hai, ye lautao." `(a[i] == x) + count(a, i + 1, x)` lautao, end par 0.

**Reflection naye idea ko purane se jodta hai: arrays chapter ki loop wali search ek index ka function ban jaati hai, aur pehla match wahi pehla base case hai jahan wo pahunchti hai.**
