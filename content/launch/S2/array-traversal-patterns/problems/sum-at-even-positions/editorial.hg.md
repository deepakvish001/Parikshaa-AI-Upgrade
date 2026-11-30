## Samasya

**Hume din ke orders ke results milte hain, order 1 sabse pehle. Function `sumAtEvenPositions(a)` ke andar hume positions 2, 4, 6, ... ki values ka sum lautana hai, 1 se ginkar.**

```text
Input                                    Output
10                                       1250
500 -200 300 800 -100 400 900 -350 250 600
```

Anu ke orders 2nd, 4th, 6th, 8th aur 10th hain: `-200 + 800 + 400 + (-350) + 600 = 1250`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya position 1 pehli value hai?" bewakoofi bhara lagta hai, par yahi tay karta hai ki kaunse boxes jodne hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai aur phir `n` **results**, order 1 pehle.
- **Positions 1 se ginti hain**, jaise log ginte hain. Boxes 0 se ginte hain, jaise arrays ginte hain. Ye zaroori hai.
- Hum **even positions** ki values jodte hain: 2, 4, 6, .... Baaki chhod dete hain.
- Hume **sum lautana** hai. Print harness karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long sumAtEvenPositions(const vector<long long>& a) {
    long long total = 0;
    // add the values at positions 2, 4, 6, ...
    return total;
}
```

Loop abhi nahi pata. Par ye pata hai ki jawab ek sum hai, aur use 64 bits chahiye.

### List ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Kam se kam 1 order hota hai.
- Kitni lambi? **10^5 orders tak.**
- 1 order me kya koi even position hai? **Nahi**. Jawab `0` hai.

### Values ke baare me sawaal

- Kya value negative ho sakti hai? **Haan**. Refund.
- Kitni badi? **-10^9 se 10^9 tak.** Har value `int` me aa jaati hai.
- Sum kitna bada ho sakta hai? **5·10^13 tak.** `50000` even positions ho sakti hain, har ek par `10^9`. Ye `int` me **nahi** aata, jiski limit `2147483647` hai.

> **Note:** Sum lesson ka classic 64-bit jaal hai. Poochho "kitni values jod raha hoon, aur har ek kitni badi hai?" Dono ko guna karo, aur `2147483647` se compare karo.

### Output ke baare me sawaal

- Kya jawab negative ho sakta hai? **Haan**, agar Anu ke refunds kamaai se zyada hon.
- Kya ye `0` ho sakta hai? **Haan**: sirf ek order, ya results jo ek doosre ko kaat dein.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
500 -200 300 800 -100 400 900 -350 250 600   ->  1250
```

**Kyun ye example?** Isme das orders hain, yaani paanch even positions, kamaai aur refunds mile-jule. Odd positions ka sum kuch aur (`1850`) aata hai, isliye gadbad turant dikhti hai.

```text
1000000000 1000000000 1000000000 1000000000 1000000000 1000000000   ->  3000000000
```

**Kyun ye example?** `10^9` ki teen even positions hi `int` ki limit paar kar deti hain. Ye example hamara data type jaanchta hai.

```text
77                                           ->  0
```

**Kyun ye example?** Ek order, aur wo Ravi ka hai. Loop ko kuch nahi jodna chahiye.

Hand run ke liye hum pehla example lenge. Paanch jod pattern dekhne ke liye kaafi hain.

Kuch observations:

- Position `p` box `p - 1` me rehti hai. To positions `2, 4, 6, ...` boxes **`1, 3, 5, ...`** hain: **odd** boxes.
- Isliye loop **box 1** se shuru hota hai aur `2` se koodta hai: `i = 1, 3, 5, ...` jab tak `i < n`.
- Ye lesson ka sum pattern hai, har doosre box par.

### Brute force

Sabse seedha idea: positions insaanon ki tarah gino, `1` se `n` tak, aur jab position even ho to order jodo.

```python
total = 0
for pos in range(1, n + 1):
    if pos % 2 == 0:
        total += orders[pos - 1]
```

