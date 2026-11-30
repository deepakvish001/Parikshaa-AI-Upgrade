## Samasya

**`n` diya hai, `n!` (yaani 1 × 2 × 3 × … × `n`) modulo 1000000007 chhapo. Definition se 0! = 1.**

```text
Input:  13
Output: 227020758
```

Factorial itni tezi se badhta hai ki koi type use nahi rakh sakta: 21! pehle hi 64-bit number ke liye bahut bada hai, aur yahan `n` 1000000 ho sakta hai. Isliye humein factorial khud nahi chahiye, sirf 1000000007 se divide karne par uska remainder. Loop aasaan hissa hai. Asli skill hai accumulator ko **har** round chhota rakhna, taaki koi multiplication kabhi overflow na kare.

## Samasya samjho

**Input.** Ek poora number `n`, jahan 0 ≤ n ≤ 1000000. Starter ne use pehle se padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** 0! definition se 1 hai, isliye `1` chhapo.
- "Modulo 1000000007" ka matlab kya hai? Matlab 1000000007 se divide karne ke baad bacha remainder. Jaise, 13! = 6227020800, aur 6227020800 % 1000000007 = 227020758.
- Ye ajeeb number kyun? 1000000007 ek prime hai jo `int` me aa jaata hai. Contests ise use karte hain taaki jawab chhote aur check karne layak rahein.
- Jawab kitna bada hai? Hamesha 0 aur 1000000006 ke beech. Par `%` se **pehle** ka product 1000000007 × 1000000 ke paas, lagbhag 10^15, ho sakta hai.

**Output.** Ek poora number: `n!` % 1000000007.

**Process.** Product 1 se shuru karo. 1, 2, 3, … `n` tak se multiply karo, aur har multiplication ke baad `% 1000000007` lo.

> **Note:** Jo niyam ise chalata hai wo hai: (a × b) % m = ((a % m) × b) % m. Isliye tum remainder kisi bhi step par, jitni baar chaho, le sakte ho, aur aakhri remainder nahi badalta.

## Hal tak pahuncho

Chalo Shagufta ke shaadi hall ke guest counts haath se chalate hain. Ek chalta hua product rakho aur uska size dekho.

**Udaharan 1:** `5` → `120`

Kyun ye example? Ye pehla sample hai. Product 1, 2, 6, 24, 120 chalta hai. Ye sab 1000000007 se chhote hain, isliye yahan `%` kuch nahi badalta.

**Udaharan 2:** `13` → `227020758`

Kyun ye example? Ye doosra sample hai, aur pehla jisme `%` maayne rakhta hai. 12! = 479001600 abhi bhi aata hai, par 479001600 × 13 = 6227020800 1000000007 se bada hai, aur 2147483647, sabse bade `int`, se bhi bada. Remainder 227020758 hai.

**Udaharan 3:** `0` → `1`

Kyun ye example? Loop zero baar chalta hai, isliye jawab bas product ki shuruaati value hai. Isiliye product 1 se shuru hona chahiye, 0 se nahi.

**Udaharan 4:** `25` → `440732388`

Kyun ye example? 25! me 26 digits hain. Loop ke andar `%` ke bina 64-bit product bhi 20! ke baad wrap ho jaata hai, aur aakhri `%` ek galat number ka liya jaata hai.

**Observations.**

- Product 1 se shuru hota hai, wo value jo product ko nahi badalti. Sum isi wajah se 0 se shuru hota hai.
- Har `%` ke baad product 1000000007 se neeche hai. `i` se guna, jo zyada se zyada 1000000 hai, wo lagbhag 10^15 se neeche rehta hai. Ye 64 bits me aaram se aata hai.
- 32 bits me nahi aata: pehle hi 479001600 × 13 `int` ko overflow karta hai.
- Loop counter `i` 1 se `n` tak chalta hai, isliye body bilkul `n` baar chalti hai.

### Brute force

Pehle poora exact factorial nikaalo, phir ek baar remainder lo:

```text
full ← 1
i ← 2
WHILE i ≤ n:
    full ← full × i
    i ← i + 1
PRINT full % 1000000007
```

Python me ye sahi hai, kyunki Python integers bina limit ke badh sakte hain. Isse ye chhote `n` ke liye accha checker banta hai. Par number bahut bada ho jaata hai: 1000000! me 5 million se zyada digits hain, aur aise numbers ko multiply karna bahut dheema hai. C, C++ aur Java me ye seedha galat hai, kyunki `full` 20! ke baad overflow karta hai.

### Optimal

```text
READ n
ans ← 1
i ← 1
WHILE i ≤ n:
    ans ← (ans × i) % 1000000007
    i ← i + 1
PRINT ans
```

