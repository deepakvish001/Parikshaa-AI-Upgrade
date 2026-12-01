## Samasya

**Hume robots ki stop positions aur ek target `t` milte hain. Function `nearestToTarget(a, t)` ke andar hume `t` ke sabse paas wali position lautani hai, tie par chhoti wali.**

```text
Input                Output
6 50                 41
38 75 59 62 41 90
```

`50` se gaps `12`, `25`, `9`, `12`, `9` aur `40` hain. `59` aur `41` dono ka gap sabse chhota, `9`, hai, aur `41` chhoti position hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan tie ka niyam aur gap ka size, dono code ki ek-ek line badalte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n`, target `t`, aur `n` **positions** milti hain.
- Kisi position ka **gap** `|a[i] - t|` hai. Chhota gap behtar hai.
- **Barabar gap** par **chhoti value** jeetti hai. Kaun pehle aaya, isse fark nahi padta. Ye zaroori hai.
- Hume array ki ek **value lautani** hai, uska gap nahi aur uska index bhi nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long nearestToTarget(const vector<long long>& a, long long t) {
    long long best = a[0];
    // walk the rest, keep the value with the smallest gap
    return best;
}
```

Loop abhi nahi pata. Par ye pata hai ki ye "ab tak ka best" wala walk hai, max pattern jaisa, bas do candidates ko compare karne ka ek khaas niyam hai.

### List ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Kam se kam 1 robot hota hai, isliye `a[0]` se shuru karna theek hai.
- Kitni lambi? **10^5 positions tak.**
- Kya positions dohra sakti hain? **Haan**. Ek hi jeetne wali jagah par do robots same jawab dete hain, isliye repeats se nuksaan nahi.

### Values aur target ke baare me sawaal

- Kya ye negative ho sakte hain? **Haan**, dono.
- Kitne bade? **-2·10^9 se 2·10^9 tak.** Har ek `int` me aa jaata hai.
- Gap kitna bada ho sakta hai? **4·10^9 tak.** Ye `int` me **nahi** aata.
- Kya target kisi position ke barabar ho sakta hai? **Haan**. Tab gap `0` hai aur wahi position jeetti hai.

> **Note:** Jab bhi do values ghataao, poochho ki result kitna bada ho sakta hai. Do `int` values ka difference `int` tod sakta hai, aur bug sirf door-door wali values par dikhta hai.

### Output ke baare me sawaal

- Kya jawab hamesha hota hai? **Haan**, kam se kam ek robot.
- Kya tie me do **alag** values ho sakti hain? **Haan**: `t - d` aur `t + d`. Niyam `t - d` chunta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
t = 50:  38 75 59 62 41 90   ->  41
```

**Kyun ye example?** Isme ek tie hai (`59` aur `41`, dono `9` door), aur tie ki **badi** value pehle aati hai. Jo code pehli dekhi value rakhta hai, wo `59` print karega.

```text
t = -2000000000:  2000000000 -1 0   ->  -1
```

**Kyun ye example?** Pehla gap `4000000000` hai. Agar gaps `int` me rakhe, to ye number ghoom kar chhota ban jaata hai, aur sabse door wala robot jeeta hua lagta hai.

```text
t = 7:  7                    ->  7
```

**Kyun ye example?** Ek robot, bilkul mark par khada. Loop nahi chalta, aur shuruaati value hi jawab hai.

Hand run ke liye hum pehla example lenge. Chhe values aur ek tie: har niyam ke liye kaafi, dimaag ke liye chhota.

Kuch observations:

- Ye lesson ka max pattern hai, par "behtar" ka matlab hai **chhota gap, phir chhoti value**.
- Har kadam par abhi ke best ka gap pata hona chahiye, isliye hum **do variables** rakhte hain: `best` aur `bestGap`.
- Dono niyam ek test me aa jaate hain: `gap < bestGap` **ya** (`gap == bestGap` **aur** `a[i] < best`).

### Brute force

Sabse seedha idea: pehle har gap nikaalo, sabse chhota gap dhoondho, phir us gap wali sabse chhoti value lo.

```python
gaps = [abs(x - t) for x in stops]
smallest_gap = min(gaps)
print(min(stops[i] for i in range(n) if gaps[i] == smallest_gap))
```

Ye sahi hai. Ye data par teen baar chalta hai aur har gap store karta hai. Apna jawab jaanchne ka achha tareeka hai, par hum ise ek walk me kar sakte hain.

### Optimal

Hum `best = a[0]` aur `bestGap = |a[0] - t|` se shuru karte hain. Har `i` ke liye `1` se, `gap = |a[i] - t|` nikaalte hain, aur jab nayi value hamare niyam se behtar ho to best badal dete hain.

```python
def nearest_to_target(a, t):
    best = a[0]
    best_gap = a[0] - t
    if best_gap < 0:
        best_gap = -best_gap
    for i in range(1, len(a)):
        gap = a[i] - t
        if gap < 0:
            gap = -gap
        if gap < best_gap or (gap == best_gap and a[i] < best):
            best = a[i]
            best_gap = gap
    return best
