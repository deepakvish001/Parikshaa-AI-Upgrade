## Samasya

**Ek poora number `n` padho, 1 se 10^9 tak. Agar `n` apne digits ke factorials ke jod ke barabar hai to `YES` chhapo, warna `NO`. Jaise, 145 = 1! + 4! + 5!.**

```text
Input:  145
Output: YES
```

Ye lesson wala "khaas number" check hai, Armstrong check jaisa. Bahar wala loop digits leta hai. Har digit ke liye ek chhota andar wala loop uska factorial banata hai. Aakhir me ek tulna jawab deti hai. Dono loops ko ek doosre ke raaste me nahi aana chahiye.

## Samasya samjho

**Input.** Ek poora number `n`, jo Ronit bolta hai. Starter ne use pehle se `n` naam ke variable me padh liya hai.

- Kya `n` 1 ya 2 ho sakta hai? **Haan.** Dono strong hain: 1! = 1 aur 2! = 2.
- Kya `n` me 0 digit ho sakta hai? **Haan.** Tab tumhe `0!` chahiye, jo 1 hai.
- Kya jod kabhi `int` ke liye bahut bada hota hai? **Nahi.** Har digit ka factorial zyada se zyada 9! = 362880 hai, aur zyada se zyada 10 digits hain, isliye jod zyada se zyada 3628800 hai.

**Output.** Ek line, `YES` ya `NO`, capital letters me.

**Process.** `n` ke har digit `d` ke liye `d!` nikaalo aur `total` me jodo. Saare digits ke baad `total` ki tulna asli `n` se karo.

> **Note:** Factorial `d!` 1 × 2 × ... × `d` hai. Isliye 3! = 6, 4! = 24, 5! = 120, 9! = 362880. Definition se 0! = 1: koi bhi number na ho to unka guna 1 hota hai, waise hi jaise koi number na ho to unka jod 0.

## Hal tak pahuncho

Chalo kuch numbers haath se check karte hain.

**Udaharan 1:** `145` → `YES`

Kyun ye example? Ye pehla sample hai. 1! = 1, 4! = 24, 5! = 120, aur 1 + 24 + 120 = 145. Jod number wapas deta hai, isliye ye strong hai.

**Udaharan 2:** `26` → `NO`

Kyun ye example? Ye doosra sample hai. 2! = 2 aur 6! = 720, aur jod 722 26 se bahut door hai. Zyaadatar numbers strong nahi hote; ek bada digit jod ko uchhaal deta hai.

**Udaharan 3:** `40585` → `YES`

Kyun ye example? Isme 0 digit hai. 4! + 0! + 5! + 8! + 5! = 24 + 1 + 120 + 40320 + 120 = 40585. Agar tumhara code `0!` ko 0 maane, to jod 40584 aata hai aur tum `NO` chhapte ho. Yahi ek test tay karta hai ki `0!` sahi hai ya nahi.

**Udaharan 4:** `154` → `NO`

Kyun ye example? Isme 145 wale hi digits hain, isliye jod phir se 1 + 120 + 24 = 145 hai. Par 145 154 nahi hai. Digits ka order jod nahi badalta, par number badal deta hai, isliye tulna asli `n` se karni hai.

**Observations.**

- Digit loop apne number ko khatam kar deta hai, isliye use copy `t` par chalna chahiye. Aakhir me `n` ab bhi chahiye.
- Andar wala loop `d` baar chalta hai, zyada se zyada 9. Use har digit ke liye naye sire se shuru hona chahiye: `fact = 1` digit loop ke andar jaata hai.
- `d` = 0 ke liye andar wala loop `for i = 1 to 0` ek baar bhi nahi chalta, aur `fact` 1 rehta hai. Isliye sahi loop bina kisi khaas case ke `0!` = 1 deta hai.
- Sirf chaar numbers strong hain: 1, 2, 145 aur 40585. Program ko ye jaanna zaroori nahi, par ye tests ka accha set hai.

### Brute force

Number ko text maano aur bana-banaya factorial use karo:

```text
READ n
total ← 0
FOR each character c of n written as text:
    total ← total + factorial(value of c)
PRINT YES if total == n, else NO
```

Python me ye `str(n)` par `math.factorial` hai. Hamara test tool ise main solution check karne ke liye use karta hai. Ye wo dono loops chhupa deta hai jo ye chapter sikhata hai, isliye asli solution sab kuch haath se banata hai.

### Optimal

```text
READ n
total ← 0
t ← n
WHILE t > 0:
    d ← t % 10
    fact ← 1
    FOR i FROM 1 TO d:
        fact ← fact * i
    total ← total + fact
    t ← t / 10
PRINT YES if total == n, else NO
```

Do loops, ek doosre ke andar. Bahar wala `while` har digit ke liye ek baar chalta hai. Andar wala `for` `d` baar chalta hai aur running product ki tarah `d!` banata hai.

