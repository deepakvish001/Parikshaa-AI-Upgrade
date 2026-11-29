## Samasya

**Har `n` ke liye `2 + 4 + ... ` `n` tak print karo: 2 se `n` tak har even number ka jod. Ise ek recursive function `evenSum(n)` se likho.**

```text
Input    Output
3        12
7        6
4        0
1
```

`7` ke liye even numbers 2, 4 aur 6 hain, to jawab `12` hai. `4` ke liye `2 + 4 = 6`. `1` ke liye koi even number nahi, to `0`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Recursion wali samasya me jawab tumhe base case aur har kadam ka size batate hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **lanes** milti hain; har ek bas ek number `n` hai.
- Hum 2 se `n` tak **sirf even numbers** jodte hain. Odd `n` **nahi** judta.
- Har lane ke liye **ek jawab** print karte hain, input ke kram me.
- Function `evenSum` **recursive** hona chahiye: wo `n` ka jawab ek chhote `n` ki madad se deta hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long evenSum(int n) {
    // base case: no even number left
    // odd n: same answer as a smaller n
    // even n: n plus the answer for a smaller n
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek number leta hai aur ek number lautata hai, aur khud ko bulata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**, aur tab jawab `0` hai.
- Kya `n` odd ho sakta hai? **Haan**, lagbhag aadhi baar.
- `n` kitna bada ho sakta hai? **5000.** 5000 ka jawab `6252500` hai, jo `int` me aa jaata hai, par `long long` / `long` surakshit aadat hai.
- Kitni lanes? **1000 tak.**

### Output ke baare me sawaal

- Har line me ek number.
- Kya jawab 0 ho sakta hai? **Haan**, `n = 1` ke liye.

> **Note:** "Kya `n` khud judta hai?" yahan sabse zaroori sawaal hai. Wo sirf tab judta hai jab even ho. Dimaag me ek galat shabd, aur har odd `n` ka jawab galat.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 4   ->  2 + 4 = 6
```

**Kyun ye example?** Ye ek chhota even `n` hai. Ye main niyam dikhata hai: even `n` judta hai, phir hum uske neeche ke even numbers dekhte hain.

```text
n = 7   ->  2 + 4 + 6 = 12
```

**Kyun ye example?** Ye odd hai. 7 nahi judta, aur jawab wahi hai jo 6 ka. Zyaadatar galat jawab yahin se aate hain.

```text
n = 1   ->  0
```

**Kyun ye example?** Koi even number hai hi nahi. Ye batata hai ki base case ko kya lautana chahiye.

Haath se chalane ke liye hum `n = 7` lenge: ye function ke teeno hisse use karta hai.

Kuch observations:

- `evenSum(7) = evenSum(6)`: odd number kuch nahi badalta.
- `evenSum(6) = 6 + evenSum(4)`: even number judta hai, aur uske neeche ka agla even number `n − 2` hai.
- Har call chhoti hoti hai, to calls 2 se chhote number tak pahunchengi hi.

### Brute force

Sabse seedha idea: loop se 1 se `n` tak har number par chalo, aur even wale jodo.

```python
total = 0
for x in range(1, n + 1):
    if x % 2 == 0:
        total += x
```

Ye sahi hai aur yahan kaafi tez bhi. Par ye chapter recursion ka hai, to chalo wahi jod ek aise function se likhte hain jo khud ko bulata hai.

### Optimal

Chalo **leap of faith** lete hain: maan lo `evenSum` har us number ke liye pehle se kaam karta hai jo `n` se chhota hai. To `n` ka jawab kaise dein?

- Agar `n < 2`: jodne ko kuch nahi. **Base case: 0 lautao.** Ye 0 aur 1 dono ko dhakta hai.
- Agar `n` odd hai: `n` nahi judta, to **`evenSum(n − 1)` lautao**. `n − 1` even hai.
- Agar `n` even hai: **`n + evenSum(n − 2)` lautao**. Chhoti call par bharosa karo ki wo `2 + 4 + ... + (n − 2)` jod degi.

```python
def even_sum(n):
    if n < 2:
        return 0
    if n % 2 == 1:
        return even_sum(n - 1)
    return n + even_sum(n - 2)
```

Chalo `n = 7` par haath se chalate hain aur call stack banate hain. Har frame apne upar wale ka intezaar karta hai:

```text
even_sum(7)  odd, waits for even_sum(6)
  even_sum(6)  waits for even_sum(4)
    even_sum(4)  waits for even_sum(2)
      even_sum(2)  waits for even_sum(0)
        even_sum(0)  base case, returns 0
      even_sum(2)  returns 2 + 0 = 2
    even_sum(4)  returns 4 + 2 = 6
  even_sum(6)  returns 6 + 6 = 12
even_sum(7)  returns 12
```

Jod **wapas upar aate waqt** hote hain: har frame wapas aaye jawab me apna `n` jodta hai.

> **Note:** `n < 2` kyun? Ye har sabse chhote input ko ek saath dhakta hai: 0 (jo 2 se aata hai) aur 1 (ek asli input). `n == 2` jaisa base case inhe chhod deta hai: `even_sum(1)` `even_sum(0)` par jaata hai, phir `even_sum(-2)` par, aur kabhi nahi rukta.

Ek galat raasta jo dekhna chahiye: ek jaldi wala version hai "`n` jodo, phir `n − 1` bulao".

```python
def even_sum(n):
    if n == 0:
        return 0
    return n + even_sum(n - 1)
```

`n = 4` ke liye ye `4 + 3 + 2 + 1 = 10` deta hai, 6 nahi: ye odd numbers bhi jod deta hai. Ek aur jaldi wala version odd hone par bhi `n` jod deta hai, to `7` se `7 + 6 + 4 + 2 = 19` aata hai. **Seekh: tay karo ki ek call kya jodti hai, aur use ek odd aur ek even example par jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case 0 aur 1 **dono** ko dhakta hai? Haan, `n < 2`.
- Kya odd raasta `n` ko **chhodta** hai? Haan, wo bina kuch jode `evenSum(n − 1)` lautata hai.
- Kya even raasta **2** se kadam leta hai? Haan, `n − 2`.
- Kya gehraai surakshit hai? `n = 5000` ke liye zyada se zyada lagbhag 2501 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: base case, odd ko chhodna, aur wapas aate waqt har jod.

[[visual:even-sum-dry-run]]

### Time complexity kya hai?

`n` tak har even number ke liye ek call, aur zyada se zyada ek odd call: lagbhag `n / 2` calls, har ek `O(1)` kaam. To Time complexity har lane ke liye `O(n)` aur kul `O(t · n)` hai, zyada se zyada lagbhag 2.5 million calls.

### Space complexity kya hai?

Sabse gehri jagah par stack me lagbhag `n / 2` frames hote hain, to `O(n)`. Loop `O(1)` leta.

### Dilchasp observations

- Odd case kuch nahi jodta; wo bas ek even number par **le jaata** hai. Uske baad har kadam `n − 2` hai.
- Ek formula bhi hai: agar `m = n / 2` (neeche round kiya), to jawab `m · (m + 1)` hai. `n = 7` ke liye `m = 3` aur `3 · 4 = 12`. Apne recursion ko jaanchne ka achha tareeka.
- 2 se kadam lene par gehraai 1 se kadam ke mukable aadhi ho jaati hai.

### Aam galtiyan

- Odd hone par bhi `n` jodna.
- `n − 1` se kadam lena aur har number jodna, jo odd wale bhi jod deta hai.
- Sirf `n == 2` base case: `evenSum(1)` 0 par jaata hai, phir `−2, −4, ...`, aur kabhi nahi rukta.

### Edge cases jo hamare tests jaanchte hain

`n = 1` (jawab 0), `n = 2` aur `n = 3` (jawab 2), sirf-odd aur sirf-even lists, sabse bada `n = 5000` aur `n = 4999`, aur ek saath 1000 lanes.

### Interview follow-ups

- "Iske badle odd numbers jodo." Badal do ki kaunsa case `n` jodta hai.
- "`n` tak 3 ke multiples jodo." Neeche wale multiple par jao: `n − n % 3`, phir `n − 3`.

**Reflection naye idea ko purane se jodta hai: loop ke andar ka `if x % 2 == 0` recursion ke andar ek case ban gaya, aur loop ka kadam chhoti call ban gaya.**