Loop ke 3 hisse saaf hain: `i` 1 se shuru hota hai, condition `i ≤ n` hai, aur change `i ← i + 1` hai. Accumulator `ans` usi line me chhota kiya jaata hai jisme wo badhta hai, isliye wo kabhi bada nahi hota.

**Ek galat mod: `%` sirf end me.** Sab kuch pehle multiply karke ek baar remainder lena lalchaata hai, jaise brute force karta hai. 64-bit `long` me 21! = 51090942171709440000 nahi aata. Product chupchaap wrap ho jaata hai, aur aakhri `%` galat number deta hai. 25 ke liye ye 440732388 ke alawa kuch chhapta hai, aur koi error message chetaavni nahi deta.

**Ek aur galat mod: `int` product.** `int ans` aur `ans = ans * i % 1000000007` likhna safe lagta hai, kyunki `%` wahin hai. Par `ans * i` `%` se **pehle** nikalta hai, aur `int` me. 13 ke liye ye 479001600 × 13 hai, jo overflow karta hai, isliye sample bhi fail hota hai.

> **Note:** `%` tumhe tabhi bachata hai jab usse pehle ka multiplication fit ho. `%` se **pehle** wale expression ki sabse badi value check karo, baad wali nahi.

## Code likho

Submit se pehle ye check karo:

- Kya `ans` 1 se shuru hota hai, 0 se nahi?
- Kya `ans` `long long` (C, C++) ya `long` (Java) hai?
- Kya `%` loop ke andar hai, multiplication wali line me hi?
- Kya loop `i` = 1 se `n` tak, `i ≤ n` ke saath, chalta hai?
- `n` = 0 ke liye kya tum `1` chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `5`, par dry-run karte hain.

[[visual:factorial-dry-run]]

| Round | i | baad me ans | kya hota hai |
|---|---|---|---|
| 1 | 1 | 1 | 1 × 1 = 1 |
| 2 | 2 | 2 | 1 × 2 = 2 |
| 3 | 3 | 6 | 2 × 3 = 6 |
| 4 | 4 | 24 | 6 × 4 = 24 |
| 5 | 5 | 120 | 24 × 5 = 120 |
| ruko | 6 | 120 | 6 ≤ 5 false hai; `120` chhapo |

Yahan kisi `%` ne kuch nahi badla. 13 ke liye 13th round pehla hai jahan wo badalta hai: 479001600 × 13 = 6227020800 227020758 ban jaata hai.

**Time complexity (samay) kya hai?** O(n): har round ek multiplication aur ek `%`, zyada se zyada 1000000 rounds. Space O(1) hai. Brute force me bhi `n` rounds hain, par har ek bahut bade number ko multiply karta hai, isliye wo kahin zyada dheema hai.

**Dilchasp observations.**

- JavaScript me yahan saada `Number` kaafi hai, kyunki `ans × i` 2^53 se neeche rehta hai. Agar `n` bada ho sakta, to tumhe `BigInt` ya smart multiplication chahiye hota.
- `n` ≥ 1000000007 ke liye jawab 0 hota, kyunki product me 1000000007 khud hota. Hamara `n` usse bahut neeche hai, isliye jawab kabhi 0 nahi hota.
- Yahi "har round chhota karo" idea sums ke liye bhi chalta hai: `(a + b) % m` har jod ke baad liya ja sakta hai.

**Aam galtiyan.**

- Product 0 se shuru karna, jisse har jawab 0 aata hai.
- `%` sirf end me lena, jab product pehle hi overflow ho chuka ho.
- `ans` ke liye `int` use karna, jisse `ans * i` `%` se pehle overflow karta hai.
- `while (i < n)` loop chalana, jo 1 round pehle rukta hai aur (`n` − 1)! chhapta hai.
- `i++` bhool jaana, jo hamesha chalta rehta hai.

> **Note:** Overflow koi error nahi deta. Program chalta hai, poore bharose se galat number chhapta hai, aur judge Wrong Answer kehta hai. Jab bhi product ya sum badh sakta ho, sabse bada input dheeme checker se test karo.

**Related problems.** `digits-last-to-first` ek aur loop hai jisme 64-bit variables chahiye. `collatz-steps` ek aisa loop hai jiske rounds ka andaza lagana mushkil hai, is wale ke ulta jisme bilkul `n` rounds hain.

**Interview follow-up.** Bahut saare sawaalon ka jawab kaise doge, jaise 100000 alag `n` ke liye 0! se 1000000! tak? Har ek ko phir se nikaalna bahut dheema hai. Baad me, arrays ke saath, tum ek baar table bhar sakte ho, jahan `fact[i] = fact[i − 1] × i % 1000000007`, aur phir har sawaal ka jawab turant de sakte ho.

**Product 1 se shuru karo, use 64 bits me rakho, aur har ek multiplication ke baad `% 1000000007` lo.**
