## Samasya

**Farhan ke paas `n` aam hain (0 ≤ n ≤ 10^9) aur har box me `k` aam aate hain (1 ≤ k ≤ 10^6). Chhapo ki use kitne box chahiye, yaani ceil(n / k), sirf poore numbers se.**

```text
Input:  23 6
Output: 4
```

Aakhri box shayad aadha hi bhara ho, par wo bhi ek box hai. Isliye humein **upar** round karna hai, neeche nahi. Lesson ne bilkul isi kaam ke liye poore numbers wala tool diya tha: `(n + k - 1) / k`.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `n` aur `k`. Starter ne inhe pehle hi `int` variables me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Aam nahi to box bhi nahi, isliye jawab 0 hai.
- Kya `k` 0 ho sakta hai? **Nahi.** `k` kam se kam 1 hai, isliye hum kabhi zero se divide nahi karte.
- Kya `n` `k` se chhota ho sakta hai? **Haan.** 6 wale box me 5 aam ke liye bhi 1 box chahiye.
- `n + k - 1` kitna bada ho sakta hai? Zyada se zyada 10^9 + 10^6 − 1 = 1000999999. Sabse bada `int` 2147483647 hai, isliye yahan `int` kaafi hai.

**Output.** Ek poora number: box ki ginti.

**Process.** Box ek ek karke bharo. Har bhara box `k` aam leta hai. Agar end me kuch aam bach jaate hain, to unhe ek aur box chahiye. Humein ye ginti bina loop aur bina decimals ke chahiye.

> **Note:** "Upar round karna" ko **ceil** kehte hain. C, C++ aur Java me poore number wala division `n / k` **floor** deta hai: wo sirf bhare box rakhta hai aur bache hue aam phenk deta hai. Isliye sirf `n / k` kaafi nahi hai.

## Hal tak pahuncho

Chalo kuch cases haath se nikaalte hain.

**Udaharan 1:** `23 6` → `4`

Kyun ye example? Ye pehla sample hai. 3 bhare box 18 aam lete hain, aur 5 bachte hain. Un 5 ko chautha box chahiye. Floor division 23 / 6 = 3 deta hai, jo ek box kam hai.

**Udaharan 2:** `36 12` → `3`

Kyun ye example? Ye doosra sample hai, aur yahan `n` `k` ka exact multiple hai. 3 box bhare hain aur kuch nahi bacha. Jo program "hamesha 1 jodta hai" wo 4 chhaapta hai, ek box zyada.

**Udaharan 3:** `0 6` → `0`

Kyun ye example? Ek bhi aam nahi. Jawab 0 hai, 1 nahi. Formula (0 + 5) / 6 = 0 deta hai, jo sahi hai.

**Udaharan 4:** `1000000000 1000000` → `1000`

Kyun ye example? Ye sabse badi values hain. Formula ke andar ka sum 1000999999 hai, jo abhi bhi `int` me fit hota hai. Ye exact multiple bhi hai, jahan bahut se galat formule fisalte hain.

**Observations.**

- Agar `n` `k` ka multiple hai, to jawab bilkul `n / k` hai.
- Agar nahi hai, to jawab `n / k + 1` hai.
- Yaani jawab is par tika hai ki kuch bacha ya nahi. Humne abhi `if` nahi seekha, isliye humein ek hi formula chahiye jo dono cases me chale.
- Divide se pehle `k − 1` jodna yahi karta hai. 1 ya zyada ka bacha hissa `k` ke agle multiple ke paar dhakel diya jaata hai. 0 bacha ho to sirf `k − 1` aur badhta hai, jo agle multiple tak kabhi nahi pahunchta.

### Brute force

Wahi karo jo Farhan baag me karta hai: ek box kholo, usme `k` aam daalo, aur jab tak khule aam bache hain dohraate raho.

```text
boxes ← 0
packed ← 0
WHILE packed < n:
    boxes ← boxes + 1
    packed ← packed + k
PRINT boxes
```

Is par bharosa karna aasaan hai, par isme loop chahiye, jo S1 me baad me aata hai. `n` = 10^9 aur `k` = 1 par ye 10^9 baar chalega, jo bahut dheema hai. Hum ise sirf chhote tests par checker ki tarah use karte hain.

### Optimal

```text
READ n, k
padded ← n + k − 1
boxes  ← padded / k      (whole-number division)
PRINT boxes
```

Sample par jaancho: padded = 23 + 5 = 28, aur 28 / 6 = 4. Exact case par: padded = 36 + 11 = 47, aur 47 / 12 = 3. Dono sahi hain.

