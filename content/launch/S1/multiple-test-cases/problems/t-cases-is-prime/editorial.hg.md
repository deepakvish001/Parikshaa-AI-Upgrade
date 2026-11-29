## Samasya

**Kalpana Puri ke ek school me number quiz chalati hai. `t` students ek ek karke aate hain (1 ≤ t ≤ 500), aur har ek ek number `n` bolta hai (1 ≤ n ≤ 10^9). Har student ke liye `YES` chhaapo agar `n` prime hai, aur `NO` agar nahi.**

```text
Input:  5
        7
        1
        12
        2
        25
Output: YES
        NO
        NO
        YES
        NO
```

Ek number ko prime ke liye test karna tum pehle se jaante ho. Ye problem wahi test ek run me `t` baar maangta hai. Naya hissa bahar wala loop hai, aur ye pakka karna ki ek student ki koi cheez agle student me na chali jaaye.

## Samasya samjho

**Input.** Line 1 me `t` hai. Phir `t` lines aati hain, har ek par ek number `n`. Starter khaali hai, isliye `t` aur har `n` tum khud padhoge.

- Prime kya hai? Aisa poora number jiske bilkul 2 divisors hon: 1 aur khud wo. To 2, 3, 5, 7 aur 97 prime hain.
- Kya 1 prime hai? **Nahi.** Uska sirf 1 divisor hai. Yahi case sabse zyada galat hota hai.
- Kya 2 prime hai? **Haan.** Ye akela even prime hai.
- Kya ek hi number do baar aa sakta hai? **Haan.** Har student alag case hai, aur jawab sirf usi student ke `n` par tikta hai.
- Kitni lines chhaapni hain? Bilkul `t`, har student ki ek, usi kram me.

**Output.** `t` lines, har ek `YES` ya `NO`, capital letters me.

> **Note:** Jo number `n` prime nahi hai, uska hamesha ek divisor `d` hota hai jisme `d × d ≤ n`. Agar `n = a × b` aur `a ≤ b`, to `a × a ≤ a × b = n`. Isliye `d` ko sirf tab tak try karo jab tak `d * d <= n`, jo `n = 10^9` ke liye zyada se zyada 31623 tries hain.

## Hal tak pahuncho

Ek number ke liye: `prime = (n >= 2)` se shuru karo. `d = 2, 3, 4, ...` try karo jab tak `d * d <= n`. Agar `d`, `n` ko divide kare, to `prime` ko false karo aur `break`. Phir `YES` ya `NO` chhaapo.

`t` numbers ke liye: ye sab ek aise loop ke andar rakho jo `t` baar chale. Flag `prime` aur counter `d` ek student ke hain. Inhe loop ke andar naye sire se banana zaroori hai.

**Udaharan 1:** `t = 5`, numbers `7 1 12 2 25` → `YES NO NO YES NO`

Kyun ye example? Ye pehla sample hai, aur isme har tarah ka ek case hai. 7 prime hai. 1 khaas case hai. 12 ko `d = 2` turant pakad leta hai. 2 prime hai jabki loop ek baar bhi nahi chalta, kyunki `2 * 2 > 2`. 25 sirf `d = 5` par pakda jaata hai, jo uska square root hai.

**Udaharan 2:** `t = 3`, numbers `999999937 1000000000 97` → `YES NO YES`

Kyun ye example? Ye doosra sample hai. 999999937 10^9 se neeche ka sabse bada prime hai, isliye loop poora `d = 31623` tak chalta hai. Ye sabse dheema case hai. 10^9 `d = 2` par ruk jaata hai.

**Udaharan 3:** `t = 4`, numbers `9 7 11 13` → `NO YES YES YES`

Kyun ye example? Pehla jawab `NO` hai. Agar `prime` sirf ek baar, bahar wale loop se pehle, banaya gaya, to wo false hi reh jaata hai. Phir 7, 11 aur 13 bhi `NO` chhaapte hain.

**Udaharan 4:** `t = 3`, numbers `49 961 999002449` → `NO NO NO`

Kyun ye example? Har ek kisi prime ka square hai: 7 × 7, 31 × 31 aur 31607 × 31607. Dhoondhne layak divisor sirf square root hai. `d * d < n` wala loop ek kadam pehle ruk jaata hai aur `YES` bol deta hai.

| n | Pehla mila divisor | Jawab |
|---|---|---|
| 7 | koi nahi | YES |
| 1 | koi nahi, par 1 < 2 | NO |
| 12 | 2 | NO |
| 2 | koi nahi | YES |
| 25 | 5 | NO |

**Observations.**

- Cases ka kram jawabon ko nahi badalta. Har case akela hal hota hai.
- `break` sirf andar wala `d` loop chhodta hai. Bahar wala loop agle student par chala jaata hai.
- Har `n` apni line par hai aur koi extra number nahi hai, isliye padhne ke liye kuch bachta nahi.

### Brute force

