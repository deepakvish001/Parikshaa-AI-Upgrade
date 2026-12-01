## Samasya

**`t` wheels me se har ek ke liye hume `n` cabin numbers, ek step counter `k` jo `10^18` jitna bada ho sakta hai, aur ek disha, `L` ya `R`, milti hai. Hume array ko us disha me `k` steps ghumaana hai, in place aur `O(n)` time me, ek function `rotateHuge(a, k, d)` se.**

```text
Input                      Output
2                          7 3 8 6 4 9 1
7 999999999999999995 L     30 40 50 10 20
4 9 1 7 3 8 6
5 13 R
10 20 30 40 50
```

Pehle wheel me 7 cabins hain, aur `999999999999999995 % 7 = 3`, isliye wo sirf 3 left ghoomta hai: cabins `4 9 1` aakhir me jaate hain. Doosra wheel `13 % 5 = 3` right ghoomta hai: cabins `30 40 50` aage aate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Har jawab loop, data type ya kisi edge case ko badal sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` wheels milte hain. Har wheel `n` numbers ka ek array `a`, ek counter `k` aur ek akshar `d` hai.
- Ek step **left**: har value box `0` ki taraf ek box jaati hai, aur `a[0]` aakhir me chali jaati hai. `1 2 3 4 5` ban jaata hai `2 3 4 5 1`.
- Ek step **right**: har value aakhir ki taraf ek box jaati hai, aur `a[n - 1]` aage aa jaati hai. `1 2 3 4 5` ban jaata hai `5 1 2 3 4`.
- `k` **`10^18` tak** ho sakta hai. Ye 32-bit `int` ki pahunch se bahut aage hai, aur kisi bhi loop ki ginti se bhi bahut aage.
- Hum `a` ko **in place** badalte hain. Function kuch return nahi karta; har call ke baad harness `a` print karta hai.
- Poore input me zyada se zyada `2 · 10^5` cabins hain, isliye har array par kuch passes chal sakte hain, par `k` passes nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void rotateHuge(vector<int>& a, long long k, char d) {
    int n = a.size();
    // 1. make k small
    // 2. turn R into L
    // 3. rotate left in place
}
```

Kadam 3 kaise karna hai, abhi nahi pata. Par ye dikh raha hai ki kaam teen chhote kaamon me bant jaata hai, aur `k` ek `long long` ban kar aata hai.

### Array ke baare me sawaal

- Kya kisi wheel me 0 cabins ho sakte hain? **Nahi**. `n` kam se kam 1 hai.
- Zyada se zyada kitne cabins? **Har wheel me `10^5`, kul `2 · 10^5`.**
- Kya do cabins ka number same ho sakta hai? **Haan**. Hum jagah hilaate hain, values nahi, isliye dohraaye numbers ke liye kuch khaas nahi karna.

### k ke baare me sawaal

- Kya `k` 0 ho sakta hai? **Haan**. Tab kuch nahi hilta.
- Kya `k` `n` se chhota ho sakta hai? **Haan**.
- Kya `k` `n` se bada ho sakta hai? **Haan**, bahut zyada: `10^18` tak.
- Kya `k` ek `int` me aata hai? **Nahi**. C++ me `long long`, Java me `long`, aur JavaScript me `BigInt` chahiye. Python ke integers ki koi seema nahi.

### Disha ke baare me sawaal

- Kaunse akshar? **Sirf `L` aur `R`.**
- Kya `R` bas ulta `L` hai? **Haan**, aur ise hum jaldi hi pakka karenge.

### Numbers ke baare me sawaal

- Cabin number kitna bada hai? **1 se 10^9 tak.** Ye 32-bit `int` me aa jaata hai, aur hum numbers jodte nahi, sirf hilaate hain.

### Output ke baare me sawaal

- Har wheel ki ek line, single spaces. Ye kaam harness hamare liye karta hai.

