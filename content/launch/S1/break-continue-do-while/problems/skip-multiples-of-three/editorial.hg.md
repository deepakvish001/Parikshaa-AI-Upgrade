## Samasya

**Ek row me chairs ke numbers 1 se `n` tak hain (1 ≤ n ≤ 10^5). Jis chair ka number 3 ka multiple hai, us par sound box rakha hai. Baaki saari chairs ke numbers ek line me chhapo, badhte order me, single spaces se alag.**

```text
Input:  7
Output: 1 2 4 5 7
```

Is loop ke zyada tar rounds normal kaam karte hain: chair number chhaapna. Kuch rounds chhodne padte hain. Ye kaam `continue` ka hai.

## Samasya samjho

**Input.** Ek poora number `n`, jo starter pehle hi padh chuka hai.

- Kaunse numbers chhoote hain? 3, 6, 9, 12 waghera: wo numbers jinme `i % 3 == 0` hai.
- Kya chair 1 kabhi chhootti hai? **Nahi.** 1 ko 3 se divide karne par remainder 1 hai, 0 nahi. Isliye output hamesha 1 se shuru hota hai aur kabhi khaali nahi hota.
- Kya khud `n` chhoot sakta hai? **Haan**, jab `n` 3 ka multiple ho. `n = 3` par output `1 2` hai.
- Kitne numbers chhapte hain? `n` ke lagbhag do tihaai: har 3 chairs me se 2 chhapti hain.

**Output.** Ek line. Numbers badhte order me aate hain, do numbers ke beech bilkul ek space ke saath.

> **Note:** "3 ka multiple" ka matlab hai 3 se divide karne par remainder 0. Test `i % 3 == 0` hai. Ise `i % 3 == 1` ya `i / 3` se mat milao.

## Hal tak pahuncho

`i` ko 1 se `n` tak chalao. Body ke upar ek **guard** lagao: agar `i % 3 == 0`, to `continue`. Body ka baaki hissa sirf un chairs ke liye chalta hai jo chhooti nahi, aur wo `i` chhaapta hai. `for` loop me `continue` seedha update `i++` par jaata hai, to loop agli chair par chala jaata hai.

Ek chhoti baat bachi hai: spaces. Humein do numbers ke **beech** space chahiye, pehle number se pehle nahi. Ek flag `first`, jo loop se pehle true set hai, batata hai ki ab tak kuch chhapa hai ya nahi. Number se pehle space tabhi chhapo jab `first` false ho.

**Udaharan 1:** `7` → `1 2 4 5 7`

Kyun ye example? Ye pehla sample hai. Loop 3 aur 6 ko `continue` se chhodta hai aur baaki 5 chairs chhaapta hai. Chair 7 aakhri hai, aur wo chhapti hai kyunki 7 ko 3 se divide karne par remainder 1 hai.

**Udaharan 2:** `3` → `1 2`

Kyun ye example? Ye doosra sample hai. Aakhri chair, 3, chhoot jaati hai. To line 2 par khatam hoti hai, `n` par nahi. Jo code end me hamesha `n` chhaape, wo yahan galat hoga.

**Udaharan 3:** `1` → `1`

Kyun ye example? Ye sabse chhota input hai. Loop 1 round chalta hai, 1 chhaapta hai, aur khatam. Koi space chhapta hi nahi.

**Udaharan 4:** `9` → `1 2 4 5 7 8`

Kyun ye example? Isme 3 skips hain: 3, 6 aur 9. Ye 2 sabse aam bugs pakadta hai. `continue` ki jagah `break` likhne par sirf `1 2` chhapta hai. Test ulta karne par `3 6 9` chhapta hai.

| n | Chhoote | Chhape | Kitne |
|---|---|---|---|
| 1 | koi nahi | 1 | 1 |
| 3 | 3 | 1 2 | 2 |
| 7 | 3, 6 | 1 2 4 5 7 | 5 |
| 9 | 3, 6, 9 | 1 2 4 5 7 8 | 6 |

**Observations.**

- `for` loop me `continue` kabhi update nahi chhodta. Isiliye yahan ye safe hai.
- Guard body ko seedha rakhta hai: skip wala case 2 lines me sambhal jaata hai, aur normal case ko `else` nahi chahiye.
- Chhape gaye numbers ki ginti `n - n / 3` hai, kyunki 1 se `n` tak ke numbers me se `n / 3` numbers 3 ke multiples hain.

### Brute force

`%` bilkul mat use karo. Ek counter `c` rakho jo 1, 2, 3 ginta hai aur phir 1 se dobara shuru hota hai. Jab `c` 3 ho, to chair 3 ka multiple hai, use mat chhapo.

```text
READ n
c ← 0
FOR i FROM 1 TO n:
    c ← c + 1
    IF c = 3 THEN
        c ← 0
    ELSE
        PRINT i
```

