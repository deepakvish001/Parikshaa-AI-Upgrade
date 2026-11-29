## Samasya

**Hume `n` dinon ke step counts milte hain. Gino ki kitne din saare dinon ke average ke barabar ya usse upar hain, function `countAtOrAbove(a)` ka use karke, bina floating point aur bina overflow ke.**

```text
Input                       Output
5                           3
4000 9000 6000 3000 8000
```

Total `30000` hai, isliye average `6000` hai. `9000`, `6000` aur `8000` wale din uske barabar ya upar hain, isliye jawab `3` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya average poora number hai?" aur "total kitna bada ho sakta hai?" wo do sawaal hain jo is samasya ko tay karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **step counts** milte hain, har din ka ek.
- **Average** hai total ko `n` se bhaag dena.
- Hum un dinon ko ginte hain jo average ke **barabar ya upar** hain. Average ke barabar wala din bhi gina jaata hai.
- Hum **ek number** print karte hain: kitne din, kaunse din nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int countAtOrAbove(const vector<int>& a) {
    // find the total, then count days at or above total / n
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array) aur bahar kya aata hai (`1` aur `n` ke beech ek ginti).

### Step counts ke baare me sawaal

- Kya step count zero ho sakta hai? **Haan**.
- Ek value kitni badi ho sakti hai? **10^9 tak.** Ek value `int` me aa jaati hai.
- Total kitna bada ho sakta hai? **`5·10^4 × 10^9 = 5·10^13` tak.** Ye `int` me **nahi** aata. Hume `long long` (C++) ya `long` (Java) chahiye.

### Average ke baare me sawaal

- Kya average hamesha poora number hota hai? **Nahi.** `7000 7001 7001` ke liye ye `21002 / 3` hai, `7000` se thoda zyada.
- Kya average ke barabar wala din gina jaata hai? **Haan**, "barabar ya upar".

> **Note:** Yahan ek jawab poora plan badal deta hai. Agar average round ho sakta, to `total / n` theek tha. Aisa nahi hai, isliye hume asli average se tulna karni hai.

### Output ke baare me sawaal

- Kya hamesha jawab hota hai? **Haan.** Sabse bada din kabhi average se neeche nahi hota, isliye ginti kam se kam `1` hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4000 9000 6000 3000 8000   ->  3
```

**Kyun ye example?** Average `6000` poora number hai aur ek din theek `6000` hai, to ye "barabar ya upar" ka "barabar" wala hissa jaanchta hai.

```text
7000 7001 7001   ->  2
```

**Kyun ye example?** Average poora nahi hai. `7000` wala din usse thoda neeche hai. Jo code average ko neeche round karta hai, wo galti se is din ko gin lega.

```text
1000000000 1000000000 0   ->  2
```

**Kyun ye example?** Total `2·10^9` hai, `2^31 - 1` se zyada. Jo code total ko `int` me rakhta hai, use galat, yahan tak ki negative, total milta hai.

Haath se chalane ke liye hum pehla example lenge. Isme average ke barabar ek din hai, upar wale din hain aur neeche wale bhi, aur numbers jodna aasan hai.

Kuch observations:

- Hume har value **do baar** chahiye: ek baar total ke liye, phir ek baar average se tulna ke liye. Isliye hum unhe **store** karte hain aur **do loops** chalate hain.
- Pehle loop me tulna nahi kar sakte, kyunki jab tak har din jud na jaaye, average pata nahi.
- Fraction se tulna mushkil hissa hai. Chalo use hatane ka tareeka dhoondhte hain.

### Brute force

Sabse seedha idea: average ko decimal ki tarah nikaalo aur tulna karo.

```python
average = total / n
count = 0
for v in a:
    if v >= average:
        count += 1
```

Ye zyaadatar inputs par chalta hai. Par decimal (`double`) ki precision seemit hai. Jab total `5·10^13` ke paas ho, to `total / n` round ho sakta hai, aur jo din **theek** average par hai wo thoda neeche dikh sakta hai. Asli fraction isse theek karta hai, par zyaadatar bhashaon me koi aasan fraction type nahi.

### Optimal

Chalo division hata dete hain. Test hai `a[i] >= total / n`. Dono taraf `n` se guna kar sakte hain, kyunki `n` positive hai, aur test nahi badalta:

**`a[i] >= total / n` wahi hai jo `a[i] * n >= total`.**

Ab sirf poore numbers hain. Koi rounding nahi ho sakti.

```python
def count_at_or_above(a):
    n = len(a)
    total = 0
    count = 0
    for i in range(n):
        total += a[i]
    for i in range(n):
        if a[i] * n >= total:
            count += 1
    return count