> **Note:** Yahan sabse zaroori sawaal `k` ke size ke hain. Ek jawab ("`10^18` tak") dheema loop aur 32-bit type, dono ko rad kar deta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 5, k = 2, L:   1 2 3 4 5  ->  3 4 5 1 2
```

**Kyun ye example?** Sabse aasan asli case. `k` chhota hai, isliye wheel ko haath se ghuma sakte hain: `2 3 4 5 1`, phir `3 4 5 1 2`.

```text
n = 5, k = 2, R:   1 2 3 4 5  ->  4 5 1 2 3
```

**Kyun ye example?** Wahi wheel aur wahi `k`, par doosri taraf. Ye dikhata hai ki `L` aur `R` alag lines dete hain, isliye disha ko kabhi nazarandaaz nahi kar sakte.

```text
n = 5, k = 7, L:   1 2 3 4 5  ->  3 4 5 1 2
```

**Kyun ye example?** `k` `n` se bada hai. 5 steps ke baad wheel shuru par wapas aa jaata hai, aur 2 aur steps wahi line dete hain jo `k = 2` deta hai.

```text
n = 1, k = 10^18, R:   42  ->  42
```

**Kyun ye example?** Ek cabin. Har ghumaav use wahin chhodta hai. Hamare code ko na zero se divide karna chahiye, na hamesha ke liye loop me phasna chahiye.

Hum sample wala wheel `4 9 1 7 3 8 6`, `k = 999999999999999995` aur `L` ke saath, haath se chalayenge, aur phir wheel `10 20 30 40 50`, `k = 13` aur `R` ke saath. Dono milkar bahut bada `k`, reduction, aur dono dishaayein dhak lete hain.

Kuch observations:

- **Poora chakkar kuch nahi badalta.** `n` steps har cabin ko uske box me wapas le aate hain. Isliye `k` steps wahi line dete hain jo `k % n` steps.
- **Right turn ek left turn hi hai, doosri taraf se.** Right by `s` aur phir left by `n - s` ek poora chakkar hai. To right turn by `s` ek left turn by `n - s` ke barabar hai. Jab `s = 0` ho, to ye left turn by `n` hai, jo bhi kuch nahi hai, isliye hum ise `(n - s) % n` likhte hain.
- **Left turn by `s` do blocks ki jagah badalta hai.** Pehli `s` values, inhe block `A` kaho, aakhir me jaati hain. Baaki `n - s` values, block `B`, apne purane kram me aage aati hain. To `A B` ban jaata hai `B A`.

Aakhri observation hi hume tez, in-place tareeka dega.

### Brute force

Pehla idea story ke peeche chalta hai: wheel ko ek-ek step, `k` baar, ghumaao.

```python
for _ in range(k):
    first = a[0]
    for i in range(n - 1):
        a[i] = a[i + 1]
    a[n - 1] = first
```

Chalo ise `1 2 3 4 5` par `k = 2` ke saath chalate hain, index `0` se shuru karke. Step 1 `1` bachaata hai, shift karke `2 3 4 5 5` banaata hai, aur aakhir me `1` likhta hai: `2 3 4 5 1`. Step 2 `2` bachaata hai aur `3 4 5 1 2` deta hai. Sahi.

Right step iska aaina hai: `a[n - 1]` bachao, aakhir se box `1` tak shift karo, aur bachayi value box `0` me likho.

Ye sahi hai, aur `O(1)` extra memory leta hai. Par har step saari `n` values hilaata hai, isliye kaam `k · n` hai. `k = 10^18` ke saath `n = 1` bhi bekaar hai: computer ek second me lagbhag `10^8` se `10^9` simple kadam karta hai, to `10^18` kadam dashakon lete.

Chalo pehla observation use karte hain. Hume `k` steps nahi chahiye, sirf `s = k % n` steps, aur `s < n`. Isse brute force sabse bure case me `O(n^2)` ban jaata hai. Behtar hai, par `n = 10^5` ke saath ye abhi bhi `10^10` moves hain. Bahut dheema.

**Copy ke saath ek tez idea.** Lesson ne ek niyam diya tha ki har value kahan jaati hai. Left turn by `s` box `i` ki value ko box `(i - s + n) % n` me bhejta hai. Ek doosre array `b` ke saath, ek hi loop poora rotation kar deta hai:

```python
s = k % n
if d == "R":
    s = (n - s) % n
b = [0] * n
for i in range(n):
    b[(i - s + n) % n] = a[i]
```

Ye `O(n)` time hai. `+ n` number ko `%` se pehle negative hone se rokta hai, jo C++ aur Java me zaroori hai. Par isme `n` boxes ka doosra array chahiye, aur kaam kehta hai ki `a` ko in place badlo. Kya hum blocks `A` aur `B` ko bina doosre array ke badal sakte hain?

### Optimal

Ye rahi trick, us in place reverse se bani jo hum pehle se jaante hain. Array ko do blocks `A B` ki tarah likho, jahan `A` pehli `s` values hain. Hume `B A` chahiye.

1. Sirf block `A` ulta karo. Hume `A' B` milta hai, jahan `A'` ka matlab hai `A` ulta.
2. Sirf block `B` ulta karo. Hume `A' B'` milta hai.
3. Poora array ulta karo. Poori line ulti karne se uska aakhri block aage aa jaata hai aur har block phir se ghoom jaata hai. To `A' B'` ban jaata hai `B A`, dono blocks sahi disha me.

Yahi **three-reversal trick** hai. Har reversal lesson wala two-pointer loop hai, apne do ends ke saath:

```python
def reverse_range(a, lo, hi):
    while lo < hi:
        tmp = a[lo]
        a[lo] = a[hi]
        a[hi] = tmp
        lo += 1
        hi -= 1


