## Samasya

**Ek daam `p` (1 ≤ p ≤ 10^6). Coupon A `x` rupaye kam karta hai (0 ≤ x ≤ p). Coupon B `y` percent kam karta hai (0 ≤ y ≤ 100), discount neeche round karke. Kam final daam wala coupon chhapo, tie par `A`, aur agli line me wo daam.**

```text
Input:  1200 200 15
Output: A
        1000
```

Ye asli shopping ka sawaal hai: kya "200 rupaye kam" "15 percent kam" se behtar hai? Ye daam par depend karta hai. Hum dono final daam nikaalte hain, phir ek `if ... else` kam wala chunta hai. Mushkil hissa chhote akshar hain: coupon B ki rounding, aur tie ka niyam.

## Samasya samjho

**Input.** Ek line me 3 poore numbers `p x y`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya `x` 0 ya poora daam ho sakta hai? **Haan.** `x = p` coupon A se cheez free kar deta hai.
- Kya `y` 0 ya 100 ho sakta hai? **Haan.** 100 percent kam coupon B se cheez free kar deta hai.
- `p × y` kitna bada ho sakta hai? Zyada se zyada 10^6 × 100 = 10^8. Ye `int` me fit hota hai, jiski limit lagbhag 2.1 × 10^9 hai.
- Kya final daam negative ho sakta hai? **Nahi.** `x ≤ p`, aur B ka discount zyada se zyada `p` hai.

**Output.** 2 lines: letter `A` ya `B`, phir final daam.

**Process.** `p - x` aur `p - p × y / 100` nikaalo. Kam wala chuno. Agar barabar hain, to A chuno.

> **Note:** "Neeche round" ka matlab saadha poore numbers ka division. 999 × 15 / 100 149.85 hai, aur discount 149 rupaye hai, 150 nahi. C, C++ aur Java me `int` values ke saath `p * y / 100` ye khud kar deta hai. Python me `//` use karo, aur JavaScript me `Math.floor`.

## Hal tak pahuncho

Chalo kuch bill haath se banaate hain.

**Udaharan 1:** `1200 200 15` → `A`, `1000`

Kyun ye example? Ye pehla sample hai. Coupon A 1200 − 200 = 1000 deta hai. Coupon B 1200 × 15 / 100 = 180 kam karta hai, to 1020 deta hai. 1000 kam hai, isliye A jeetta hai.

**Udaharan 2:** `800 100 20` → `B`, `640`

Kyun ye example? Ye doosra sample hai, aur is baar B jeetta hai. A 700 deta hai. B 160 kam karke 640 deta hai. To jawab sach me numbers par depend karta hai.

**Udaharan 3:** `1000 100 10` → `A`, `900`

Kyun ye example? Ye tie hai. A 900 deta hai, aur B 100 kam karke bhi 900 deta hai. Niyam kehta hai tie A ko jaata hai. Yahi ek example `<` aur `<=` ke beech faisla karta hai.

**Udaharan 4:** `999 0 15` → `B`, `850`

Kyun ye example? Ye rounding test karta hai. A 999 deta hai. B ka discount 149.85 hai, neeche round hokar 149, to B 850 deta hai. Jo code nearest rupaye tak round karta hai, wo 849 chhapta hai.

**Observations.**

- Humein **kam** daam chahiye, isliye test `priceB < priceA` hai. Jab ye true hai, B strictly sasta hai.
- Jab ye false hai, A sasta hai **ya** barabar. In dono me A chhapna hai. To `else` tie ko muft me sambhal leta hai, bina kisi extra `if` ke.
- Ye lesson ka "2 outputs" shape hai: ek `if`, ek `else`, aur har block apni 2 lines chhapta hai.

### Brute force

Lamba tareeka apnao. B ka discount poore rupaye gin kar nikaalo: sabse bada `d` jisme `d × 100 ≤ p × y`. Phir offers ko A, B ke order me list karo, aur sabse kam daam wala pehla offer rakho:

```text
d ← 0
WHILE (d + 1) × 100 ≤ p × y:
    d ← d + 1
best ← ("A", p − x)
IF p − d < price of best:
    best ← ("B", p − d)
PRINT name of best
PRINT price of best
```

Ye "neeche round" ki definition ko shabd-shabd follow karta hai, isliye accha checker hai. Par loop 10^6 baar tak chal sakta hai, jabki ek division kaafi hai.