Ye sahi hai. Ye har order dekhta hai aur aadhe phenk deta hai. Ye ginne ke do tareeke bhi mila deta hai, jisme ek `- 1` par fisalne ka mauka hai.

### Optimal

Hum loop ko seedha zaroori boxes par koodne dete hain: `i = 1` se shuru, phir `i += 2`.

```python
def sum_at_even_positions(a):
    total = 0
    for i in range(1, len(a), 2):
        total += a[i]
    return total
```

C++ aur Java me ye `for (int i = 1; i < n; i += 2)` hai, `long long` ya `long` total ke saath. Chalo apne das orders par haath se chalate hain, index 0 se shuru karke:

- `i = 0` position 1 hai, Ravi ka order. Loop ise dekhta bhi nahi. `total = 0`.
- `i = 1` (position 2): `total = 0 + (-200) = -200`.
- `i = 3` (position 4): `total = -200 + 800 = 600`.
- `i = 5` (position 6): `total = 600 + 400 = 1000`.
- `i = 7` (position 8): `total = 1000 + (-350) = 650`.
- `i = 9` (position 10): `total = 650 + 600 = 1250`. Ab `i = 11`, jo `< 10` nahi, isliye loop ruk jaata hai.

Jawab `1250` hai, expected output jaisa hi.

Ek galat raasta jo dekhna chahiye: "even positions" sunkar `i % 2 == 0` lagta hai, isliye kai log `i = 0` se shuru karte hain. Wo boxes `0, 2, 4, 6, 8` jodta hai, jo positions 1, 3, 5, 7, 9 hain: `500 + 300 + (-100) + 900 + 250 = 1850`. Ye Ravi ka total hai, Anu ka nahi. Ek aur fisalna hai `int` total: doosre example par ye `2147483647` ke baad ghoom jaata hai aur `-1294967296` print karta hai. **Seekh: loop likhne se pehle statement ke shabdon ko box numbers me badlo. Aur sum ka size "kitni baar guna kitna bada" se naapo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop `i = 1` (position 2) se shuru hota hai? Haan.
- Kya ye `2` se koodta hai aur `i < n` par rukta hai? Haan.
- Kya C++ aur Java me total 64-bit hai? Haan.
- Ek order par kya ye `0` lautata hai? Haan: `1 < 1` galat hai, isliye loop kabhi nahi chalta.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: kaunsa box judta hai aur total kaise badalta hai.

[[visual:sum-at-even-positions-dry-run]]

### Time complexity kya hai?

Loop lagbhag `n / 2` baar chalta hai, har baar ek jod, isliye Time complexity `O(n)` hai. Input padhna bhi `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: ek total.

### Dilchasp observations

- Log 1 se ginte hain aur arrays 0 se. "Even position" ka matlab "odd box" hai. Ek chhoti table likhne se (position 1 → box 0, position 2 → box 1) baat saaf ho jaati hai.
- Loop har box ko `%` se jaanchne ki jagah `i += 2` se **chhod** sakta hai.
- Sum pattern ko 64 bits tabhi chahiye jab "ginti × size" `2147483647` paar kar sake.

### Aam galtiyan

- Box 0 se shuru karna, jo odd positions jodta hai.
- `int` total, jo bade sums par ghoom jaata hai.
- `i <= n` par rukna, jo `n` odd hone par end ke ek box aage padhta hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek order, do orders, har value barabar, sirf refunds, badi values sirf even positions par, badi values sirf odd positions par, `int` limit se zara upar ke sums, aur `75000` orders ki lambi lists.

### Interview follow-ups

- "Ravi ka total aur Anu ka total saath me lautao." Ek walk, `i` `0` se, aur `i % 2` ke hisaab se `a[i]` ko do me se ek total me jodo.
- "Kisne zyada kamaaya?" Dono totals compare karo; dono 64-bit hone chahiye.

**Reflection naye idea ko purane se jodta hai: ye phir se sum pattern hai, aur naya kadam sirf insaani positions ko box numbers me badalna hai.**
