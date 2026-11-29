## Samasya

**Imtiaz ke carrom club me `n` players hain (1 ≤ n ≤ 300). Har 2 players bilkul ek baar milte hain. Har game ko `i j` ki tarah `i < j` ke saath chhapo, pehle `i` se aur phir `j` se sorted. 1 player ho to kuch mat chhapo.**

```text
Input:  4
Output: 1 2
        1 3
        1 4
        2 3
        2 4
        3 4
```

Ye lesson wala triangle loop hai. Grid wali problems har jodi `(i, j)` use karti thi. Yahan humein sirf diagonal ke upar wali jodiyan chahiye, aur trick ek hi jagah hai: andar wala loop kahan se shuru hota hai.

## Samasya samjho

**Input.** 1 poora number `n`, aapke liye pehle se padha hua.

- Kya koi player khud se khelta hai? **Nahi.** To `3 3` kabhi nahi chhapta.
- Kya `2 5` aur `5 2` alag games hain? **Nahi.** Ye ek hi game hai, ek baar chhapta hai, `2 5` ki tarah.
- Kram kya hai? Pehle 1 ke saare games, phir 2 ke bache hue, aur aise hi aage. Ek `i` ke andar `j` badhta hai.
- Agar `n = 1` ho to? Khelne ke liye koi nahi, to output khaali hai. Ye sahi jawab hai, error nahi.
- Kitni lines? `n` players me se har ek baaki `n − 1` se milta hai, jisse `n × (n − 1)` mulaqatein banti hain, par har game dono taraf se gina gaya. To `n × (n − 1) / 2` lines hain: 4 players ke liye 6, 300 ke liye 44850.

**Output.** Har line me ek game.

> **Note:** Lines dekhne se pehle unhe gino. Agar ginti `n × (n − 1) / 2` ki jagah `n × n` ya `n × (n + 1) / 2` hai, to andar wala loop galat jagah se shuru ho raha hai.

## Hal tak pahuncho

Player 1 ke games likho: `1 2`, `1 3`, ..., `1 n`. Ye `j` par 2 se `n` tak ek loop hai. Player 2, player 1 se pehle hi mil chuka hai, to uske naye games hain `2 3`, ..., `2 n`: `j` 3 se. Player `i`, `j = i + 1` se shuru karta hai. To andar wale loop ki shuruaat bahar wale variable par tiki hai.

**Udaharan 1:** `4` → 6 games

Kyun ye example? Ye pehla sample hai. Triangle ki rows me 3, 2, 1 aur 0 games hain, jo dikhata hai ki andar wala loop har baar chhota kaise hota hai.

**Udaharan 2:** `2` → `1 2`

Kyun ye example? Ye doosra sample hai. `i = 2` ke liye andar wala loop `j = 3` se shuru hota hai, jo pehle hi `n` se aage hai, to wo 0 baar chalta hai. 0 baar chalne wala loop normal hai aur use kisi khaas `if` ki zaroorat nahi.

**Udaharan 3:** `1` → kuch nahi

Kyun ye example? Ye sabse chhota input hai. `i = 1` ka andar wala loop 2 se shuru hota hai aur kabhi nahi chalta. Program kuch nahi chhapta, aur yahi sahi output hai.

**Udaharan 4:** `7` → 21 games

Kyun ye example? Ye anti test hai. `j` ko 1 se chalane par 49 lines chhapengi, aur `j` ko `i` se chalane par 28. Jaldi rukne wala bahar ka loop aakhri game, `6 7`, kho deta hai.

| n | Har player ke games | Lines |
|---|---|---|
| 1 | 0 | 0 |
| 2 | 1, 0 | 1 |
| 4 | 3, 2, 1, 0 | 6 |
| 7 | 6, 5, 4, 3, 2, 1, 0 | 21 |

**Observations.**

- Triangle ki row `i` me `n − i` games hain.
- Pehla number dheere badhta hai aur doosra tez, minutes aur seconds ki tarah.
- Aakhri line hamesha `n − 1` aur `n` hoti hai, jab `n ≥ 2` ho.

### Brute force

Sabse seedha plan: poore `n × n` grid par chalo, aur jodi sirf tab chhapo jab `i < j`.

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        IF i < j THEN PRINT i, j
```

Lines usi kram me aati hain, kyunki har `i` ke liye test pass karne wale `j` hain `i + 1, i + 2, ..., n`. Ye sahi hai, par ye lagbhag aadhi jodiyan chhapne ke liye `n × n` jodiyan check karta hai. Jo kaam loop ki shuruaat ko karna chahiye, wo `if` kar raha hai.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:          (only partners after i)
        PRINT i, j
```