```

C++ aur Java me `t`, array, `gap` aur `bestGap` 64-bit hain. Chalo `t = 50` ke saath `38 75 59 62 41 90` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: `best = 38`, `bestGap = 12`.
- `i = 1`: `75`, gap `25`. `25 < 12`? Nahi. Same gap? Nahi.
- `i = 2`: `59`, gap `9`. `9 < 12`. Haan: `best = 59`, `bestGap = 9`.
- `i = 3`: `62`, gap `12`. Na chhota, na barabar.
- `i = 4`: `41`, gap `9`. Chhota nahi, par barabar hai, aur `41 < 59`. Haan: `best = 41`, `bestGap = 9`.
- `i = 5`: `90`, gap `40`. Nahi.

Jawab `41` hai, expected output jaisa hi.

Ek galat raasta jo dekhna chahiye: seedha max pattern sirf `gap < bestGap` jaanchta hai. Hamare example par ye `59` par ruk jaata hai, kyunki `41` sirf tie karta hai. Ye tie ki **pehli** value rakhta hai, jabki niyam **chhoti** value maangta hai. Ek aur fisalna hai `int` gap: doosre example par `2000000000 - (-2000000000)` ghoom kar `-294967296` ban jaata hai, uska size `294967296` asli gaps se chhota lagta hai, aur code `2000000000` print karta hai, sabse door wala robot. **Seekh: jab "behtar" ke do hisse hon, to dono hisse test me likho. Aur har difference ko value se do guna jagah do.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `best` aur `bestGap` box 0 se, aur loop `i = 1` se shuru hote hain? Haan.
- Kya negative gap apne size me badla jaata hai? Haan, box 0 ke liye bhi.
- Kya test me dono hisse hain, chhota gap aur tie ka niyam? Haan.
- Kya `best` aur `bestGap` **saath me** badalte hain? Haan, hamesha ek hi `if` me.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har gap, aur kab koi value best ban jaati hai.

[[visual:nearest-to-target-dry-run]]

### Time complexity kya hai?

Ek walk, har box par ek subtraction aur zyada se zyada teen comparisons, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: `best`, `bestGap` aur `gap`. Brute force ne saare `n` gaps store kiye the.

### Dilchasp observations

- "Sabse paas" gaps par min pattern hai. Jo value lautate hain, wo wahi cheez nahi jise compare karte hain.
- Do hisson wala niyam (pehle gap, phir value) `||` aur `&&` ke saath ek `if` me aa jaata hai.
- Agar `best` aur `bestGap` kabhi ek doosre se alag ho gaye, to aage ka har comparison galat hai. Dono ko same lines par badlo.

### Aam galtiyan

- Tie me chhoti value ki jagah pehli value rakhna.
- Gap `int` me nikaalna.
- Box 0 ke liye size lena bhoolna, jisse `bestGap` negative shuru hota hai aur use kabhi koi beat nahi karta.

### Hamare tests kaunse edge cases jaanchte hain

Ek robot, bilkul mark par ruka robot, aise ties jahan badi value pehle hai, jeetne wali value ki kai copies, har position se aage ka target, har position se pehle ka target, `4000000000` ke gaps, aur `70000` robots ki lambi lists.

### Interview follow-ups

- "Jeetne wale ka index lautao." `best` ke saath `bestIndex` rakho; tay karo ki indexes ke liye tie ka matlab kya hai.
- "Do sabse paas wali values lautao." Ek best aur ek second best rakho, jaise lesson sabse bade do ke liye karta hai.

**Reflection naye idea ko purane se jodta hai: nearest-to-target gaps par min pattern hai, aur uska tie niyam usi `if` me bas ek aur condition hai.**
