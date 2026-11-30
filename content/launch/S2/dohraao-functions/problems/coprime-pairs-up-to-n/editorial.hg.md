## Samasya

**Har `n` ke liye un pairs `(i, j)` ko gino jinme `1 ≤ i < j ≤ n` aur `gcdOf(i, j) = 1`. Ek function `countCoprime(n)` likho aur use function `countPairs(n)` ke andar use karo.**

```text
Input          Output
3              0
1              5
4              9
5
```

Ek player se koi pair nahi banta. `4` ke liye friendly pairs `(1, 2)`, `(1, 3)`, `(1, 4)`, `(2, 3)` aur `(3, 4)` hain: paanch, kyunki `(2, 4)` divisor 2 share karta hai. `5` ke liye hum ye paanch rakhte hain aur `(1, 5)`, `(2, 5)`, `(3, 5)` aur `(4, 5)` jodte hain, to jawab `9` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ginti wale problem me sabse zaroori sawaal hai "**theek-theek ek item kya hai?**" Kya `(2, 3)` aur `(3, 2)` ek hi hain? Kya koi player khud ke saath pair ban sakta hai? Har jawab ginti badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **camps** milte hain, aur har camp me ek number `n` hai: players `1` se `n` tak ki jerseys pehente hain.
- Har camp ke liye hum **ek number print karte hain: kitne friendly pairs** hain.
- Pair me **do alag players** hote hain, aur **kram ka matlab nahi**: hum sirf `i < j` ginte hain. Ye zaroori hai. `(2, 3)` aur `(3, 2)` ek hi pair hain, aur `(1, 1)` pair hai hi nahi.
- Pair friendly hai jab **`gcdOf(i, j) = 1`**.
- Samasya **do functions** maangti hai: pichhle problem wala `countCoprime(n)`, aur `countPairs(n)` jo use use karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long countCoprime(long long n) {
    // how many x in 1..n have gcdOf(x, n) == 1
}

long long countPairs(long long n) {
    // how many pairs i < j <= n have gcdOf(i, j) == 1, using countCoprime
}
```

Abhi nahi pata ki `countPairs`, `countCoprime` ko kaise use karega. Par dhaancha pehle se batata hai ki pairs ka jawab akele numbers ke jawabon se banna chahiye.

### n ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**. Tab sirf ek player hai aur jawab 0 hai.
- `n` kitna bada ho sakta hai? **2000 tak.**
- Kitne camps? **Zyada se zyada 3.**
- Kya do camps ka `n` same ho sakta hai? **Haan**. Har camp ka jawab alag se diya jaata hai.

> **Note:** `n ≤ 2000` jaisi chhoti seema problem setter ka sandesh hai. Ye kehti hai ki lagbhag `n²` steps chalne chahiye, kam se kam tez bhasha me. Hamesha poochho: "**kis** bhasha me kaafi tez?"

### Pairs ke baare me sawaal

- Kya `(2, 3)` aur `(3, 2)` ek hi pair hain? **Haan**. Hum use ek baar ginte hain.
- Kya koi player khud ke saath pair ban sakta hai, jaise `(4, 4)`? **Nahi**. Aur `(1, 1)` bhi pair nahi hai, chahe `gcdOf(1, 1) = 1` ho.
- Kya player `1` kisi pair me ho sakta hai? **Haan**, aur har `j` ke liye `gcdOf(1, j) = 1`, isliye player `1` sabke saath friendly hai. `n ≥ 2` ke liye sirf isi se `n − 1` pairs milte hain.
- Kya do even players friendly ho sakte hain? **Kabhi nahi**: 2 dono ko divide karta hai. To friendly pair me zyada se zyada ek number even hota hai.

Ye chaar jawab pehle hi bahut kuch bata dete hain. Jawab kam se kam `n − 1` hai (player `1` wale saare pairs), aur saare `n · (n − 1) / 2` pairs se kaafi kam hai, kyunki kai pairs me dono even hote hain.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? Saare pairs ki ginti `n · (n − 1) / 2` hai, jo `n = 2000` ke liye `1999000` hai. Jawab isse chhota hai, lagbhag `1.2 · 10^6`. Ye `int` me aa jaata hai, par aadat surakshit rakhne ke liye hum `long long` / `long` lete hain.
- Kya jawab 0 ho sakta hai? **Haan**, sirf `n = 1` ke liye.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 4:  (1,2) (1,3) (1,4) (2,3) (2,4) (3,4)
         yes   yes   yes   yes   no    yes      ->  5
```

**Kyun ye example?** Ye itna chhota hai ki har pair likha ja sake, aur isme theek ek pair friendly nahi hai. Saare chhe pairs likhne se niyam `i < j` bhi dikhta hai: har pair ek baar aata hai.

```text
n = 1:  no pairs                                 ->  0
```

