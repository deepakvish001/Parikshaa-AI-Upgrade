## Samasya

**Mill ke paas `a` gram sugar hai (0 ≤ a ≤ 10^18) aur har packet me `k` gram aata hai (1 ≤ k ≤ 10^9). Agar sugar poore packets bharti hai aur kuch nahi bachta, to `YES` chhapo, warna `NO` chhapo.**

```text
Input:  125 25
Output: YES
```

Ye pehla problem hai jisme program ko 2 outputs me se **chunna** padta hai. Ab tak har program har input ke liye ek hi tarah ki cheez chhapta tha. Yahan output ek shabd hai, aur kaunsa shabd, ye input par tika hai. Yahi `if` aur `else` ka kaam hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `a` aur `k`. Starter ne unhe pehle se padh liya hai.

- `a` kitna bada ho sakta hai? 10^18 tak. Ye `int` ki lagbhag 2.1 × 10^9 wali limit se bahut upar hai, isliye `a` `long long` (C, C++) ya `long` (Java) me rehta hai. JavaScript me ye `BigInt` hai.
- Kya `a` 0 ho sakta hai? **Haan.** 0 gram se 0 packets bharte hain aur 0 gram bachta hai, isliye jawab `YES` hai.
- Kya `a` `k` se chhota ho sakta hai? **Haan**, jaise `7 9`. Tab koi packet poora nahi bharta, 7 gram khule rehte hain, aur jawab `NO` hai.
- Kya `k` 0 ho sakta hai? **Nahi.** `k` kam se kam 1 hai, isliye `a % k` hamesha safe hai.

**Output.** Ek shabd: `YES` ya `NO`, capital letters me.

**Process.** `k` gram ke packets bharte jao jab tak `k` gram se kam na bache. Agar bacha hua 0 hai, to `YES` chhapo. Warna `NO` chhapo.

> **Note:** "`k` `a` ko divide karta hai" ka matlab wahi hai jo "`a / k` ka leftover 0 hai". `%` operator wo leftover seedha deta hai: `a % k`.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `125 25` → `YES`

Kyun ye example? Ye pehla sample hai. 25 gram ke 5 packets bilkul 125 gram lete hain. Leftover `125 % 25` 0 hai.

**Udaharan 2:** `130 25` → `NO`

Kyun ye example? Ye doosra sample hai. 5 packets 125 gram lete hain, aur 5 gram khule reh jaate hain. `130 % 25` 5 hai, 0 nahi. Sirf 5 gram zyada se jawab badal jaata hai.

**Udaharan 3:** `0 7` → `YES`

Kyun ye example? `a` 0 ho sakta hai. `0 % 7` 0 hai, isliye rule bina kisi special code ke `YES` deta hai. Ye dekhna accha hai ki rule is case ko pehle se sambhalta hai.

**Udaharan 4:** `3000000000 3` → `YES`

Kyun ye example? `a` `int` ki limit se bada hai. 3 × 1000000000 = 3000000000, isliye jawab `YES` hai. Jo program `a` ko `int` me rakhta hai, wo `if` tak pahunchne se pehle hi is input par fail ho jaata hai.

**Observations.**

- Jawab ek haan-ya-na sawaal par tika hai: kya `a % k` 0 ke barabar hai?
- Wo sawaal ek **condition** hai: `a % k == 0`. Ye ya to true hai ya false.
- Jab condition true hai, hum `YES` chhapte hain. Jab false hai, hum `NO` chhapte hain. 2 me se bilkul ek hi hota hai. Yahi lesson wala `if`/`else` shape hai.

### Brute force

Poore packets gino, unhe wapas taraazu par rakho, aur total se compare karo:

```text
READ a, k
packets ← a / k          (whole-number division)
used    ← packets × k
IF used == a:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

`130 25` ke liye: packets 5 hai, used 125 hai, aur 125 130 nahi hai, isliye `NO`. Ye sahi hai, aur accha checker hai. Bas jahan 1 step kaafi hai, wahan ye 2 step leta hai. Ye bhi dekho ki `packets × k` kabhi `a` se bada nahi hota, isliye 64 bits me safe hai.

### Optimal

```text
READ a, k
left ← a % k
IF left == 0:
    answer ← "YES"
ELSE:
    answer ← "NO"
