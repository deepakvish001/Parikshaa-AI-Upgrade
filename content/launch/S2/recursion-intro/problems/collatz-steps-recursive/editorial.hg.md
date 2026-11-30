## Samasya

**Har `n` ke liye niyam "even: `n / 2`, odd: `3n + 1`" ke steps gino jab tak `n` 1 na ho jaaye. Ise ek recursive function `stepsToOne(n)` se likho.**

```text
Input    Output
3        2
4        0
1        5
5
```

`4 → 2 → 1` me 2 steps. `1` pehle se wahin hai: 0 steps. `5 → 16 → 8 → 4 → 2 → 1` me 5 steps.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sabse zaroori hain: "hum kya gin rahe hain?" aur "numbers kitne bade hote hain?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` numbers milte hain; har ek apna raasta shuru karta hai.
- Ek **step** niyam se number badalta hai.
- Hum **steps** ginte hain, arrows `→`, raaste ke numbers nahi.
- `n = 1` ka jawab **0** hai.
- `stepsToOne` **recursive** hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int stepsToOne(long long n) {
    // base case: n == 1, no steps left
    // recursive case: one step, then the steps from the next number
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek number leta hai, ek ginti lautata hai, aur raaste ke agle number par khud ko bulata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**, aur jawab 0 hai.
- `n` kitna bada hai? **10^6 tak.**
- Kitne numbers? **5000 tak.**

### Raaste ke baare me sawaal

- Kya raasta hamesha 1 tak pahunchta hai? Yahan har `n` ke liye **Haan**. (Saare numbers ke liye kisi ko nahi pata; ye ek mashhoor khula sawaal hai.)
- Raasta kitna lamba ho sakta hai? `n ≤ 10^6` ke liye **zyada se zyada 524 steps** (`n = 837799`). To recursion zyada se zyada 525 frames gehri hai.
- Numbers kitne bade hote hain? **Lagbhag `5.7 · 10^10` tak** (`n = 704511` ka raasta). Ye `int` ki seema `2147483647` se bahut upar hai.

> **Note:** "Input zyada se zyada 10^6 hai, to `int` theek hai" yahi is samasya ka jaal hai. Input aa jaata hai; **raaste ke** numbers nahi aate. Hamesha us sabse badi value ke baare me poochho jo tumhara code nikaalta hai, sirf us sabse badi value ke baare me nahi jo wo padhta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1   ->  0
```

**Kyun ye example?** Ye khud base case hai. Ye batata hai ki `stepsToOne(1)` 0 lautata hai.

```text
4   ->  4 → 2 → 1   ->  2
```

**Kyun ye example?** Sirf even numbers: raasta bas aadha hota jaata hai. Ye "ek step aur baaki" dikhata hai: 1 + `stepsToOne(2)` = 1 + 1 + `stepsToOne(1)` = 2.

```text
5   ->  5 → 16 → 8 → 4 → 2 → 1   ->  5
```

**Kyun ye example?** Isme ek odd step hai jo neeche aane se pehle **upar** jaata hai. Input ki value hamesha chhoti nahi hoti.

Haath se chalane ke liye hum pehla sample lenge: isme sirf aadha hone wala raasta, base case, aur ek odd step hai.

Kuch observations:

- Niyam theek ek agla number deta hai. To "`n` se steps" = 1 + "agle number se steps".
- Agla number **bada** ho sakta hai (`5 → 16`). Jo chhota hota hai wo hai **bache hue steps ki ginti**, isiliye recursion khatam hota hai.
- Yahan har raasta 1 par khatam hota hai, aur 1 hamara base case hai.

### Brute force

Sabse seedha idea ek `while` loop hai jo niyam lagata hai aur ginta hai:

```python
count = 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    count += 1
```

Ye sahi hai. Iski condition `n != 1` theek wahi base case hai jo hume chahiye.

### Optimal

Chalo **leap of faith** lete hain. Maan lo `stepsToOne(next)` pehle se agle number se steps lautata hai. To `n` se ek step aur.

- **Base case:** `n == 1`. `0` lautao.
- **Recursive case:** even ho to `next = n / 2`, odd ho to `3n + 1`. `1 + stepsToOne(next)` lautao.

```python
def steps_to_one(n):
    if n == 1:
        return 0
    nxt = n // 2 if n % 2 == 0 else 3 * n + 1
    return 1 + steps_to_one(nxt)
```

Chalo `5` par haath se chalate hain aur call stack banate hain:

```text
steps(5)  waits for steps(16)
  steps(16)  waits for steps(8)
    steps(8)  waits for steps(4)
      steps(4)  waits for steps(2)
        steps(2)  waits for steps(1)
          steps(1)  base case, returns 0
        steps(2)  returns 1 + 0 = 1
      steps(4)  returns 1 + 1 = 2
    steps(8)  returns 1 + 2 = 3
  steps(16)  returns 1 + 3 = 4
steps(5)  returns 1 + 4 = 5
```

Chhe frames, paanch steps. Har frame wapas upar aate waqt **apne arrow** ke liye 1 jodta hai.

> **Note:** Frames gino aur arrows gino: 5 arrows wale raaste me 6 numbers hote hain, to 6 frames. Agar base case 1 lautata, to hum frames (numbers) ginte, aur har jawab ek zyada hota.

Ek galat raasta jo dekhna chahiye: "har raasta 2 se guzarta hai, to 2 ko base case banao aur 1 lautao".

```python
def steps_to_one(n):
    if n == 2:
        return 1
    nxt = n // 2 if n % 2 == 0 else 3 * n + 1
    return 1 + steps_to_one(nxt)
```

Har `n ≥ 2` ke liye ye sahi hai. Input `n = 1` ke liye ye `1 → 4 → 2` chalta hai aur 0 ki jagah 3 bolta hai. **Seekh: base case ko samasya ka sabse chhota allowed input dhakna chahiye, sirf aam raaste ka aakhri step nahi.**

Doosra jaal type ka hai. `int n` ke saath kuch shuruaaton ke liye `3n + 1` `2147483647` paar karke ek negative number me ghoom jaata hai. Negative raasta kabhi 1 se nahi milta, to calls kabhi nahi rukti aur program stack overflow se crash hota hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case **0** lautata hai, 1 nahi? Haan: hum arrows ginte hain.
- Kya base case `n == 1` hai, taaki input 1 chale? Haan.
- Kya `n` **64-bit** number hai? Haan, `long long` / `long`. JavaScript ke numbers `2^53` tak exact hain, jo kaafi hai.
- Kya gehraai surakshit hai? Zyada se zyada 525 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har frame wapas aate waqt ek step jodta hai, aur base case ginti 0 se shuru karta hai.

[[visual:collatz-dry-run]]

### Time complexity kya hai?

Har step ke liye ek call, to har number ke liye `O(S)`, jahan `S ≤ 524` uske raaste ki lambai hai. Time complexity `O(t · S)` hai, zyada se zyada lagbhag 2.6 million calls.

### Space complexity kya hai?

Sabse gehri jagah par `S + 1` frames, to `O(S)`, zyada se zyada 525 frames.

### Dilchasp observations

- Ye aisa recursion hai jahan **input ki value badh sakti hai**. Phir bhi ye khatam hota hai, kyunki har call raaste ke ant ke ek step kareeb hai.
- Bade values ka jawab seedha kabhi nahi nikalta; stack bas raaste ke peeche chalta hai.
- Padosi numbers ke raaste bahut alag ho sakte hain: `27` me 111 steps, `28` me 18.

### Aam galtiyan

- Base case me 1 lautana: steps ki jagah numbers ginna.
- `n` ke liye `int`: `2147483647` ke paar wrap-around, phir kabhi na khatam hone wala raasta.
- 2 par base case: input 1 se 3 aata hai.
- Floating point me `n / 2`: `5 / 2 = 2.5` raasta tod deta hai. Integer division lo.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, do ki powers (sirf aadha karna), sabse lamba raasta `837799` 524 steps ke saath, wo shuruaatein jinka raasta `2147483647` paar karta hai, aur ek saath 5000 numbers.

### Interview follow-ups

- "`n ≤ 10^6` me kiska raasta sabse lamba hai?" Har `n` ke liye function chalao; wo 837799 hai. Pehle mile jawab store karne se ye bahut tez ho jaata; ye idea tum baad me seekhoge.
- "Sirf lambai nahi, raasta print karo." Recursive call se pehle `n` print karo.

**Reflection naye idea ko purane se jodta hai: `while n != 1` loop aur base case `n == 1` ek hi rukne ka niyam hain; jo ginti loop ek variable me rakhta hai, recursion use apni return values me rakhta hai.**