**Kyun ye example?** Ye sabse chhota input hai. Ye jaanchta hai ki hum `(1, 1)` nahi ginte. `gcdOf(1, 1) = 1`, isliye laaparwah program ise friendly gin leta hai.

```text
n = 5:  the 5 pairs of n = 4, plus (1,5) (2,5) (3,5) (4,5)   ->  9
```

**Kyun ye example?** `4` se `5` par jaane se sirf wo pairs judte hain jo player `5` ko use karte hain. Kyunki `5` prime hai, chaaron friendly hain. Isse dikhta hai ki jawab kaise badhta hai.

```text
n = 6:  the 9 pairs of n = 5, plus (1,6) and (5,6)             ->  11
```

**Kyun ye example?** Player `6`, `2`, `3` aur `4` ke saath divisor share karta hai, isliye sirf do naye pairs aate hain. Pichhle example ke saath milkar, ye dikhata hai ki naye pairs is par nirbhar hain ki **kaunsa number** juda.

Haath se chalane ke liye hum `n = 5` lenge. Isme ek non-friendly pair hai, ek prime hai, aur pairs itne kam hain ki jaanche ja sakein.

Kuch observations:

- Har pair ka ek **bada number** `j` hota hai. Agar pairs ko `j` ke hisaab se group karein, to har pair theek ek group me hota hai.
- `j` ke group me wo partners `i < j` hain jo `j` ke saath friendly hain. `j = 4` ke liye wo `1` aur `3` hain; `j = 5` ke liye `1, 2, 3, 4`.
- To `answer(n) = answer(n − 1) + (n ke partners ki ginti)`. Examples ye dikhate hain: `5 + 4 = 9`, `9 + 2 = 11`.

### Brute force

Definition seedha plan deti hai: har pair `i < j` try karo, aur jinka gcd 1 hai unhe gino.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def count_pairs(n):
    count = 0
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            if gcd_of(i, j) == 1:
                count += 1
    return count
```

Andar wala loop `i + 1` se shuru hota hai, isliye har pair me `i < j` hai, aur koi pair do baar nahi dikhta. Chalo ise `n = 5` par chalate hain, `i = 1` se shuru karke:

- `i = 1`: `j = 2, 3, 4, 5`. `gcd_of(1, j)` hamesha 1 hai, to chaaron gine jaate hain. Ginti 4 hai.
- `i = 2`: `gcd_of(2, 3) = 1` gina jaata hai; `gcd_of(2, 4) = 2` nahi; `gcd_of(2, 5) = 1` gina jaata hai. Ginti 6 hai.
- `i = 3`: `gcd_of(3, 4) = 1` aur `gcd_of(3, 5) = 1`. Ginti 8 hai.
- `i = 4`: `gcd_of(4, 5) = 1`. Ginti **9** hai.
- `i = 5`: andar wala loop khaali hai.

Ye sahi hai. Ye kitna tez hai? `n = 2000` ke liye lagbhag `n² / 2 = 2 · 10^6` pairs hain, aur har `gcd_of` kuch hi steps leta hai (is size ke numbers ke liye zyada se zyada lagbhag 15). Ye har camp ke lagbhag `10^7` simple steps hain. C++ ya Java me ye ek second se kaafi kam me chalta hai. Python me, jo ek second me sirf kuch million simple steps karta hai, `n = 2000` ke teen camps kai second lete hain. **Brute force ek bhasha me theek hai aur doosri me bahut dheema.**

> **Note:** Apni bhasha ki mota-mota speed jaano. C++ aur Java ek second me lagbhag `10^8` simple steps karte hain; Python lagbhag `3 · 10^6`. Wahi idea ek me pass aur doosri me fail ho sakta hai, isliye seema `n ≤ 2000` ye vaada nahi karti ki `n²` har jagah chalega.

Ek galat raasta jo dekhna chahiye: aksar pehla version dono loops `1..n` par chalata hai aur sirf `i == j` chhodta hai.

```python
for i in range(1, n + 1):
    for j in range(1, n + 1):
        if i != j and gcd_of(i, j) == 1:
            count += 1
