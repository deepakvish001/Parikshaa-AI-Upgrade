## Samasya

**3 alag poore numbers `a`, `b` aur `c`, har ek −10^9 se 10^9 tak. Wo chhapo jo na sabse bada hai na sabse chhota.**

```text
Input:  450000 -120000 -780000
Output: -120000
```

3 numbers me sabse bada dhoondna ek classic pehli problem hai. Beech wala zyada mushkil hai, kyunki "sabse bada" har number ke liye 1 comparison hai, par "beech wala" ko 2 chahiye: uske neeche kuch **aur** uske upar kuch. Ye problem `&&` aur `||` ke saath dhyaan se case analysis sikhati hai. Isme integer limits wale module ka ek jaal bhi chhupa hai, un logon ke liye jo koi chalaak formula try karte hain.

## Samasya samjho

**Input.** Ek line me 3 poore numbers. Starter ne unhe pehle se `int` variables me padh liya hai. Har ek `int` me aata hai, kyunki 10^9 2^31 − 1 = 2147483647 se kam hai.

Code likhne se pehle sawaal poochho:

- Kya 2 numbers barabar ho sakte hain? Nahi, saare 3 alag hain. Isliye hamesha bilkul 1 beech wala number hota hai.
- Kya wo negative ho sakte hain? Haan. 780000 ka loss 120000 ke loss se chhota hai, isliye -780000 < -120000.
- Kya beech wala number hamesha `b` hai, jo beech ki position par hai? Nahi. "Beech wala" ka matlab value se beech. Wo `a`, `b` ya `c` ho sakta hai.

**Output.** Ek line me beech wala number, agar minus sign hai to uske saath.

**Process.** Dhoondo ki 3 me se kis number ke neeche 1 number hai aur upar 1 number.

> **Note:** 3 alag numbers ke 6 possible orders hote hain, jaise `1 2 3`, `1 3 2` waghairah. Sahi jawab ko saare 6 par chalna chahiye. 6 orders likh lena wo case dhoondhne ka sabse tez tareeka hai jo tumhara code bhool jaata hai.

## Hal tak pahuncho

`a` kab beech wala hai? Jab baaki me se 1 chhota ho aur doosra bada. Ye 2 tarah ho sakta hai: `b < a < c`, ya `c < a < b`. Code me `b < a < c` ko `b < a && a < c` likhna padta hai, kyunki C++ me `b < a < c` ek `bool` ko `c` se compare karta hai.

**Udaharan 1:** `450000 -120000 -780000` → `-120000`

Kyun ye example? Ye pehla sample hai. `a` sabse bada hai, isliye beech wala nahi. `b` beech wala hai, par order `c < b < a` me, bade se chhote ki taraf. Jo code `b` ke liye sirf `a < b && b < c` check karta hai, wo ye order chhod deta hai aur `c` chhapta hai.

**Udaharan 2:** `300000 900000 600000` → `600000`

Kyun ye example? Ye doosra sample hai, aur beech wala `c` hai. Jo code `a` check karke bas `b` maan leta hai, wo yahan 900000 chhapta hai. 3 me se har position ko jeetne ka mauka milna chahiye.

**Udaharan 3:** `3 2 1` → `2`

Kyun ye example? Ye udaharan 1 ka chhota version hai: girta hua order jisme `b` beech me hai. Chhote numbers se order aankh se dikh jaata hai.

**Udaharan 4:** `1000000000 999999999 999999998` → `999999999`

Kyun ye example? Saare 3 numbers upar wale bound ke paas hain. Yahan comparisons theek chalte hain. Par unka sum 2999999997 hai, jo 2147483647 se bada hai, isliye jo bhi idea unhe `int` me jodta hai wo toot jaata hai.

**Observations.**

- Har number ka apna test hai: 2 orders, `||` se jude, aur har order 2 comparisons hai, `&&` se jude.
- Humein sirf `a` aur `b` test karne hain. Agar dono me se koi beech wala nahi, to `c` hi hoga, kyunki hamesha bilkul 1 beech wala hota hai.
- Sirf comparisons use hote hain. Comparison kabhi overflow nahi hota, numbers kitne bhi bade hon.

### Brute force

3 numbers ko order me rakho aur position 2 wala lo:

```text
READ a, b, c
put a, b, c in order from small to large: x, y, z
PRINT y
```

Python me ye `sorted([a, b, c])[1]` hai, 1 line ka checker. Sort ke bina 3 numbers ko order me rakhne ke liye kuch swaps chahiye, jo ek aur problem ka topic hai. Ye sahi hai, par ye us skill se alag skill hai jo ye problem sikhati hai.

### Optimal

```text
READ a, b, c
IF (b < a AND a < c) OR (c < a AND a < b):
    ans ← a
ELSE IF (a < b AND b < c) OR (c < b AND b < a):
    ans ← b
ELSE:
    ans ← c
PRINT ans
```

Brackets maayne rakhte hain. Har bracket 1 order hai, aur `||` 2 orders ko jodta hai. Kyunki `&&` `||` se pehle hota hai, code unke bina bhi chalta, par unke saath padhne wala 2 orders ek saath dekh leta hai.

