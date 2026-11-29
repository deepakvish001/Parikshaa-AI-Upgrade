## Samasya

**Farida ma'am board par 4 loop shapes likhti hain. Har shape ke beech me ek line hai, `work()`. Har sawaal (ek shape `c` aur ek size `n`) ke liye print karo ki `work()` kitni baar chalta hai.**

```
Input:
4
A 5
B 5
C 5
D 5

Output:
5
25
3
15
```

`n = 5` par: shape A 5 baar chalta hai, shape B 5 · 5 = 25 baar, shape C i = 1, 2, 4 ke liye (3 baar), aur shape D 5 + 4 + 3 + 2 + 1 = 15 baar.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padho aur sawaal poochho. Ye samasya asal me ek hi skill ke baare me hai: loop ka kaam bina chalaye ginna. Yahi skill Big-O ka dil hai.

> **Note:** Interview me "ye line kitni baar chalti hai?" sabse aam complexity sawaal hai. Jawab `n` me ek formula hota hai, aur Big-O us formula ka sabse bada hissa bhar hai.

Statement ko tod kar dekho:

- **Shape A** ek loop hai jisme `n` kadam hain.
- **Shape B** loop ke andar loop hai. Dono `n` kadam chalte hain.
- **Shape C** `i` ko 1 se shuru karta hai aur jab tak `i ≤ n` hai, use double karta hai.
- **Shape D** bhi loop ke andar loop hai, par andar wala loop `i` se shuru hota hai, isliye har row chhoti hoti jaati hai.

Hal pata nahi, par dhaancha pata hai:

```
count(c, n) -> how many times work() runs
```

### Input ke sawaal

- `n` kitna bada ho sakta hai? **10^9 tak.**
- Kya `n` 1 ho sakta hai? **Haan.** Tab har shape theek 1 baar chalta hai.
- Kitne sawaal? **1 se 100.**

### Output ke sawaal

- Sabse bada jawab kya hai? `n = 10^9` par shape B **10^18** deta hai.
- Kya ye 32-bit `int` me aata hai? **Nahi.** `int` 2147483647 par ruk jaata hai, lagbhag 2 · 10^9.
- Kya ye `long long` (C++) ya `long` (Java) me aata hai? **Haan.** Wo lagbhag 9.2 · 10^18 tak jaate hain.

Ab input, output aur do khatre pata hain: time (10^18 kadam chalana namumkin hai) aur size (10^18 ke liye 64 bit chahiye).

## Hal tak pahuncho

Chalo chhote `n` ke liye har shape haath se ginte hain.

**Example 1:** shape A, `n = 4`. i 0, 1, 2, 3 leta hai, to `work()` **4** baar chalta hai.

**Kyun ye example?** Ye sabse seedha loop hai. `n` kadam ka ek loop `n` unit kaam karta hai: O(n).

**Example 2:** shape B, `n = 4`. `i` ki 4 values me se har ek ke liye andar wala loop 4 baar chalta hai: 4 + 4 + 4 + 4 = **16** = 4².

**Kyun ye example?** Poore nested loops guna hote hain. `n` rows of `n` matlab `n · n`: O(n²).

**Example 3:** shape D, `n = 4`. Row by row:

- i = 0: j 0, 1, 2, 3 → 4 baar.
- i = 1: j 1, 2, 3 → 3 baar.
- i = 2: j 2, 3 → 2 baar.
- i = 3: j 3 → 1 baar.

Kul 4 + 3 + 2 + 1 = **10**.

**Kyun ye example?** Ye shape B jaisa dikhta hai, par har row 1 chhoti hai. Kul jod 1 + 2 + … + n hai.

**Example 4:** shape C, `n = 8`. i 1, 2, 4, 8 leta hai, phir 16 to 8 se upar hai aur loop ruk jaata hai. **4** baar.

**Kyun ye example?** `n` power of two hai, isliye aakhri `i` theek `n` hai. Loop me `i <= n` likha hai, to wo kadam ginti me aata hai. Jo program `i < n` likhte hain, wo yahin fail hote hain.

Ab har ginti ko formula me badalte hain.

**Shape D.** Jod ko do baar likho, ek baar aage se aur ek baar peeche se:

```
 1   +   2   + ... +   n
 n   + (n-1) + ... +   1
```

Har column ka jod `n + 1` hai, aur `n` columns hain. To do copy milkar `n · (n + 1)`, aur ek copy `n · (n + 1) / 2`. `n = 4` par: 4 · 5 / 2 = 10. Match karta hai. Dhyan do ki `n · (n + 1)` hamesha even hai, kyunki do padosi numbers me se ek even hota hai, isliye division exact hai.