```

`n = 4` ke liye ye 5 nahi, 10 print karta hai. **Lekin `(2, 3)` aur `(3, 2)` ek hi pair hain!** Har pair do baar gina jaata hai. Aur agar `i != j` check hata do, to `(1, 1)` bhi ghus aata hai. **Seekh: pair ginne wale problem me pehle tay karo ki ek pair kya hai, phir loops ko uske hisaab se banao. `j` ka `i + 1` se shuru hona har unordered pair ko ek baar ginne ka aam tareeka hai.**

### Optimal

Chalo groups wala observation use karte hain. Bada number `j` fix karo. Uske partners wo numbers `i` hain jinme `1 ≤ i < j` aur `gcdOf(i, j) = 1`.

Ab pichhla problem dekho: `countCoprime(j)` un numbers `x` ko ginta hai jinme `1 ≤ x ≤ j` aur `gcdOf(x, j) = 1`. Us range me `x = j` bhi hai. Par `gcdOf(j, j) = j`, aur `j ≥ 2` ke liye wo 1 nahi hai, isliye `x = j` kabhi gina nahi jaata. **To `j ≥ 2` ke liye, `j` ke partners theek `countCoprime(j)` se gine jaate hain.**

`j = 1` ke liye baat alag hai: `countCoprime(1) = 1`, aur jo ek number wo ginta hai wo khud `x = 1` hai, yaani nakli pair `(1, 1)`. Player 1 ka koi chhota partner nahi. Isliye hum `j = 2` se shuru karte hain.

Isse poora jawab ek jod ke roop me milta hai, equation me likha:

```text
countPairs(n) = countCoprime(2) + countCoprime(3) + ... + countCoprime(n)
```

Chalo ise `n = 5` par chalate hain, `j = 2` se shuru karke:

- `j = 2`: `countCoprime(2) = 1` (partner `1`). Total 1 hai.
- `j = 3`: `countCoprime(3) = 2` (`1` aur `2`). Total 3 hai.
- `j = 4`: `countCoprime(4) = 2` (`1` aur `3`). Total 5 hai.
- `j = 5`: `countCoprime(5) = 4` (`1, 2, 3, 4`). Total **9** hai.

Ye brute force se mel khaata hai. Aur raaste ke totals dekho: `1, 3, 5, 9` theek `n = 2, 3, 4, 5` ke jawab hain. Jod jawab ko ek-ek player karke banata hai, bilkul jaisa hamara observation keh raha tha.

`countCoprime(j)` andar kaise kaam karta hai? Ye wahi function hai jo pehle tha: `result = j` se shuru karo, aur `j` ke har alag prime `p` ke liye `result = result / p * (p - 1)` karo. Primes ek `p * p <= m` loop se aate hain jo har prime ko `m` se divide karke hataata hai, aur bacha hua `m > 1` ek aur prime hai. `j = 4` ke liye: `p = 2` divide karta hai, `result = 4 / 2 · 1 = 2`, `m` banta hai `2, 1`, aur kuch nahi bachta, to `countCoprime(4) = 2`.

Chalo ise `j = 6` par bhi chalate hain, kyunki `6` me do alag primes hain aur unme se ek bach jaata hai:

- `m = 6`, `result = 6`.
- `p = 2`: `4 <= 6` aur `6 % 2 = 0`. 2 use karo: `result = 6 / 2 · 1 = 3`. 2 ko hatao: `m = 3`.
- `p = 3`: `9 <= 3`? Nahi. Loop `m = 3` ke saath khatam.
- `m = 3 > 1` bacha hua prime hai: `result = 3 / 3 · 2 = 2`.

To `countCoprime(6) = 2`, jo hamare examples ke do naye pairs `(1, 6)` aur `(5, 6)` se mel khaata hai. Jo function humne ek akele number ke liye likha tha, wo pehle se jaanta hai ki har player kitne partners laata hai.

Ab ye kitna tez hai? `countCoprime(j)` zyada se zyada lagbhag `√j` steps leta hai, aur `√2000` lagbhag 45 hai. 2000 tak ke saare `j` par ye zyada se zyada `2000 · 45 = 90000` steps hain, aur asal me kam, kyunki zyadatar numbers ke liye `m` jaldi chhota hota hai. Ye brute force se sau guna se bhi kam hai, aur Python teen camps aaraam se sambhaal leta hai.

> **Note:** Humne coprime numbers ke liye naya loop nahi likha. Humne pichhle problem ka function **dobara use** kiya. Jab naya problem mushkil lage, to poochho: "Kya main ise un tukdon me tod sakta hoon jo main pehle hal kar chuka hoon?"

Dono functions ko jodne se pehle, chalo har ek ko akele test karte hain, jaisa lesson kehta hai. `main` me kuch calls daalo jinke jawab haath se pata hain: `countCoprime(1) = 1`, `countCoprime(4) = 2`, `countCoprime(6) = 2` aur `countCoprime(7) = 6`. Phir `countPairs(1) = 0`, `countPairs(4) = 5` aur `countPairs(5) = 9`. Aur bhi achha, 1 se 100 tak har `n` ke liye brute force aur naye code ko saath-saath chalao aur jaancho ki dono hamesha mel khaate hain. Brute force asli seemaon ke liye bahut dheema hai, par chhote inputs ke liye ek perfect **checker** hai, kyunki wo definition ko shabd-dar-shabd follow karta hai.

> **Note:** Dheema par saaf-saaf sahi solution bekaar mehnat nahi hai. Use rakho, aur tez wale ko kai chhote inputs par test karne me use karo. Do solutions ki tulna wo bugs pakadti hai jo kuch chune hue examples chhod dete hain.

Chalo recap karte hain ki kya mila:

1. Har pair ko uske bade number `j` se group karo.
2. `j ≥ 2` ke liye, `j` ke group me theek `countCoprime(j)` pairs hain.
3. `j = 2` se `n` tak inhe jodo. `j = 1` se shuru karna nakli pair `(1, 1)` jod dega.

```python
def count_pairs(n):
    total = 0
    for j in range(2, n + 1):
        part = count_coprime(j)
        total += part
    return total