**Ek galat mod: sirf 1 order check karna.** `b` ke liye `a < b && b < c` likhna natural lagta hai, kyunki ye baayein se daayein padhta hai. Par ye `c < b < a` chhod deta hai. Sample 1 bilkul yahi order hai, isliye code `else` me girta hai aur `c` chhapta hai.

**Ek aur galat mod: `b` maan lena.** Agar `a` beech wala nahi hai, to `b` chhap dene ka mann karta hai. Par `c` bhi beech wala ho sakta hai, jaise sample 2 me.

**Teesra galat mod: sum wala formula.** Ek chalaak idea hai: beech wala = sum me se sabse bada aur sabse chhota ghatao. Java me koi likhta hai:

```java
long sum = a + b + c;
int big = Math.max(a, Math.max(b, c));
int small = Math.min(a, Math.min(b, c));
System.out.println(sum - big - small);
```

`long` surakshit dikhta hai, par hai nahi. `a`, `b` aur `c` `int` hain, isliye `a + b + c` pehle `int` me juda jaata hai, aur sirf result `long` me daala jaata hai. Udaharan 4 ke liye 2999999997 `int` ke liye bahut bada hai, isliye wo ghoom kar negative number ban jaata hai, aur jawab 2^32 se galat hota hai.

> **Note:** Baayein taraf ka chauda variable daayein taraf ke sum ko chauda nahi banata. `a + b + c` ka type sirf `a`, `b` aur `c` par depend karta hai. 64 bits me jodne ke liye sum ke ek hisse ko chauda karna padta hai, jaise `(long) a + b + c`. Yahan sum se bach kar compare karna zyada aasaan hai.

## Code likho

Submit se pehle ye check karo:

- Kya `a` ke test me 2 orders hain, `b < a && a < c` aur `c < a && a < b`?
- Kya `b` ke test me bhi 2 orders hain?
- Kya `else` me jawab `c` hai, bina kisi test ke?
- Kya tumne `x < y && y < z` likha, kabhi `x < y < z` nahi?
- Kya kahin bhi 3 numbers ka sum `int` me nahi hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `450000 -120000 -780000`, par dry-run karte hain.

[[visual:middle-dry-run]]

| Step | a | b | c | test | ans |
|---|---|---|---|---|---|
| read | 450000 | -120000 | -780000 | – | – |
| check-a | 450000 | -120000 | -780000 | false | – |
| check-b | 450000 | -120000 | -780000 | true | -120000 |
| print | 450000 | -120000 | -780000 | – | -120000 |

`a` dono orders me fail hota hai, kyunki uske upar kuch nahi. `b` order `c < b < a` paas karta hai, isliye -120000 chhapta hai aur `c` kabhi check nahi hota.

Phir `1 2 3` ke saare 6 orders chalao, aur bounds ke paas 2 tests, jaise udaharan 4 aur uska negative aaina `-999999999 -1000000000 -999999998`.

**Time complexity (samay) kya hai?** O(1): zyada se zyada 8 comparisons, numbers kuch bhi hon. 3 numbers ko sort karna bhi O(1) hai.

**Space complexity kya hai?** O(1): 3 numbers aur jawab.

**Dilchasp observations.**

- `max` aur `min` ke saath ek chhota roop hai: beech wala `max(min(a, b), min(max(a, b), c))` hai. Ye sahi hai aur overflow se surakshit hai, par aankh se check karna kaafi mushkil hai.
- `a` ka test aise bhi likh sakte hain: "`b` aur `c` me se bilkul 1 `a` se chhota hai". Ye pehle wala hi idea hai, alag tarah se kaha gaya.
- Python me sum wala idea chal jaata, kyunki Python numbers kabhi overflow nahi hote. Ye bug sirf C, C++ aur Java me hai, isiliye `int` ke size maayne rakhte hain.

**Aam galtiyan.**

- Har number ke liye 2 ki jagah 1 order check karna.
- `c` check kiye bina `b` chhapna.
- `b < a < c` likhna, jo C++ me compile hota hai aur bekaar jawab deta hai.
- Sum wala formula `int` me use karna, ya sirf baayein taraf `long` ke saath.

> **Note:** Jab problem kahe "beech wala chhapo", "doosra sabse bada chhapo" ya "wo chhapo jo sabse bada nahi", to code se pehle har order likh lo. 3 numbers ke sirf 6 orders hain, isliye tumhare tests un sabko cover kar sakte hain.

**Related problems.** `shipping-charge-zone` bhi har case cover karne ko kehta hai, baaki ke liye ek `default` ke saath. `sort-three-numbers` saare 3 numbers ko order me rakhta hai, jisse beech wala bonus me mil jaata hai.

**Interview follow-up.** Agar numbers barabar ho sakte hon, jaise `5 5 9`? Tab beech wala 5 hai, par hamare tests `<` use karte hain, isliye koi test true nahi hota aur code `c` = 9 chhapta hai. Har `<` ko `<=` me badlo aur tests phir bhi chalte hain, kyunki tab 5 5 aur 9 dono se `<=` hai.

**Ek number beech wala hai jab 1 number uske neeche ho aur 1 upar, kisi bhi order me; `a` check karo, phir `b`, `c` ko baaki rehne do, aur 3 numbers ko kabhi `int` me mat jodo.**
