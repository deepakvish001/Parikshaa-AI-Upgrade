## Samasya

**Hume `n` dinon ki train deri milti hai. Har din ke liye hume us din ki deri me se din 1 ki deri ghata kar lautani hai, ek naye array me jo function `gapFromFirst(a)` banata hai.**

```text
Input                    Output
7                        0 3 -3 18 0 -15 8
12 15 9 30 12 -3 20
```

Din 1 par train `12` minute late thi, isliye har din me se `12` ghatta hai: `15 - 12 = 3`, `9 - 12 = -3`, aur aise hi aage.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **dinon ki ginti**, aur phir `n` **deriyan**, din 1 se din `n` tak.
- Har din ki tulna **ek hi din se: din 1** se hoti hai. Kal se nahi. Ye zaroori hai.
- Box numbers me din `i` ka jawab `a[i] - a[0]` hai, kyunki din 1 box `0` me baitha hai.
- Hume size `n` ka **naya array lautana hai**. Print harness karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> gapFromFirst(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    // fill b: box i gets the gap of day i + 1 from day 1
    return b;
}
```

Loop abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array `a`), bahar kya aata hai (size `n` ka naya array `b`), aur har box kis value se naapa jaata hai.

### Dinon ke baare me sawaal

- Kya zero din ho sakte hain? **Nahi**. Kam se kam 1 din hota hai.
- Zyada se zyada kitne din? **10^5 tak.**
- Kya do dinon ki deri barabar ho sakti hai? **Haan**. Tab unke jawab bhi barabar hote hain.

### Deriyon ke baare me sawaal

- Kya deri negative ho sakti hai? **Haan**. Train jaldi aa sakti hai.
- Kya zero ho sakti hai? **Haan**. Wo time par aane wala din hai.
- Kitni badi? **-10^4 se 10^4 tak.** Sabse bada farak `10000 - (-10000) = 20000` hai, isliye 32-bit `int` kaafi hai.

> **Note:** "Kya value negative ho sakti hai?" yahan sabse kaam ka sawaal hai. Negative deri ke saath `a[i] - a[0]` ek negative number ghata sakta hai, aur `-5` ghatana `5` jodne jaisa hai.

### Output ke baare me sawaal

- Ek line, `n` numbers, single spaces. Pehla number **hamesha `0`** hota hai, kyunki din 1 me se din 1 ghatao to kuch nahi bachta.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 15 9 30 12 -3 20   ->  0 3 -3 18 0 -15 8
```

**Kyun ye example?** Isme late din hain, din 1 se behtar ek din hai, din 1 ke barabar ek din hai aur ek jaldi aane wala din hai. Har tarah ka jawab ek baar dikhta hai.

```text
7                     ->  0
```

**Kyun ye example?** Sirf ek din. Jawab ek akela `0` hai. Jo loop yahan box `1` ko chhuta hai, wo aisa box padhta hai jo hai hi nahi.

```text
-5 -5 10000 -10000    ->  0 0 10005 -9995
```

**Kyun ye example?** Din 1 par train jaldi thi, isliye `a[0]` negative hai. Ye jaanchta hai ki hum "negative number ghatana" aur sabse badi values sahi sambhalte hain.

Haath se chalane ke liye hum pehla example lenge. Isme saat din hain, pattern dekhne ke liye kaafi, aur dimaag me rakhne ke liye chhota.

Kuch observations:

- Har jawab me **doosra number ek hi hai**, `a[0]`. Sirf pehla number badalta hai.
- Box `0` ka jawab hamesha `0` hai.
- Har jawab ko `a` ke sirf do boxes chahiye, isliye har din ka ek kadam kaafi hai.

### Brute force

Ek seedha idea: din 1 se farak, beech ke saare din-se-din badlaavon ka jod hai. Din `i` ke liye din 1 tak peeche chalo aur har kadam par `a[k] - a[k - 1]` jodte jao.

```python
for day in range(n):
    total = 0
    k = day
    while k > 0:
        total += a[k] - a[k - 1]
        k -= 1
    gaps.append(str(total))
```

Ye sahi hai, kyunki beech ke din aapas me kat jaate hain. Par din `n` ko `n - 1` kadam chalne padte hain, isliye kaam `n^2` jaisa badhta hai. `10^5` dinon ke liye ye lagbhag `5·10^9` kadam hain. Hume us safar ke sirf do sire chahiye: `a[i]` aur `a[0]`.