### Optimal

```text
READ p, x, y
priceA ← p − x
priceB ← p − (p × y) / 100      (whole-number division)
IF priceB < priceA:
    PRINT "B"
    PRINT priceB
ELSE:
    PRINT "A"
    PRINT priceA
```

**Ek galat mod: bada daam chunna.** `priceB > priceA` likh dena, kyunki dimaag me "bada discount" aur "bada number" mil jaate hain. `1200 200 15` ke liye ye B aur 1020 chunta hai, jo bura deal hai. Hamesha zor se bolo ki aapko kya chahiye: kam final daam.

**Ek aur galat mod: `<` ki jagah `<=`.** `if (priceB <= priceA)` bekhatar lagta hai, aur dono samples pass hote hain. Par tie `1000 100 10` par ye `B` chhapta hai. Statement ne tie par `A` maanga tha.

**Teesra galat mod: double se rounding.** Java me `Math.round(p * y / 100.0)`, ya Python me `round()`, 149.85 ko upar 150 kar deta hai. Dukaan neeche round karti hai. `999 0 15` ke liye ye code 850 ki jagah 849 chhapta hai.

> **Note:** Yahan har block 2 lines chhapta hai, isliye braces zaroori hain. Braces ke bina sirf pehli line `if` ki hoti hai, aur doosri line har input ke liye chal jaati. Dono prints ko `{ }` ke andar rakho.

## Code likho

Submit se pehle ye check karo:

- Kya B ka discount poore numbers ke division se `p * y / 100` hai?
- Kya condition `priceB < priceA` hai, strictly kam?
- Kya `else` `A` aur `priceA` chhapta hai, jo tie ko bhi sambhalta hai?
- Kya har choice ke dono prints braces ke andar hain?
- Kya letter capital `A` ya `B` hai, aur daam apni alag line par?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `1200 200 15` par dry-run karte hain.

[[visual:coupon-dry-run]]

| Step | p | x | y | price_a | price_b |
|---|---|---|---|---|---|
| read | 1200 | 200 | 15 | – | – |
| price-a | 1200 | 200 | 15 | 1000 | – |
| price-b | 1200 | 200 | 15 | 1000 | 1020 |

`1020 < 1000` false hai, isliye `else` block chalta hai. Ye `A` chhapta hai, phir `1000`.

**Time complexity (samay) kya hai?** O(1): 2 subtractions, ek guna, ek division aur ek comparison. Brute force apne ginti wale loop ki wajah se O(p) hai.

**Space complexity kya hai?** O(1): 5 chhote `int` boxes.

**Dilchasp observations.**

- Fixed `x` aur `y` ke liye, daam kaafi bada hote hi B jeetne lagta hai. Flat discount wahi rehta hai, par percent daam ke saath badhta hai. `x = 200` aur `y = 15` ke liye B 1340 rupaye aur usse upar ke daam par jeetne lagta hai.
- Tie ka niyam hamesha operator me rehta hai. `<` tie ko `else` taraf deta hai, aur `<=` `if` taraf.
- Jawab ke 2 hisse hain, ek naam aur ek value. Dono daam pehle variables me rakhne se printing aasaan ho jaati hai.

**Aam galtiyan.**

- Discounts compare karna par galat daam chhapna, jaise `p - x` ki jagah `x`.
- `<=` use karna, jo tie ko B par bhejta hai.
- B ka discount neeche ki jagah nearest rupaye tak round karna.
- Dono lines ek hi line me chhapna, jaise `A 1000`.

> **Note:** "Behtar wala chuno" problem ke liye 3 inputs test karo: ek jisme pehla jeete, ek jisme doosra jeete, aur ek exact tie. Samples pehle 2 dete hain, to tie aapka kaam hai.

**Related problems.** `product-sign-check` `else` ke andar ek `if` se 3 me se 1 shabd chunta hai. `point-quadrant` ek `if` ke dono blocks ke andar `if` rakhta hai.

**Interview follow-up.** Agar Farah dono coupons use kar sakti, pehle A aur phir naye daam par B? Final daam `(p - x) - (p - x) * y / 100` hota. Kya order zaroori hai? Haan: A ke baad B ek chhote number ka percent leta hai. `1200 200 15` dono tarah try karo aur compare karo.

**2 offers me se sasta chunne ke liye pehle dono daam nikaalo, phir strict `<` use karo taaki tie `else` me gire.**