Ye "har teesri chair" ka sabse seedha matlab hai. Ye chalta hai, par `c` aur `i` ko haath se saath saath rakhna padta hai, aur normal case ko ek `else` me rakhna padta hai.

### Optimal

```text
READ n
first ← true
FOR i FROM 1 TO n:
    IF i MOD 3 = 0 THEN CONTINUE
    IF NOT first THEN PRINT " "
    PRINT i
    first ← false
PRINT newline
```

**Ek galat mod: `while` loop me `continue`.** Yahi idea `while` se likho, aur `i++` body ke end me rakho. `i = 3` par `continue` wapas test par jaata hai aur `i++` chhod deta hai. Ab `i` hamesha 3 rehta hai, loop kabhi khatam nahi hota aur judge Time Limit Exceeded bolta hai. `while` loop me update ko `continue` se **pehle** aana chahiye. `for` loop ye aapke liye khud karta hai.

**Ek aur galat mod: `continue` ki jagah `break`.** Dono ek jaise dikhte hain, par `break` poora loop khatam kar deta hai. Chair 3 par loop ruk jaata hai, aur 3 ya usse bade har `n` par output sirf `1 2` aata hai.

> **Note:** Type karne se pehle bol kar dekho: `continue` matlab "ye chair chhodo", aur `break` matlab "poori row roko".

## Code likho

Submit karne se pehle ye check karo:

- Kya loop 1 se `n` tak `<=` ke saath chalta hai?
- Kya guard `i % 3 == 0` hai, aur uske baad `continue`?
- Agar `while` use kiya, to kya `i++` `continue` se pehle aata hai?
- Kya do numbers ke beech bilkul ek space hai?
- Kya loop ke baad line newline se khatam hoti hai?
- Kya `7` par `1 2 4 5 7` chhapta hai, aur `3` par `1 2`?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `7` par code ka dry run karte hain.

[[visual:skip-three-dry-run]]

| i | i % 3 | Kya hota hai | Ab tak ki line |
|---|---|---|---|
| 1 | 1 | print | 1 |
| 2 | 2 | print | 1 2 |
| 3 | 0 | `continue` | 1 2 |
| 4 | 1 | print | 1 2 4 |
| 5 | 2 | print | 1 2 4 5 |
| 6 | 0 | `continue` | 1 2 4 5 |
| 7 | 1 | print | 1 2 4 5 7 |

**Time complexity (samay) kya hai?** O(n): loop `n` rounds chalta hai, aur har round ek fixed kaam karta hai. `n = 10^5` par output me 66667 numbers hain, aur ye phir bhi tez hai.

**Space complexity kya hai?** C aur C++ code ke liye O(1): wo chalte chalte chhaapte hain. Java code line ko ek `StringBuilder` me banata hai, aur Python code numbers jama karke ek `join` se chhaapta hai, to ye dono output memory me rakhte hain.

**Dilchasp observations.**

- Chair 1 kabhi nahi chhootti, isliye "`i > 1` ho to space chhapo" wala test bhi yahan chalta hai. Flag `first` zyada safe aadat hai, kyunki skip ka rule badle tab bhi wo chalta rehta hai.
- `continue` zaroori nahi hai. Print ke aas paas `if (i % 3 != 0)` bhi wahi kaam karta hai. `continue` tab chamakta hai jab body ka normal hissa lamba ho.

**Aam galtiyan.**

- Test ulta karna, to sirf 3, 6, 9 waghera chhapte hain.
- `continue` ki jagah `break` likhna, to row chair 3 par ruk jaati hai.
- `while` loop me `continue` ko `i++` se pehle rakhna, to loop kabhi khatam nahi hota.
- `i < n` se loop chalana, to chair `n` chhoot jaati hai jab wo 3 ka multiple na ho.

> **Note:** Skip wale loop ke liye hamesha ek aisa `n` test karo jo 3 ka multiple ho aur ek jo na ho. Dono lines alag tareeke se khatam hoti hain.

**Related problems.** `first-negative-position` pehle match par rukne ke liye `break` use karta hai: dekho 2 keywords round ko kaise alag alag khatam karte hain. `pin-three-tries` `do-while` loop use karta hai, is chapter ka teesra tool.

**Interview follow-up.** Kya yahi line bina `%` ke aur sirf lagbhag `n / 3` rounds me chhaap sakte ho? 3 ke steps me koodo: `k = 0, 3, 6, ...` ke liye `k + 1` aur `k + 2` chhapo, par sirf wahi jo `n` se bade na hon.

**`for` loop me har round ko `if (i % 3 == 0) continue;` se guard karo, taaki update phir bhi chale, aur baaki numbers beech me ek space ke saath chhapo.**
