## Samasya

**Hume test rig par ek part ki positions milti hain, har second ek reading. Function `biggestJump(a)` ke andar hume do padosi readings ke beech sabse bada jump lautana hai, upar ho ya neeche.**

```text
Input                       Output
6                           1480
120 -340 -300 500 480 -1000
```

Jumps `460`, `40`, `800`, `20` aur `1480` hain. Aakhri wala, `480` se neeche `-1000` tak, sabse bada hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ek jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai aur phir `n` **readings**, samay ke kram me.
- Jump **padosiyon** ke beech hota hai: box `i - 1` aur box `i`. `n` readings me `n - 1` jumps hote hain.
- Jump ek **size** hai: `|a[i] - a[i - 1]|`. Neeche jaana utna hi ginta hai jitna upar jaana. Ye zaroori hai.
- Hume **sabse bada** jump lautana hai. Print harness karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long biggestJump(const vector<long long>& a) {
    long long best = 0;
    // look at every pair of neighbours and keep the biggest jump
    return best;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai, bahar kya aata hai, aur jawab ko 64-bit type chahiye. Chalo dekhte hain kyun.

### Readings ke baare me sawaal

- Kya sirf ek reading ho sakti hai? **Nahi**. Kam se kam 2 hoti hain, isliye kam se kam ek jump hota hai.
- Kitni readings? **10^5 tak.**
- Kya do padosi barabar ho sakte hain? **Haan**. Wo jump `0` hai.

### Values ke baare me sawaal

- Kya reading negative ho sakti hai? **Haan**. Mark ke neeche.
- Reading kitni badi hai? **-2·10^9 se 2·10^9 tak.** Har ek `int` me aa jaati hai, jiski limit `2147483647` hai.
- Jump kitna bada ho sakta hai? **4·10^9 tak.** `-2000000000` se `2000000000` tak `4000000000` hai. Ye `int` me **nahi** aata.

> **Note:** "Values fit hoti hain, to jawab bhi fit hoga" ek jaal hai. Do `int` values ka difference unme se kisi se bhi do guna bada ho sakta hai. Sirf jo padhte ho uska size mat poochho, jo **compute** karte ho uska bhi poochho.

### Output ke baare me sawaal

- Sabse chhota jawab? **0**, jab saari readings barabar hon.
- Kya jawab hamesha hota hai? **Haan**, kyunki hamesha kam se kam ek jump hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
120 -340 -300 500 480 -1000   ->  1480
```

**Kyun ye example?** Isme upar aur neeche dono jumps hain, negative aur positive readings hain, aur sabse bada jump bilkul aakhir me ek **giraavat** hai.

```text
-2000000000 2000000000 0      ->  4000000000
```

**Kyun ye example?** Ye dono extreme readings leta hai. Jawab kisi bhi `int` se bada hai, isliye ye example hamara data type jaanchta hai.

```text
9 9                           ->  0
```

**Kyun ye example?** Sabse chhota input: do barabar readings aur size `0` ka ek jump.

Hand run ke liye hum pehla example lenge. Isme paanch jumps hain, pattern dekhne ke liye kaafi, aur itna chhota ki dimaag me aa jaaye.

Kuch observations:

- Ye lesson ka **max pattern** hai, par readings par nahi, jumps par. Hum jumps store nahi karte; har jump zaroorat par banate hain.
- Loop `i = 1` se shuru hota hai, kyunki box 0 se pehle koi padosi nahi.
- Jump kabhi negative nahi hota. Isliye yahan `best = 0` se shuru karna safe hai: har asli jump `>= 0` hai. (Khud readings ke max ke liye `0` galat shuruaat hoti, kyunki readings negative ho sakti hain.)

### Brute force

Sabse seedha idea: har jump ek list me likho, phir sabse bada lo.

```python
jumps = []
for i in range(1, n):
    jumps.append(abs(pos[i] - pos[i - 1]))
print(max(jumps))
```

Ye sahi hai. Python me numbers kabhi overflow nahi hote, isliye size bhi sahi aata hai. Par ye sirf ek chunne ke liye `n - 1` jumps memory me rakhta hai.

### Optimal

Hum ek baar chalte hain aur sirf `best` rakhte hain. Har `i` ke liye `1` se `n - 1` tak, `d = a[i] - a[i - 1]` banate hain, negative ho to uska sign palatte hain, aur agar wo `best` ko beat kare to rakh lete hain.

```python
def biggest_jump(a):
    best = 0
    for i in range(1, len(a)):
        d = a[i] - a[i - 1]
        if d < 0:
            d = -d
        if d > best:
            best = d
    return best
```

C++ aur Java me `d` aur `best`, `long long` aur `long` hain, aur array bhi 64-bit hai, isliye `a[i] - a[i - 1]` 64 bits me nikalta hai. Chalo `120 -340 -300 500 480 -1000` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: isse pehle koi padosi nahi. `best = 0`.
- `i = 1`: `d = -340 - 120 = -460`, palatkar `460`. `460 > 0`, isliye `best = 460`.
- `i = 2`: `d = -300 - (-340) = 40`. `40 > 460`? Nahi.
- `i = 3`: `d = 500 - (-300) = 800`. `800 > 460`, isliye `best = 800`.
- `i = 4`: `d = 480 - 500 = -20`, palatkar `20`. Nahi.
- `i = 5`: `d = -1000 - 480 = -1480`, palatkar `1480`. `1480 > 800`, isliye `best = 1480`.

Jawab `1480` hai, expected output jaisa hi.

Ek galat raasta jo dekhna chahiye: agar sign palatna bhool gaye, to har giraavat negative `d` deti hai, aur negative `d` kabhi `best` ko beat nahi karta. Hamare example par sirf rises `40` aur `800` dikhte hain, isliye hum `800` print karte hain. Ek aur fisalna hai `d` ko `int` me rakhna. `-2000000000 2000000000 0` par pehla jump ghoom kar `-294967296` ban jaata hai, uska size `294967296` hota hai, aur code doosre jump se `2000000000` print karta hai. **Seekh: jump ka ek size aur ek disha hoti hai; sawaal size poochhta hai. Aur difference ko value se do guna jagah chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop `i = 1` se shuru hota hai, taaki `a[i - 1]` hamesha ho? Haan.
- Kya negative `d` apne size me badla jaata hai? Haan.
- Kya C++ aur Java me array, `d` aur `best` teeno 64-bit hain? Haan.
- Saari readings barabar hon to kya ye `0` lautata hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har jump, aur kab wo naya best banta hai.

[[visual:biggest-jump-dry-run]]

### Time complexity kya hai?

Ek loop jisme `n - 1` kadam hain, har kadam me ek subtraction aur do comparisons, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: `best` aur `d`. Brute force ne jumps ki list ke liye `O(n)` liya tha.

### Dilchasp observations

- Max pattern **array se bani kisi bhi cheez** par chalta hai, sirf boxes par nahi. Yahan humne do boxes se ek jump banaya.
- `best` ko `0` se shuru karna sirf isliye safe hai kyunki har jump `>= 0` hai. Hamesha poochho ki sabse chhoti mumkin value kya hai.
- Overflow **subtraction** me hota hai, compare karne se bhi pehle. 64-bit `best` ke saath 32-bit `d` bhi galat hai.

### Aam galtiyan

- Size lena bhoolna, jisse sirf rises ginte hain.
- Subtraction `int` me karna. Java me ye chupchaap ghoom jaata hai; C++ me signed overflow undefined behaviour hai.
- Loop `i = 0` se shuru karna, jo `a[-1]` padhta hai.

### Hamare tests kaunse edge cases jaanchte hain

Do readings, saari readings barabar, sirf rises, sirf giraavat, sabse bada jump ek giraavat, theek `2147483647` aur `2147483648` ke jumps, `-2000000000` aur `2000000000` ke beech jhoolti readings, aur `100000` readings ki lambi lists.

### Interview follow-ups

- "Wo index lautao jahan sabse bada jump hota hai." `best` ke saath `bestIndex` rakho, aur dono saath me update karo.
- "Sirf sabse bada rise dhoondho." Sign palatna hata do: tab upar wala galat solution hi sahi ban jaata hai.

**Reflection naye idea ko purane se jodta hai: sabse bada jump bani hui values par max pattern hai, aur har bani hui value ka apna size check chahiye.**