`n` ke saare divisors gino. `d` ko 1 se tab tak chalao jab tak `d * d <= n`. Jab `d`, `n` ko divide kare, to uske saath ek jodidaar `n / d` aata hai, isliye 2 jodo, ya 1 jodo jab `d * d == n`. Number prime hai jab ginti bilkul 2 ho.

```text
READ t
REPEAT t TIMES:
    READ n
    count ← 0
    d ← 1
    WHILE d * d <= n:
        IF n mod d = 0 THEN
            IF d * d = n THEN count ← count + 1
            ELSE count ← count + 2
        d ← d + 1
    PRINT YES if count = 2, else NO
```

Ye sahi hai, aur 1 ko apne aap sambhal leta hai, kyunki 1 ki ginti 1 hai. Par ye kabhi jaldi nahi rukta. 10^9 ke liye ye 31623 tries karta hai, jabki `d = 2` hi faisla kar deta hai.

### Optimal

```text
READ t
REPEAT t TIMES:
    READ n
    prime ← (n >= 2)
    d ← 2
    WHILE d * d <= n:
        IF n mod d = 0 THEN
            prime ← false
            BREAK
        d ← d + 1
    PRINT YES if prime, else NO
```

**Ek galat mod: flag loop ke bahar.** `main` ke upar ek baar `bool prime = true;` likhna saaf lagta hai. Case 1 chal jaata hai. Par jab pehli baar koi case ise false karta hai, to koi ise wapas set nahi karta. Udaharan 3 par program 4 baar `NO` chhaapta hai.

> **Note:** Per-case variables bahar wale loop ke andar banao: `prime` aur `d`. Tab har round saaf shuru hota hai, aur reset yaad rakhne ki zaroorat hi nahi padti.

## Code likho

Submit karne se pehle ye jaancho:

- Kya tum pehle `t` padhte ho, aur phir bilkul `t` numbers?
- Kya `prime` bahar wale loop ke andar `n >= 2` par set hota hai?
- Kya andar ka test `d * d <= n` hai, `<=` ke saath?
- Kya `break` sirf andar wala loop chhodta hai?
- Kya tum `YES` aur `NO` capitals me, har line par ek, chhaapte ho?
- Kya C++ `"\n"` use karta hai, `endl` nahi?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:prime-cases-dry-run]]

| Case | n | d try kiye | prime | Chhapa |
|---|---|---|---|---|
| 1 | 7 | 2 | true | YES |
| 2 | 1 | koi nahi | false | NO |
| 3 | 12 | 2 | false | NO |
| 4 | 2 | koi nahi | true | YES |
| 5 | 25 | 2, 3, 4, 5 | false | NO |

7 ke liye loop `d = 2` try karta hai aur `d = 3` par ruk jaata hai, kyunki 3 × 3 = 9 > 7.

**Time complexity (samay) kya hai?** Har case zyada se zyada √n steps leta hai, to kul O(t × √n) hai. Sabse bure case me ye 500 × 31623 hai, lagbhag 1.6 × 10^7 steps. C++ ise palak jhapakte kar deta hai, aur Python lagbhag ek second me. Isiliye yahan `t` zyada se zyada 500 hai. 10^9 wale 10^4 cases ke liye tez tareeka chahiye hota.

**Space complexity kya hai?** O(1): sirf `t`, `n`, `d` aur `prime`.

**Dilchasp observations.**

- `d = 2` test karne ke baad tum sirf odd `d` try kar sakte ho. Isse kaam aadha ho jaata hai.
- Yahan `d * d` kabhi overflow nahi hota. Sabse bada try kiya `d` 31623 hai, aur 31623 × 31623 = 1000014129, jo abhi bhi 2^31 − 1 se neeche hai.

**Aam galtiyan.**

- 1 ke liye `YES` bolna.
- `prime` ko ek hi baar, bahar wale loop se pehle banana.
- `d * d < n` use karna, jisse 25 jaise squares prime lagte hain.
- `YES` ki jagah `Yes` ya `yes` chhaapna.

> **Note:** Haath se test karte waqt pehle ek `NO` wala case rakho aur uske baad ek prime. Wo ek input missing reset ko turant pakad leta hai.

**Related problems.** `prime-check-flag` ek hi number ke liye yahi test hai. `next-prime-after` ye test baar baar chalata hai jab tak prime na mile. `count-divisors-fast` divisors ginne ke liye yahi √n wala idea use karta hai.

**Interview follow-up.** Agar `t` 10^5 hota aur har `n` zyada se zyada 10^6? Tab behtar hai ki 10^6 tak ke saare primes ek baar sieve se mark kar lo, aur har case ka jawab lookup se do. Iske liye array chahiye, jo aage ke chapter me aata hai.

**`t` padho, aur har case me naya `prime = (n >= 2)` shuru karo, `d` ko `d * d <= n` tak try karo, aur pehle divisor par `break` karo.**