**Ek galat mod: `0!` ko 0 maanna.** Factorial likhne ka ek tareeka hai "`d` se shuru karo aur `d - 1`, `d - 2`, neeche 1 tak guna karo". Ye natural lagta hai, par `d` = 0 ke liye ye 0 se shuru hota hai, aur 0 guna kuch bhi 0 hai. Tab 40585 ka jod 40584 aata hai aur program `NO` kehta hai. Product 1 se shuru karo aur `d` tak upar guna karo; tab 0 ko koi khaas case nahi chahiye.

**Ek aur galat mod: andar wala loop 0 se.** `for (i = 0; i <= d; i++) fact *= i;` apne pehle hi round me 0 se guna karta hai. Har factorial 0 ban jaata hai, `total` 0 rehta hai, aur har input `NO` chhapta hai, 145 bhi.

**Ek aur jaal: `fact = 1` digit loop ke bahar.** Tab `fact` pichhle digits ka product rakhe rehta hai. 145 ke liye factorials 120, 2880 aur 2880 nikalte hain, aur jod 5880 hai. Har digit ke liye running product reset karo.

> **Note:** Nested loops me poochho ki har shuruaati value kahan jaati hai. `total = 0` bahar wale loop se pehle jaata hai, kyunki wo saare digits jama karta hai. `fact = 1` bahar wale loop ke andar jaata hai, kyunki har digit ko apna product chahiye.

## Code likho

Submit se pehle ye check karo:

- Kya digit loop copy `t` par chalta hai, aur tulna `n` se hai?
- Kya har digit ke liye `fact = 1` dobara set hota hai?
- Kya andar wala loop `i` ko 1 se `d` tak chalata hai, 0 se nahi?
- Kya `40585` `YES` chhapta hai?
- Kya `total = 0` ek baar, digit loop se pehle, set hota hai?
- Kya jawab `YES` ya `NO` capital letters me, ek baar chhapta hai?

[[code-tabs]]

Yahan har value `int` me aati hai, isliye 64-bit types nahi chahiye. JavaScript me aakhri digit hataane ke liye `Math.floor(t / 10)` use karo.

## Jaancho aur seekho

Chalo code ko pehle sample, `145`, par dry-run karte hain.

[[visual:strong-dry-run]]

| Round | t | d | d! | total |
|---|---|---|---|---|
| 1 | 145 | 5 | 120 | 120 |
| 2 | 14 | 4 | 24 | 144 |
| 3 | 1 | 1 | 1 | 145 |

Ab `t` 0 hai aur digit loop rukta hai. `total` = 145 aur `n` = 145, isliye program `YES` chhapta hai. Dhyaan do ki digits daayein se nikle, pehle 5; jod ke liye order maayne nahi rakhta.

**Time complexity (samay) kya hai?** O(d × 9), yaani O(d): har digit ka ek bahar wala round aur har ek me zyada se zyada 9 andar wale round. 10^9 ke liye ye 100 se kam steps hain.

**Space complexity kya hai?** O(1): `n`, `t`, `d`, `fact`, `total` aur `i`.

**Dilchasp observations.**

- 9 wala aur 6 se kam digits wala number kabhi strong nahi ho sakta: akela 9! hi 362880 hai, jo kisi bhi 5 digit wale number se zyada hai.
- Jod digits ki ginti ke saath dheere badhta hai, par `n` har digit par 10 guna badhta hai. 8 digits ke liye jod zyada se zyada 8 × 362880 = 2903040 hai, jo sabse chhote 8 digit wale number, 10000000, se pehle hi chhota hai. Isiliye strong numbers itni jaldi khatam ho jaate hain.
- Dhaancha Armstrong check jaisa hi hai: ek digit loop, power ya factorial ke liye ek chhota andar wala loop, aur ek tulna.

**Aam galtiyan.**

- `0!` ko 0 maanna, jisse 40585 `NO` chhapta hai.
- Factorial loop 0 se shuru karna, jisse har factorial 0 hota hai.
- `fact = 1` sirf ek baar, digit loop ke bahar, set karna.
- Digit loop khud `n` par chalana aur phir `total` ki tulna 0 se karna.
- `pow` ya `double` use karna, jiski zaroorat nahi aur jo round ho sakta hai.

> **Note:** Samasya ke khaas numbers jaan-boojh kar test karo. Yahan 1, 2, 145 aur 40585 hi `YES` wale cases hain, aur 40585 akela hai jisme 0 digit hai.

**Related problems.** `swap-first-last-digit` bhi copy par digit loop chalata hai aur phir asli `n` use karta hai. `remove-zero-digits` bhi digit 0 ko khaas tarah se sambhalta hai, use 1 banaane ki jagah chhod kar.

**Interview follow-up.** 1 se `m` tak ke saare strong numbers kaise chhapoge? Ye poora check `n` par chalne wale `for` loop ke andar rakho. Phir socho: andar wala factorial loop wahi kaam baar-baar karta hai. Ab tak jo jaante ho usse 0! se 9! sirf ek baar kaise nikaaloge?

**Digits copy par lo, har `d!` ko har digit ke liye reset hue `fact = 1` aur 1 se `d` tak ke `i` se banao (taaki `0!` = 1), unhe jodo, aur jod `n` ke barabar ho to `YES` chhapo.**