**Ek galat mod.** `n / k + 1`. Ye "bhare box, plus baaki ke liye ek" jaisa dikhta hai. 23 aur 6 ke liye ye sahi hai. Par 36 aur 12 par ye 4 deta hai, aur 0 aam par 1. Ye tab bhi box jod deta hai jab kuch nahi bacha.

**Ek aur galat mod.** `(n + k) / k`. Ye `k − 1` ki jagah `k` jodta hai. Isse har number agle multiple ke paar chala jaata hai, exact multiples bhi. Asal me `(n + k) / k` hamesha `n / k + 1` ke barabar hai, isliye ye unhi tests par fail hota hai.

> **Note:** `ceil((double) n / k)` bhi yahan sahi jawab deta hai, kyunki ye values itni chhoti hain ki `double` exact rehta hai. Par ye wahan decimals le aata hai jahan zaroorat nahi, aur ise `<cmath>` chahiye. Poore numbers wala formula har size par exact hai, bas `n + k − 1` type me fit hona chahiye.

## Code likho

Submit se pehle ye check karo:

- Kya main `k - 1` jodta hoon, `k` ya 1 nahi?
- Kya main poore number wala division use karta hoon (Python me `//`, JavaScript me `Math.floor`)?
- Kya `0 6` 0 deta hai?
- Kya exact multiple, jaise `36 12`, 3 deta hai, 4 nahi?
- Kya sabse bada sum mere type me fit hota hai? Yahan 1000999999 `int` me fit hota hai.

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `23 6` par dry-run karte hain.

[[visual:mango-box-dry-run]]

| Step | n | k | padded | boxes |
|---|---|---|---|---|
| read | 23 | 6 | – | – |
| pad | 23 | 6 | 28 | – |
| divide | 23 | 6 | 28 | 4 |

Phir `4` chhapta hai. Yahi table `36 12` ke liye banao: padded 47 hai, aur 47 / 12 = 3. 11 jodna 48 tak pahunchne ke liye kaafi nahi tha, isliye koi extra box nahi aata.

**Time complexity (samay) kya hai?** O(1). Ek jod, ek division aur ek print, `n` chahe jitna bada ho. Brute force O(n / k) hai, kyunki wo har step me ek box kholta hai.

**Space complexity kya hai?** O(1): 4 chhote `int` boxes.

**Dilchasp observations.**

- Yahi trick bahut se "kitne group" sawaalon ka jawab hai: `n` lines ke liye kitne page, `n` logon ke liye kitne chakkar, `n` page padhne ke liye kitne din.
- Ye trick sirf positive `k` aur non-negative `n` ke liye chalti hai. Negative numbers par poore number wala division alag languages me alag tarah chalta hai.
- Agar `n` 2·10^9 tak ja sakta, to `n + k − 1` 2147483647 paar kar jaata, aur C++ me `long long` aur Java me `long` chahiye hota. Hamesha sabse bada sum check karo, sirf sabse bada input nahi.

**Aam galtiyan.**

- `n / k`, jo bacha hissa bhool jaata hai aur `23 6` par 3 chhaapta hai.
- `n / k + 1`, jo exact multiples aur 0 aam par ek box jod deta hai.
- `(n + k) / k`, wahi galti doosre roop me.
- Box ki ginti ki jagah bache hue aam chhapna.

> **Note:** Ceil formula test karne ke liye hamesha 3 tarah ke `n` try karo: exact multiple, multiple se ek zyada, aur 0. Zyadatar galat formule inme se kam se kam ek par fail hote hain.

**Related problems.** `bus-count-ceil` students aur seats ke liye yahi ceil formula use karta hai. `round-to-nearest-hundred` iska kareebi rishtedaar hai: wo divide se pehle 100 ka aadha jodta hai, isliye upar ki jagah nearest tak round karta hai.

**Interview follow-up.** Aakhri box me kitne aam hain, ye kaise nikaaloge? Bacha hissa `n % k` hai, par jab wo 0 ho aur `n` 0 na ho, to aakhri box `k` aam se bhara hai. Poore numbers ka ek saaf tareeka hai `n - (boxes - 1) * k`, jab `n` kam se kam 1 ho. Phir khud se poochho: jab `n` 0 ho tab kya hona chahiye?

**Poore numbers ke division ko upar round karna ho to pehle `k − 1` jodo aur phir divide karo: ye exact hai, decimals nahi chahiye, aur bhare box wala case bhi sambhaal leta hai.**