```

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `countPairs` ka loop `j = 2` se shuru hota hai? Haan, isliye `(1, 1)` kabhi gina nahi jaata aur `n = 1` par 0 aata hai.
- Kya ye `j <= n` tak, `=` ke saath, jaata hai? Haan, isliye player `n` wale pairs gine jaate hain.
- Kya `countCoprime` poora version hai, bache hue prime ke saath? Haan; uske bina har prime `j`, `j − 1` ki jagah `j` jodta.
- Kya `total` 64-bit integer hai? Haan, `long long` / `long`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har player `j`, wo kitne chhote partners laata hai, aur chalta hua total.

[[visual:friendly-pairs-dry-run]]

### Time complexity kya hai?

`countCoprime(j)` `O(√j)` hai, aur `countPairs(n)` ise `j = 2` se `n` tak bulata hai. `n` tak ke `j` ke liye `√j` ka jod lagbhag `(2 / 3) · n · √n` hai, isliye Time complexity har camp ke liye `O(n √n)` hai: `n = 2000` ke liye lagbhag `6 · 10^4` steps. Brute force `O(n² log n)` hai.

### Space complexity kya hai?

`O(1)` extra: kuch variables. Hum output ka text rakhte hain, jo `O(t)` characters hai.

### Dilchasp observations

- **Pair ka ek element fix karo.** Pairs ko bade number se group karne se pairs ka ek sawaal akele numbers ke `n` sawaalon me badal gaya. Ye trick kai ginti wale problems me kaam karti hai.
- Har baar jab ek player judta hai, jawab `countCoprime(n)` se badhta hai. To agar kai `n` ke jawab chahiye, to sab ek hi pass me nikaal sakte ho.
- Saare pairs me se lagbhag 61% friendly hain: `n = 2000` ke liye jawab `1999000` pairs me se `1216587` hai. `n` badhne par ye hissa `6 / π² ≈ 0.608` ke paas pahunchta hai, jo random numbers ke pairs ke baare me ek mashhoor nateeja hai.
- Jab ek prime `n` judta hai, jawab `n − 1` se badhta hai, jitna zyada se zyada ho sakta hai. Jab kai chhote primes wala number judta hai, jaise `210 = 2 · 3 · 5 · 7`, to wo sirf `48` partners laata hai.
- Brute force galat nahi tha, sirf Python me dheema tha. Idea chunna seemaon **aur** bhasha dono par nirbhar hai.

### Aam galtiyan

- Ordered pairs ginna. `1..n` par dono loops `(2, 3)` aur `(3, 2)` dono ginte hain, aur jawab double ho jaata hai.
- `i ≤ j` ginna, ya jod `j = 1` se shuru karna. Nakli pair `(1, 1)` har jawab me 1 jodta hai, isliye `n = 1` par 0 ki jagah 1 print hota hai.
- Bahar wale loop ko `j < n` par rokna. Player `n` wala koi pair gina nahi jaata.
- `countCoprime` me bacha hua prime bhool jaana. Tab har prime `j`, `j − 1` ki jagah `j` jodta hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, `2` aur `3`; primes (`7`, `17`, `31`, `97`, `1997`, `1999`); 2 ki powers (`8`, `16`, `32`, `128`); chhote primes ke guna (`30`, `210`); aur `n = 2000` ke teen camps, sabse bada input, jahan Python ka double loop bahut dheema hai.

### Interview follow-ups

- "Agar kram ka matlab hota to?" `(i, j)` aur `(j, i)` alag-alag gino: jawab `2 · countPairs(n)` hai. Agar `i = j` bhi allowed ho, to `(1, 1)` ke liye 1 jodo.
- "Agar `n` `10^6` hota to?" Tab `n √n = 10^9` bahut dheema hai. Sieve (aage ka chapter) `n` tak ke har `j` ke liye `countCoprime(j)` ek saath, lagbhag `n log log n` steps me nikaal sakta hai.
- "`gcdOf(i, j) = d` wale pairs gino." Dono numbers ko `d` se divide karo: jawab `countPairs(n / d)` hai.

**Reflection naye idea ko purane se jodta hai: pair ka sawaal akele numbers ke sawaalon ka jod ban gaya, aur har akele number ka sawaal `countCoprime` pehle hi hal kar chuka tha.**