### Optimal

Badlaav kat jaate hain, to jod seedha `a[i] - a[0]` hai. Hum lesson wala **normal loop** lete hain: `i` `0` se `n - 1` tak jaata hai, aur har kadam ek **naye array** `b` ka ek box bharta hai.

```python
def gap_from_first(a):
    n = len(a)
    b = [0] * n
    for i in range(n):
        b[i] = a[i] - a[0]
    return b
```

C++ aur Java me loop `for (int i = 0; i < n; i++)` hai. Chalo `12 15 9 30 12 -3 20` par haath se chalate hain, index `0` se shuru karke. Yahan poore samay `a[0] = 12` hai:

- `i = 0`: `b[0] = 12 - 12 = 0`.
- `i = 1`: `b[1] = 15 - 12 = 3`.
- `i = 2`: `b[2] = 9 - 12 = -3`.
- `i = 3`: `b[3] = 30 - 12 = 18`.
- `i = 4`: `b[4] = 12 - 12 = 0`.
- `i = 5`: `b[5] = -3 - 12 = -15`.
- `i = 6`: `b[6] = 20 - 12 = 8`. Ab `i` `7` ban jaata hai, `i < n` false hai, aur loop ruk jaata hai.

Jawab `0 3 -3 18 0 -15 8` hai, bilkul expected output.

Ek galat raasta jo dekhna chahiye: "Naya array kyun banana? Memory bachao aur `a[i] = a[i] - a[0]` likho." Ise hamare example par chalao. `i = 0` par `a[0]` ban jaata hai `12 - 12 = 0`. Uske baad har kadam `0` ghatata hai, to output `0 15 9 30 12 -3 20` aata hai: deriyan, bina badle. **Seekh: agar koi value baad me phir chahiye, to use overwrite mat karo. Use ek variable me rakho, ya jawab naye array me likho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har kadam `a[0]` ghatata hai, `a[i - 1]` nahi? Haan.
- Kya ye `a[i] - a[0]` hai, `a[0] - a[i]` nahi? Haan: zyada late din ka farak positive aana chahiye.
- Kya hum `b` me likhte hain, taaki `a[0]` `12` hi rahe? Haan.
- Kya loop `i < n` tak chalta hai, taaki aakhri din bhi bhare? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `a` ka kaunsa box padha gaya aur `b` ka kaunsa box bhara gaya.

[[visual:gap-from-first-dry-run]]

### Time complexity kya hai?

Loop har din ke liye ek baar chalta hai aur har kadam ek ghataav hai, to time complexity `O(n)` hai. Padhna aur print karna bhi `O(n)` hai.

### Space complexity kya hai?

Naye array `b` ke liye `O(n)` extra. Ek bachaayi hui copy `first = a[0]` ke saath hum `a` me bhi safely likh sakte the.

### Dilchasp observations

- Ek **fixed reference** box, jo baar-baar padha jaata hai, tab tak kabhi overwrite nahi hona chahiye jab tak uski zaroorat hai.
- Brute force ne din-se-din badlaav jode, aur beech ke saare din kat gaye. Ye katna dekhne se `O(n^2)` `O(n)` ban gaya.
- Negative number ghatana jodna hai. Din 1 `-5` par ho to har farak deri se 5 zyada hota hai.

### Aam galtiyan

- Pichhle din ko ghatana, `a[i] - a[i - 1]`. Ye "kal se kitna kharab" ka jawab hai, jo alag sawaal hai.
- `a[0] - a[i]` likhna, jo har sign ulat deta hai.
- Jawab `a` me hi likhna, jisse pehle kadam ke baad `a[0]` `0` ban jaata hai.

### Edge cases jo hamare tests jaanchte hain

Ek akela din, har din barabar, din 1 bilkul time par, har din jaldi, din 1 sabse kharab din, roz 1 se badhti deri, sabse bada farak `20000`, sabse chhota farak `-20000`, aur `100000` dinon ke lambe inputs.

### Interview follow-ups

- "Kya bina extra array ke kar sakte ho?" Loop se pehle `first = a[0]` bachao, phir `a[i] = a[i] - first` likho.
- "Ab har din ko ab tak ke sabse achhe din se milao." Tab reference box chalta hai, aur use loop ke andar update karte ho.

**Reflection naye idea ko purane se jodta hai: array me values rakhne se hum ek box ko kai baar padh sakte hain, isliye us box ko surakshit rakhna padta hai.**