**Shape C.** `k` kadam ke baad `i = 2^k`. Loop har us `k` ke liye chalta hai jahan `2^k ≤ n`. Wo `k = 0, 1, …, ⌊log₂ n⌋` hain, yaani **⌊log₂ n⌋ + 1** values. `n = 5` par: 2^2 = 4 ≤ 5 < 8, to ⌊log₂ 5⌋ = 2 aur jawab 3. `n = 10^9` par: 2^29 = 536870912 ≤ 10^9 < 2^30, to jawab 30.

Observations:

- A O(n) hai, B O(n²), C O(log n), D O(n²). D, B ka lagbhag aadha kaam karta hai, par Big-O `1/2` ko chhod deta hai.
- Shape C bahut chhota hai: `n = 10^9` par bhi sirf 30 kadam. Doubling bade numbers tak bahut tez pahunchti hai.

### Brute force

Loops waise hi chalao jaise likhe hain aur har `work()` par 1 jodo:

```
runs = 0
run shape c with size n, adding 1 where work() is
print runs
```

Ye hamesha sahi hai, aur chhote `n` par apne formula jaanchne ka achha tareeka hai. Dikkat time ki hai. Verdict Time Limit Exceeded aata hai. Computer ek second me lagbhag 10^8 seedhe kadam karta hai. `n = 10^9` par shape A hi 10 second hai. Shape B 10^18 kadam hai, jo 300 saal se zyada hai.

> **Note:** "Sahi par bahut dheema" bhi fail submission hai. Code se pehle guna karo: (sabse bada `n`) × (har kadam ka kaam). Agar ye 10^8 se bahut upar hai, to behtar idea chahiye.

### Optimal

Gino, chalao mat:

```
A: n
B: n * n
C: steps = 0; i = 1; while i <= n: steps += 1; i *= 2
D: n * (n + 1) / 2
```

A, B aur D ek ek line hain: O(1). C ke liye ek chhota loop rakhte hain, kyunki wo zyada se zyada 30 baar chalta hai; C++ me `__lg(n) + 1` bhi chalta hai, aur Java me `64 - Long.numberOfLeadingZeros(n)` bhi.

Doosra jaal size ka hai. Ek lalchane wala shortcut hai `n` ko `int` me padhna, kyunki `n` khud usme aata hai, aur `n * n` ko `long long` me rakhna. **Lekin ye galat jawab deta hai!** Agar `n` ek `int` hai, to `n * n` 32 bit me hota hai aur `n = 46341` se wrap hota hai, kyunki 46341² = 2147488281 bas 2147483647 se upar hai. Baad me result ko `long long` me rakhne se kuch nahi hota. C++ me `n` ko `long long` aur Java me `long` me padho. JavaScript me `BigInt` lo, kyunki 10^18, 2^53 se bahut upar hai.

> **Note:** `n * n` ka type `n` ka type hai. Guna se pehle operands ko 64-bit banao, baad me nahi.

## Code likho

Code se pehle sanity checks:

- Kya `n` **64-bit** variable (`long long`, `long`, `BigInt`) me padha gaya?
- Kya shape C me `i <= n` hai, taaki `n = 1` par 1 aur `n = 8` par 4 aaye?
- Kya shape D `n * (n + 1) / 2` hai, guna division se pehle?
- Kya output ek baar bana kar end me print hota hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain: `n = 5` ke saath saare 4 shapes.

[[visual:loop-shape-dry-run]]

**Time complexity (samay):** shapes A, B aur D ke liye O(1), shape C ke liye O(log n), to kul zyada se zyada 30 · 100 kadam.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Ginti hi Big-O hai.** Pehle exact ginti nikaali, phir sirf uska sabse bada hissa rakha.
- **Nested loops hamesha n² nahi hote.** Shape D nested hai aur phir bhi O(n²), par agar andar wala loop double ho (jaise shape A ke andar shape C) to wo O(n log n) hota.
- **Kaam kam, numbers bade.** Hamara program lagbhag koi kaam nahi karta, phir bhi jawab me 19 digit hain. Time aur size alag sawaal hain.

Aam galtiyan:

- Loops chalana (bade `n` par Time Limit Exceeded).
- `int n` aur phir `n * n` (`n = 46341` se galat).
- Shape C me `i < n` (jab bhi `n` power of two ho, galat).

Is chapter ke related sawaal: `stacked-cups-total` (phir se jod 1 + 2 + … + n) aur chapter 1 ka `halving-steps` (shape C wali hi ginti, doosri taraf se).

Interview follow-ups:

- Agar shape D ka andar wala loop `for j in 0 .. i-1` ho? Row i `i` baar chalti hai, to kul 0 + 1 + … + (n − 1) = n · (n − 1) / 2.
- Agar shape C 3 se guna kare? Tab wo ⌊log₃ n⌋ + 1 baar chalta hai, phir bhi O(log n).

**Revision card:** A = n, B = n², C = ⌊log₂ n⌋ + 1, D = n · (n + 1) / 2; guna 64 bit me karo.

**Loop likhne se pehle kaam gino: wahi number tumhara verdict hai.**