def rotate_huge(a, k, d):
    n = len(a)
    s = k % n
    if d == "R":
        s = (n - s) % n
    reverse_range(a, 0, s - 1)
    reverse_range(a, s, n - 1)
    reverse_range(a, 0, n - 1)
```

Chalo pehle sample wheel, `4 9 1 7 3 8 6`, `k = 999999999999999995` aur `L` ke saath, haath se chalate hain, index `0` se shuru karke:

- Reduce: `n = 7` aur `k % 7 = 3`, to `s = 3`. Block `A` hai `4 9 1` (boxes `0` se `2`), block `B` hai `7 3 8 6` (boxes `3` se `6`).
- Boxes `0` se `2` ulte karo: `4` aur `1` swap; `9` rehta hai. Ab `1 9 4 7 3 8 6`.
- Boxes `3` se `6` ulte karo: `7` aur `6` swap, phir `3` aur `8`. Ab `1 9 4 6 8 3 7`.
- Saare 7 boxes ulte karo: `1` aur `7`, `9` aur `3`, `4` aur `8` swap; `6` beech me rehta hai. Ab `7 3 8 6 4 9 1`.

Yahi expected pehli line hai: `7 3 8 6` aage aa gaye aur `4 9 1` aakhir me chale gaye.

Ab doosra wheel, `10 20 30 40 50`, `k = 13` aur `R` ke saath:

- Reduce: `13 % 5 = 3`. Right turn by 3 ek left turn by `5 - 3 = 2` hai, to `s = 2`.
- Boxes `0` se `1` ulte karo: `20 10 30 40 50`.
- Boxes `2` se `4` ulte karo: `20 10 50 40 30`.
- Saare 5 boxes ulte karo: `30 40 50 10 20`.

Yahi expected doosri line hai. Chalo dheeme tareeke se jaanchte hain: teen baar right ghumaane se `50 10 20 30 40`, phir `40 50 10 20 30`, phir `30 40 50 10 20` milta hai. Wahi.

Jab `s = 0` ho to kya hota hai? Tab pehli call `reverse_range(a, 0, -1)` hai. Uska loop test `0 < -1` false hai, to wo kuch nahi karti. Doosri call poora array ulta karti hai, aur teesri use wapas ulta karti hai. Line nahi badalti, jo sahi hai. `n = 1` par `s` hamesha `0` hai, isliye ek cabin wala wheel bhi safe hai.

Chalo jo mila uska recap karte hain:

1. `s = k % n` steps ki ginti ko `n` se chhota bana deta hai.
2. `s = (n - s) % n` right turn ko left turn me badal deta hai.
3. Teen reversals blocks `A` aur `B` ko in place badal dete hain.

Ab kuch galat raaste jo dekhne chahiye.

**`R` ko `L` jaisa maanna.** Agar kadam 2 bhool jaayein, to doosra sample wheel 3 left ghoomta hai aur hum `40 50 10 20 30` print karte hain. Expected line `30 40 50 10 20` hai. **Seekh: right turn by `s` aur left turn by `s` alag hain; sirf `s = 0` aur `s = n / 2` par wo sanyog se milte hain.** Isiliye aisa test kaafi nahi jahan wo kismat se mil jaayein, aur hamare tests me doosre `s` wale bahut saare `R` wheels hain.

**`k` ko 32-bit `int` me padhna.** Java me `in.nextInt()` `Integer.parseInt` bulata hai, aur `"999999999999999995"` usme nahi aata, to program `NumberFormatException` ke saath ruk jaata hai. C++ me `int k` ke saath `cin >> k` fail hota hai ya galat value rakhta hai, aur baad ka har jawab galat hota hai. **Seekh: pehle constraints padho aur unse type chuno. `10^18` ko 64 bits chahiye; ye `2^63 - 1 ≈ 9.2 · 10^18` se neeche hai.** JavaScript me is jaal ka apna roop hai: `Number` integers ko sirf lagbhag `9 · 10^15` tak theek-theek rakhta hai, isliye hamara JavaScript code `k` ko `BigInt` ki tarah padhta hai aur chhote result ko wapas `Number` banane se pehle `k % BigInt(n)` karta hai.

**`%` bahut der se lena.** Kuch code pehle `n - k` jaisa kuch nikaalta hai aur uske baad `% n` leta hai. Bade `k` ke saath `n - k` ek bada negative number hai, aur C++ aur Java me negative number ka `%` negative hota hai. Pehle `k` ko reduce karo, jab wo abhi non-negative hai, aur sirf tab ghatao.

**Step-by-step ghumaana "par reduction ke saath".** Ek-step wala loop rakh kar use bas `k % n` baar chalana lalach bhara hai. Ye sahi hai, aur chhote wheels par pass hota hai. Par `n = 10^5` aur `n` ke paas wale `s` ke saath, ye `10^10` moves hain. **Seekh: `k` ko chhota karna sirf aadha kaam hai; rotation khud bhi `O(n)` hona chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `k` har jagah, padhne se `%` tak, 64-bit type hai? Haan.
- Kya hum sabse pehle `k % n` se reduce karte hain? Haan, isliye `0 <= s < n`.
- Kya `R` `(n - s) % n` ban jaata hai? Haan, aur bahar wala `% n` `s = 0` ko `0` hi rakhta hai.
- Kya teen ranges `0..s-1`, `s..n-1` aur `0..n-1` hain, pehli do ke beech na koi gap, na overlap? Haan.
- Kya `reverseRange` `lo >= hi` par kuch nahi karta? Haan, isliye `s = 0` aur `n = 1` safe hain.
- Kya helper ka naam `reverse` nahi hai? Haan. C++ me `using namespace std` ke saath hamara apna `reverse` `std::reverse` se takra sakta hai, isliye hum use `reverseRange` kehte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: reduction, disha ka sudhaar, aur teen reversals, dono wheels ke liye.

[[visual:rotate-huge-dry-run]]

### Time complexity kya hai?

Reduction `O(1)` hai. Pehle do reversals milkar har box ko ek baar chhoote hain, aur teesra har box ko ek baar aur, isliye ek wheel ka kul kharcha lagbhag `n` swaps hai: time complexity har wheel ke liye `O(n)` hai aur poore input par `O(sum of n)`, zyada se zyada `2 · 10^5` cabins. Ye `k` par bilkul nirbhar nahi karti.

### Space complexity kya hai?

`O(1)` extra: `s`, `reverseRange` ke andar do indexes aur ek `tmp`. Copy wale tareeke ko doosre array ke liye `O(n)` chahiye tha.

### Dilchasp observations

- Jis pal humne `k % n` likha, `k` ka size maayne rakhna band ho gaya. Jo problem `10^18` steps maangti dikhti hai, use `n` se kam chahiye.
- Teen reversals **alag** size ke do blocks ko in place badal dete hain. Same size ke do blocks ko swaps ke loop se badalna aasan hai; alag size hi is trick ko kaam ka banaate hain.
- Right turn by `s` seedha bhi ho sakta hai: pehle poora array ulta karo, phir `0..s-1` aur `s..n-1` ulte karo. Use left turn me badalna aasan hai, kyunki tab code ka sirf ek roop sahi karna padta hai.
- Har value zyada se zyada do baar hilti hai, ek baar apne block me aur ek baar poore reverse me.

### Aam galtiyan

- Wheel ko ek-ek step, `k` baar, ghumaana: bahut zyada dheema.
- `k` ko 32-bit `int` me, ya JavaScript `Number` me, padhna.
- Disha bhoolna: right turn by `s` ek left turn by `(n - s) % n` hai, `s` nahi.
- `0..s` aur `s..n-1` ulte karna, jisse box `s` dono blocks me aa jaata hai.
- Apne C++ helper ka naam `reverse` ya `swap` rakhna.

### Edge cases jo hamare tests jaanchte hain

`k = 0`, `k = n`, `k` jo `n` ka multiple ho (4 cabins wale wheel par `10^18` bhi), right taraf `k = n - 1`, `2^31` se theek aage wala `k`, bahut bade `k` ke saath 1 aur 2 cabins wale wheels, ek hi wheel par dono dishaayein, har number barabar, `10^4` chhote wheels, aur `10^5` cabins wala ek wheel.

### Interview follow-ups

- "Kya ek array doosre ka rotation hai?" Dekho ki doosra array pehle array ko do baar likh kar kahan se shuru hota hai; reduction ka idea ye bhi batata hai ki har `s` ko `0` se `n - 1` tak sirf ek baar aazmaao.
- "String ko `k` se ghumaao." String characters ka array hai, isliye wahi teen reversals kaam karte hain.
- "Kai baar ghumaao, alag `k` aur dishaon ke saath, aur sirf aakhir me print karo." Left steps ka ek chalta jod rakho, `L` jodta hai aur `R` ghataata hai, use `% n` se reduce karo (non-negative rakhte hue), aur ek baar ghumaao.

**Reflection naye idea ko purane se jodta hai: bahut bada rotation ek chhota rotation hi hai bhes badal kar (`k % n`), aur in place rotation teen reversals hain, har ek wahi two-pointer loop jo hum pehle se jaante hain.**