PRINT answer
```

Pehle sample par: left `125 % 25` = 0 hai, condition true hai, jawab `YES` hai. Doosre par: left 5 hai, condition false hai, `else` block chalta hai, aur jawab `NO` hai.

**Ek galat mod.** Kuch log `k % a == 0` likh dete hain. 2 numbers ek jaise dikhte hain, to order fisal jaata hai. Par `k % a` alag sawaal poochhta hai: "kya `a` `k` ko divide karta hai?" `125 25` ke liye ye `25 % 125` = 25 nikaalta hai aur `NO` chhapta hai. `4 12` ke liye ye `YES` kehta hai, par 4 gram se 12-gram packet nahi bharta. Aur `a` = 0 par ye 0 se divide karta hai aur program crash ho jaata hai.

**Ek aur galat mod.** Shabd galat branches me: `if (a % k == 0)` `NO` chhapta hai. Condition ekdum sahi hai, par output har baar ulta hai. Apni branches zor se padho: "agar kuch nahi bacha, to YES".

> **Note:** Condition me compare ke liye `==` use karo. Akela `=` assignment hai. C++ aur Java me `a % k = 0` compile hi nahi hota, jo kismat ki baat hai. Doosri jagah galat `=` compile ho sakta hai aur chupchaap logic tod deta hai.

**Ek type wala galat mod.** Java me `int a = in.nextInt()` `3000000000` par crash ho jaata hai, kyunki number `int` me fit nahi hota. C me `int` me `%d` ek tooti value aur galat jawab deta hai. Type chunne se pehle hamesha bounds dekho.

## Code likho

Submit se pehle ye check karo:

- Kya `a` `long long` / `long` / `BigInt` me hai?
- Kya order `a % k` hai, `k % a` nahi?
- Kya main `==` se compare karta hoon, `=` se nahi?
- Kya `YES` us branch me hai jahan leftover 0 hai?
- Kya shabd capital letters me hain, line par aur kuch nahi?

[[code-tabs]]

C++ aur Java me reference pehle shabd ko `string` / `String` variable me rakhta hai, aur aakhir me ek baar chhapta hai. Aap har branch ke andar bhi chhap sakte ho. Dono sahi hain.

## Jaancho aur seekho

Chalo code ko sample `125 25` par dry-run karte hain.

[[visual:divisible-dry-run]]

| Step | a | k | left | answer |
|---|---|---|---|---|
| read | 125 | 25 | – | – |
| left | 125 | 25 | 0 | – |
| check | 125 | 25 | 0 | YES |

Phir `YES` chhapta hai. `130 25` par left 5 hota, condition false hoti, aur `else` block answer ko `NO` set karta.

**Time complexity (samay) kya hai?** O(1). Ek `%`, ek comparison aur ek print, `a` kitna bhi bada ho. Brute force bhi O(1) hai, ek multiply zyada ke saath.

**Space complexity kya hai?** O(1): kuch number boxes.

**Dilchasp observations.**

- Har `k` 0 ko divide karta hai. Isliye `0 k` hamesha `YES` hai.
- `k` = 1 har `a` ko divide karta hai. Isliye `a 1` hamesha `YES` hai.
- Agar `a` `k` se chhota hai aur 0 nahi, to leftover khud `a` hai, isliye jawab `NO` hai.

**Aam galtiyan.**

- `a % k` ki jagah `k % a`.
- Branches ke beech `YES` aur `NO` ulat jaana.
- `a` ke liye `int`, jo lagbhag 2.1 × 10^9 ke upar toot jaata hai.
- `Yes` ya `yes` chhapna. Judge shabd bilkul exact compare karta hai.

> **Note:** Condition ki dono sides test karo. Ek input jahan wo true ho (`125 25`), aur ek jahan false ho (`130 25`). Jo program inme se sirf ek pass kare, uski kisi branch me bug hai.

**Related problems.** `absolute-without-abs` bhi ek condition wala saadha `if` use karta hai, negative number theek karne ke liye. `bus-fare-child` 2 keemton me se chunne ke liye `if` use karta hai.

**Interview follow-up.** Kaise check karoge ki number even hai? Wahi idea `k` = 2 ke saath: `if (a % 2 == 0)`. Aur kaise check karoge ki number 0 par khatam hota hai? `k` = 10 use karo.

**"Kya `k` `a` ko divide karta hai" check karne ke liye ek condition test karo: `a % k == 0`.**