```

Chalo `4000 9000 6000 3000 8000` par haath se chalate hain, index 0 se shuru karke. Yahan `n = 5` hai.

- Loop 1: `total` banta hai `4000`, `13000`, `19000`, `22000`, `30000`.
- `i = 0`: `4000 × 5 = 20000 >= 30000`? Nahi.
- `i = 1`: `9000 × 5 = 45000 >= 30000`? Haan, `count = 1`.
- `i = 2`: `6000 × 5 = 30000 >= 30000`? Haan, barabar bhi ginta hai, `count = 2`.
- `i = 3`: `3000 × 5 = 15000 >= 30000`? Nahi.
- `i = 4`: `8000 × 5 = 40000 >= 30000`? Haan, `count = 3`.

Ab doosra example, `7000 7001 7001`: `total = 21002`, aur `7000 × 3 = 21000 < 21002`, to din 1 nahi gina jaata. Jawab `2` hai. Sahi.

Ek galat raasta jo dekhna chahiye: pehli koshish aksar integer division ke saath `average = total / n` likhti hai aur phir `a[i] >= average`. `7000 7001 7001` par `21002 / 3` `7000` deta hai, to `7000` wala din test paas kar leta hai aur jawab `3` ho jaata hai. **Lekin ye galat jawab hai!** Integer division `.67` phenk deta hai. **Seekh: jab tulna me division ho, to use guna karke hata do.**

> **Note:** C++ aur Java me `int a[i]` aur `int n` ke saath `a[i] * n` `int` me hi banta hai aur tulna se pehle overflow ho sakta hai. C++ me `(long long)a[i] * n` aur Java me `(long) a[i] * n` likho. Python me integers kabhi overflow nahi hote.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `total` 64-bit number hai? Haan, `long long` / `long`.
- Kya guna `a[i] * n` 64 bits me hota hai? Haan, hum pehle `a[i]` ko cast karte hain.
- Kya hum `>` nahi, `>=` use karte hain? Haan, average par wala din gina jaata hai.
- Kya `count` `0` se shuru hota hai, aur kya loop 2 loop 1 khatam hone ke baad hi shuru hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: loop 1 `total` badhata hai, phir loop 2 har din ko `n` se guna karke `total` se milaata hai.

[[visual:above-average-dry-run]]

### Time complexity kya hai?

`n` dinon par do loops, har kadam `O(1)` kaam, to time complexity `O(n)` hai.

### Space complexity kya hai?

Array ke liye `O(n)`. Ise taal nahi sakte: total pata chalne ke baad values phir se chahiye.

### Dilchasp observations

- `a[i] >= total / n` ke dono taraf `n` se guna karne se division hat gaya, aur uske saath rounding ki har dikkat bhi.
- Ye "do baar chahiye isliye store karo" wala pattern hai: ek akela loop us average se tulna nahi kar sakta jo use abhi pata hi nahi.
- Ek hi line me do alag jaal chhupe hain: `total` ka type aur `a[i] * n` ka type. Dono ko 64 bits chahiye.

### Aam galtiyan

- Integer division `total / n` use karna, jo average poora na hone par fail hota hai.
- `total` ko `int` me rakhna, jo `2^31 - 1` ke baad overflow hota hai.
- `total` 64-bit hone par bhi `a[i] * n` ko `int` me likhna.
- `>=` ki jagah `>` lagana, jisse theek average wala din nahi gina jaata.

### Edge cases jo hamare tests jaanchte hain

Ek din, saare din zero, saare din barabar, ek bada din aur kai zero din, `5.75` aur `10.33` jaise average jinke thoda neeche din hain, `2^31 - 1` se kaafi bade totals, aur `10^9` ke paas values wale `5·10^4` dinon ke lambe inputs.

### Interview follow-ups

- "Sirf ginti nahi, din bhi print karo." Wahi doosra loop, par test paas hone par `i + 1` print karo.
- "Iski jagah median se strictly upar wale din gino." Ab values sorted kram me chahiye, jo aage ke chapter me hai.

**Reflection naye idea ko purane se jodta hai: values ko array me rakhne se hum unhe do baar padh sakte hain, aur purani overflow wali aadat (64-bit total) naye loop ke andar bhi laagu hoti hai.**