Andar wala loop jis bhi jodi par jaata hai, wo asli game hai, to kuch bhi bekaar check nahi hota.

**Ek galat mod: `j` 1 se.** Ye poora grid chhapta hai. Aapko `1 1` milta hai (player khud ke khilaaf) aur har game 2 baar: upar `1 2` aur neeche `2 1`. 4 players ke liye ye 16 lines hain.

**Ek aur galat mod: `j`, `i` se.** Ye double games hata deta hai par `1 1`, `2 2` wagairah rakhta hai. Ye `n × (n + 1) / 2` lines hain, 4 players ke liye 10. `i ≤ j` wali jodiyon ke liye ye sahi loop hai, par yahan nahi, kyunki koi player khud se nahi khelta.

> **Note:** Lesson ka thumb rule: ek hi list ki 2 alag cheezon ke liye `j = i + 1` use karo. Jin jodiyon me dono ek hi cheez ho sakti hain, unke liye `j = i`. 2 alag lists ki 2 cheezon ke liye `j = 1`.

## Code likho

Submit karne se pehle ye check karo:

- Kya bahar wala loop `i` ko 1 se `n` tak chalata hai, `<=` ke saath?
- Kya andar wala loop `i + 1` se shuru hokar `n` par rukta hai, `<=` ke saath?
- Kya har line `i`, ek space, `j` hai, isi kram me?
- `n = 1` ke liye, kya program kuch nahi chhapta aur bina error ke khatam hota hai?
- `4` ke liye, kya bilkul 6 lines hain?

[[code-tabs]]

Java me har line ke liye ek print, 44850 lines tak, bahut zyada hai, isliye Java code unhe ek `StringBuilder` me jama karke ek baar chhapta hai. C++ isi wajah se `endl` ki jagah `"\n"` use karta hai.

## Jaancho aur seekho

Chalo pehle sample `4` par code ka dry run karte hain.

[[visual:pairs-dry-run]]

| i | j kahan tak | Chhapi lines |
|---|---|---|
| 1 | 2, 3, 4 | 1 2, 1 3, 1 4 |
| 2 | 3, 4 | 2 3, 2 4 |
| 3 | 4 | 3 4 |
| 4 | kuch nahi (5 se shuru) | koi nahi |

Kul 3 + 2 + 1 + 0 = 6 hai, jo `4 × 3 / 2` hai.

**Time complexity (samay) kya hai?** Print `n × (n − 1) / 2` baar chalta hai, to O(n²). `n = 300` ke liye ye 44850 lines hain, har language ke liye jaldi.

**Space complexity kya hai?** Chalte chalte chhapo to O(1). Pehle output jama karne me lines ki jagah lagti hai.

**Dilchasp observations.**

- Numbers 1, 3, 6, 10, 15, ... (`n` = 2, 3, 4, 5, 6 ke liye lines ki ginti) triangle numbers hain. Har ek agla poora number jodta hai.
- Naya player `n − 1` games jodta hai, par list ke end me nahi. Har purane player `i` ke saath uska game `i` ke block ke end me aata hai, to har block 1 line bada hota hai. Ye dekhne ke liye 3 aur 4 ke outputs milao.

**Aam galtiyan.**

- `j` 1 se, jo `i i` aur har game do baar chhapta hai.
- `j`, `i` se, jo phir bhi `i i` chhapta hai.
- Bahar wala loop jo `n − 2` par ruk jaaye, jo aakhri game kho deta hai.
- `i j` ki jagah `j i` chhapna, jo bada number pehle rakhta hai.

> **Note:** Chhote inputs ye galtiyan jaldi pakadte hain. `1`, `2` aur `3` haath se chalao, lines gino (0, 1, 3), aur apne program se milao.

**Related problems.** `pairs-sum-divisible` wahi triangle loop use karta hai par jodiyan chhapne ki jagah kisi property wali jodiyan ginta hai. `pythagorean-triples-up-to` bhi `a < b` rakhta hai. `product-grid-print` tulna ke liye poora grid hai.

**Interview follow-up.** 3 alag players ka har group, `i < j < k`, kaise chhapoge? Andar ek teesra loop jodo, `k` ko `j + 1` se `n` tak. Tab ginti `n × (n − 1) × (n − 2) / 6` hoti hai.

**2 alag players ki jodiyon ke liye andar wala loop `j = i + 1` se shuru karo: tab har game bilkul ek baar aata hai, chhota number pehle, aur 0 baar chalne wale loop ko koi khaas case nahi chahiye.**
