## Samasya

**Har sawaal `n e` ke liye sabse badi side `x` print karo jiske liye `x^e ≤ n` ho, jahan `e` 1, 2 ya 3 hai aur `n` 9223372036854775807 jitna bada ho sakta hai.**

```
Input:
6
10 2
16 2
27 3
26 3
1 3
7 1

Output:
3
4
3
2
1
7
```

10 blocks se side 3 ka square banta hai, jo unme se 9 use karta hai. Side 4 ko 16 chahiye honge. 16 blocks ke saath side 4 ka square theek fit hota hai. 27 blocks se side 3 ka cube banta hai, aur 26 blocks usse 1 kam hain, to unse sirf side 2 ka cube banta hai. 1 block hamesha side 1 hai, aur 7 blocks ki row ki side 7 hai.

Idea ek purana dost hai: answer par binary search. Ye problem is chapter me numbers ki wajah se hai. `n` 2^63 - 1 tak jaata hai, jo signed 64-bit integer ki bilkul aakhri value hai. Us size par bina soche likha binary search 3 alag tareekon se toot jaata hai. Ek product overflow hota hai, ek midpoint overflow hota hai, aur ek `double` round hota hai. Har ek galat jawab ya kabhi na khatam hone wala loop deta hai, aur koi bhi chhote tests par nahi dikhta.

## Samasya samjho

Seedhe code par mat koodo. Pehle pakka karo ki poocha kya gaya hai.

Statement ko hisson me todo:

- **Side `x` ki shape ko `x^e` blocks chahiye.** Row ko `x`, square ko `x · x`, cube ko `x · x · x`.
- **Hame sabse badi fit hone wali side chahiye,** yaani `x^e ≤ n` aur `(x + 1)^e > n`.
- **Har sawaal alag hai.** 1 sawaal se agle tak kuch nahi jaata.
- **Jawab kabhi 0 nahi hota.** `n ≥ 1`, aur side 1 ko sirf 1 block chahiye.

Solution ka shape, use jaanne se pehle:

```
read q -> for each question: find the largest x with x^e <= n, without ever leaving 64 bits -> print all answers
```

> **Note:** C++ me `x^e` power nahi hai. `^` operator bitwise XOR hai, to `3^2` 1 hai. Statement `^` ko maths ke matlab me use karta hai. Code me multiplication likh kar karo, ya behtar, usse bacho, jaisa hum dekhenge.

### Input ke baare me sawaal

- Kitne sawaal? **1 se 10^4 tak.** To har sawaal lagbhag 100 steps le sakta hai, par 10^9 nahi.
- `n` kitna bada? **1 se 9223372036854775807 tak, jo 2^63 - 1 hai.** Ye C++ me `long long` aur Java me `long` me aata hai, bina kuch bache. Sabse bade `n` me 1 bhi jodo to overflow hota hai.
- `e` kya hai? **1, 2 ya 3.** `e = 1` ke liye jawab khud `n` hai. Ye itna aasaan lagta hai ki maayne na rakhe, par yahi case midpoint todta hai, jaisa hum dekhenge.
- Jawab kitna bada? Cube ke liye zyada se zyada 2097151, kyunki 2097152^3 theek 2^63 hai. Square ke liye zyada se zyada 3037000499. Row ke liye jawab `n` hai, to 9223372036854775807 tak. Jawab bhi 64-bit hona chahiye.

### Output ke baare me sawaal

- Kitni lines? **Theek `q`,** har sawaal ki 1 side, input ke order me.
- Kya output unique hai? **Haan.** `x^e` `x` ke saath badhta hai, to theek 1 side sabse badi fit hone wali hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain aur dekhte hain kya hota hai.

**Example 1:** upar wala sample, jawab 3, 4, 3, 2, 1 aur 7.

**Kyun ye example?** Isme perfect square se thoda aage ka square hai (10), ek perfect square (16), ek perfect cube (27) aur usse theek neeche ka number (26). "Theek fit" wale cases check karte hain ki hum `≤` use karte hain, `<` nahi. Case 26 check karta hai ki hum upar round nahi karte. 1 block sabse chhota jawab check karta hai.

**Example 2:**

```
4
999999999999999999 2
9223372036854775807 2
9223372036854775807 3
9223372036854775807 1
```

Jawab 999999999, 3037000499, 2097151 aur 9223372036854775807 hain.

**Kyun ye example?** Ye 3 traps todne ke liye bana hai. 999999999999999999 yaani 10^18 - 1, jo 1000000000 ke square se 1 kam hai. `double` ise rakh nahi sakta aur ise 10^18 par round kar deta hai, to `sqrt` theek 1000000000 lautata hai, jo 1 zyada hai. Sabse bada `n` search ka pehla middle lagbhag 4.6 · 10^18 banata hai, jiska square 64 bits se bahut aage hai. `double` me iska cube root theek 2097152 hai, phir se 1 zyada. Aur `e = 1` ke liye jawab khud `n` hai, to `lo` range ke top tak chadhta hai, jahan `lo + hi` overflow hota hai.

**Example 3:** `n = 1152921504606846975`, `e = 2`.

Jawab 1073741823 hai.

**Kyun ye example?** Ye `n` 2^60 - 1 hai. 1073741824 = 2^30 ka square 2^60 hai, `n` se 1 zyada. `double` me `n` 2^60 ban jaata hai, square root theek 2^30 ban jaata hai, aur cast 1073741824 print karta hai. 2 ki powers floating-point roots ke liye saaf, aasaani se check hone wali galtiyan deti hain.

**Example 4:** `n = 4611686018427387905`, `e = 1`.

Jawab 4611686018427387905 hai.

**Kyun ye example?** Ye 2^62 + 1 hai. Row ka search `n` par khatam hota hai, to `lo` ko 2^62 ke paar chadhna padta hai. Tab `lo + hi` 2^63 - 1 se aage nikal jaata hai. 2^62 tak ke kisi bhi `n` ke saath `lo + hi` 64 bits ke andar rehta hai, to bug chhupa rehta hai. Isiliye `n` ki limit poori 64-bit range hai.

Hum kya notice karte hain?

- **Fit hone wali sides ek prefix banati hain.** Agar `x` fit hai, to `x` se neeche ki har side bhi fit hai, kyunki chhoti shape kam blocks use karti hai. To sides "fit, fit, ..., fit, fit nahi, ..., fit nahi" hain. Hame aakhri "fit" chahiye.
- **Sides ki range bahut badi hai.** Row ke liye jawab lagbhag 9 · 10^18 ho sakta hai, to hum sides ko 1 by 1 nahi chal sakte.
- **Test "kya `x` fit hai?" me hi khatra hai.** Search khud simple hai. Khatra `x^e` aur range ka middle compute karne me hai.

Par pehle ek slow solution banate hain jis par hame poora bharosa ho.

### Brute force

Sides ko 1 se upar ki taraf chalo. Pehli aisi side par ruko jiski agli side fit nahi hoti:

```
x = 1
while (x + 1)^e <= n:
    x = x + 1
print x
```

Ye sahi kyun hai? `x = 1` hamesha fit hai. Loop `x + 1` par tabhi jaata hai jab `x + 1` fit ho, aur theek tab rukta hai jab agli side fit nahi hoti. To `x` aakhri fit hone wali side hai.

Ye kitna fast hai? Ye lagbhag `x` steps leta hai, jahan `x` jawab hai. Cube ke liye ye zyada se zyada 2097151 steps hain, jo theek hai. `n = 2^63 - 1` wale square ke liye ye lagbhag 3 · 10^9 steps hain, aur row ke liye lagbhag 9 · 10^18. Hamare C++ version ne sabse bade `n` wale sirf 1 square sawaal par lagbhag 10 seconds liye, 1 second ki limit ke saamne.

Is walk ko bhi ek safe "fit" test chahiye, wahi jo fast solution use karta hai. Python checker ke roop me hum ek alag brute force likhte hain: squares ke liye `math.isqrt`, aur cubes ke liye ek rounded `float` guess jise exact integer steps se theek kiya jaata hai. Python integers kabhi overflow nahi hote, to ye seedha sahi hai.

### Optimal

Fit hone wali sides ek prefix banati hain, to hum us prefix ka end binary search karte hain.

Hum 2 numbers rakhte hain, `lo` aur `hi`, is promise ke saath: **jawab `[lo, hi]` me hai**. Shuru me `lo = 1`, kyunki side 1 hamesha fit hai, aur `hi = n`, kyunki `n^e ≥ n` aur jawab kabhi `n` se upar nahi. Har step me hum `lo` se strictly upar ek side `mid` try karte hain:

- agar `mid` fit hai, to jawab kam se kam `mid` hai, to `lo = mid`;
- agar fit nahi, to jawab `mid` se neeche hai, to `hi = mid - 1`.

Jab `lo == hi`, range me 1 side hai, aur wahi side jawab hai.

Kyunki `mid` fit hone par hum `lo = mid` set karte hain, `mid` ko **upper** middle hona chahiye, jo `lo < hi` hone par hamesha `lo` se upar hota hai. Lower middle ke saath aur `lo = 4`, `hi = 5` par middle 4 hai. Agar 4 fit hai, to `lo` hamesha 4 rehta hai, aur loop kabhi khatam nahi hota.

Chalo `n = 10`, `e = 2` chalate hain:

| `lo` | `hi` | `mid` | kya `mid` fit hai? | aage |
|---|---|---|---|---|
| 1 | 10 | 6 | 36 > 10, nahi | `hi = 5` |
| 1 | 5 | 3 | 9 ≤ 10, haan | `lo = 3` |
| 3 | 5 | 4 | 16 > 10, nahi | `hi = 3` |
| 3 | 3 | | | jawab 3 |

Aur `n = 27`, `e = 3`. Middles 14, 7 aur 4 hain, aur koi fit nahi: 64 pehle hi 27 se aage hai. Phir `hi = 3`, middle 2 fit hai (8 ≤ 27), aur middle 3 fit hai (27 ≤ 27). Jawab 3 hai.

**Ye sahi kyun hai?** Promise shuru me sach hai. Har step use bachaye rakhta hai: agar `mid` fit hai, to jawab `mid` ya usse bada hai, aur abhi bhi zyada se zyada `hi` hai; agar `mid` fit nahi, to `mid` se upar koi side fit nahi, to jawab zyada se zyada `mid - 1` hai. Har step range ko chhota karta hai, kyunki `lo < mid ≤ hi`. To loop 1 side ke saath khatam hota hai, aur promise kehta hai ki wahi jawab hai.

**Ye kitna fast hai?** Har step range ko lagbhag aadha karta hai, aur range 2^63 se kam sides se shuru hoti hai. To har sawaal par zyada se zyada 63 steps hain, aur saare 10^4 sawaalon par 6.3 · 10^5 steps.

Ye algorithm hai. Ab 3 traps, har ek apne safe form ke saath.

### Trap 1: product overflow hota hai

Natural test `mid * mid <= n` hai. Example 2 ka pehla sawaal lo, `n = 999999999999999999`. Pehla middle 500000000000000000 hai. Uska square 2.5 · 10^35 hai, par 64-bit integer sirf lagbhag 9.2 · 10^18 tak rakhta hai. Java me product wrap hokar koi bematlab value ban jaata hai. C++ me ye undefined behaviour hai, aur practice me ye bhi wrap hota hai. Phir search galat moves karta hai. Hamara Java version 999999999 ki jagah 52636401108727944 par khatam hua.

`long long` yahan nahi bachata. Variables pehle se 64-bit hain. Sachchi value bas 64 bits me nahi aati.

**Safe form: multiply ki jagah divide karo.** Positive integers `x` aur `n` ke liye, jahan `/` ka matlab neeche round karne wala integer division hai:

```
x * x <= n       exactly when   x <= n / x
x * x * x <= n   exactly when   x <= n / x / x
```

Pehli line sach kyun hai? Agar `x ≤ n / x`, to dono taraf `x` se multiply karo: `x · x ≤ x · (n / x) ≤ n`, kyunki neeche round karna `n / x` ko sirf chhota karta hai. Doosri disha me, agar `x · x ≤ n`, to real numbers ki tarah `x ≤ n / x`. `x` ek poora number hai, aur real `n / x` se upar na jaane wala sabse bada poora number neeche round kiya `n / x` hai, to integer division ke liye bhi `x ≤ n / x` sach hai. Cube ke liye wahi rule do baar lagao: `x^3 ≤ n` ka matlab `x^2 ≤ n / x`, jiska matlab `x ≤ (n / x) / x`. Division kabhi number ko bada nahi karta, to kuch bhi overflow nahi ho sakta.

Chalo ise khatarnak middle par check karte hain. `mid = 500000000000000000` aur `n = 999999999999999999` ke liye `n / mid` 1 hai, aur 500000000000000000 ≤ 1 galat hai. To `mid` fit nahi, jo sahi hai.

3 aur safe forms hain, aur har ek jaanna achha hai:

- **Pehle `hi` ko bound karo.** Square ke liye jawab zyada se zyada 3037000499 hai, aur uska square 64 bits me aata hai. To `hi = min(n, 3037000499)` ke saath product `mid * mid` kabhi overflow nahi hota. Cube ke liye 2097151 use karo. Ye chalta hai, par bound bilkul sahi hona chahiye, aur bound har problem ke saath badalta hai.
- **C++ me ek wider type.** `(__int128)mid * mid <= n` product ko 128 bits me compute karta hai. GCC aur Clang me ye hai; MSVC me nahi.
- **Java me checked product.** `Math.multiplyExact(mid, mid)` overflow par wrap karne ki jagah `ArithmeticException` throw karta hai. Tum use catch karke "fit nahi" maan lete ho. Ye saaf hai, par agar baar baar throw ho to slow hai.

> **Note:** Comparison me overflow sabse buri kism ka bug hai. Program crash nahi hota. Wo bas galat numbers compare karta hai aur chalta rehta hai, to jawab sirf sabse bade tests par galat hota hai.

### Trap 2: midpoint overflow hota hai

Textbook middle `(lo + hi) / 2` hai, ya upper middle ke liye `(lo + hi + 1) / 2`. Dono pehle `lo + hi` banate hain. Jab dono bade hon, wo sum 2^63 - 1 se aage nikal jaata hai.

Square ya cube ke liye `lo` chhota rehta hai, lagbhag 3 · 10^9 se neeche, to `lo + hi` fit hota hai. Par row ke liye, `e = 1`, jawab `n` hai, aur search ko `lo` ko uske paas tak dhakelna padta hai. `n = 9223372036854775807` lo. Bilkul pehle step par `lo + hi + 1` 2^63 + 1 hai. Wo wrap hokar -9223372036854775807 banta hai, aur middle -4611686018427387903 ban jaata hai. Negative middle zyada se zyada `n` hai, to wo "fit" hai, aur `lo` negative ban jaata hai. Wahan se `lo` ek positive aur ek negative number ke beech koodta hai, dono taraf se lagbhag 3.07 · 10^18 ke paas aata hai, par kabhi `hi` se nahi milta. Loop kabhi khatam nahi hota. Hamara Java version time limit tak chalta raha.

**Safe form:** `lo + (hi - lo + 1) / 2`. Yahan `hi - lo + 1` zyada se zyada `n` hai, kyunki `lo ≥ 1`, aur iska aadha `lo` me jodne se zyada se zyada `hi` milta hai. Koi step `hi` ke paar nahi ja sakta, to koi step overflow nahi kar sakta. Lower middle ke liye `lo + (hi - lo) / 2` likho.

Java me non-negative values ke liye ek aur safe form hai: `(lo + hi) >>> 1`. Sum wrap hokar sign bit me ja sakta hai, par `>>>` left se 0 andar shift karta hai, to wo 64 bits ko unsigned number ki tarah padhta hai. Isse sahi middle milta hai. C++ me `>>>` nahi hai, to wahan subtraction wala form use karo.

> **Note:** Midpoint bug saalon tak ek mashhoor library ke binary search me baitha raha, 2^30 se zyada elements wale arrays par. Ye tabhi dikhta hai jab range ke dono end bade hon, aur theek tabhi tests haath se likhna sabse mushkil hota hai.

### Trap 3: `double` me root

Search hi kyun karein? `sqrt(n)` aur `cbrt(n)` maujood hain. Problem type ki hai. `double` ke paas apne digits ke liye 53 bits hain, aur `n` ke paas 63 tak. To bada `n` root lene se **pehle** round ho jaata hai.

- `n = 999999999999999999` `double` me theek 10^18 ban jaata hai. Uska square root theek 1000000000 hai. Cast 1000000000 print karta hai, aur sahi jawab 999999999 hai.
- `n = 2^60 - 1` 2^60 ban jaata hai, aur `sqrt` theek 2^30 = 1073741824 deta hai, phir se 1 zyada.
- `n = 2^63 - 1` 2^63 ban jaata hai, aur `cbrt` theek 2097152 deta hai, 1 zyada.

Galtiyan hamesha perfect powers ke paas hoti hain, aur hamesha 1 ki. Isliye kuch random tests me inhe miss karna aasaan hai.

**Safe form:** `double` ko sirf guess ki tarah use karo, phir guess ko exact integer steps se theek karo:

```
x = (long long) sqrtl(n)          // a guess, maybe off by 1
while (x > 0 && x > n / x) x--;   // too big: step down
while (x + 1 <= n / (x + 1)) x++; // too small: step up
```

2 loops safe division test use karte hain, to exact hain, aur zyada se zyada ek do baar chalte hain. Ye fast aur sahi hai, par isme 3 lines hain jinhe chupke se galat karna aasaan hai. Safe forms wale binary search par bharosa karna zyada aasaan hai.

> **Note:** x86 Linux par C++ ke `long double` me digits ke 64 bits hote hain, to `sqrtl` 63-bit numbers ke liye aksar exact hota hai. Par `long double` ka size compiler aur machine par depend karta hai, aur Java me aisa kuch nahi. Fix-up loops ke bina is par mat tiko.

### C++ aur Java me safe search

Ye core hai, dono languages me same, bas types ke naam alag:

```cpp
long long side(long long n, int e) {
    long long lo = 1, hi = n;
    while (lo < hi) {
        long long mid = lo + (hi - lo + 1) / 2;
        bool fits = mid <= (e == 1 ? n : e == 2 ? n / mid : n / mid / mid);
        if (fits) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}
```

Java me `long` `long long` ki jagah leta hai aur `boolean` `bool` ki. Input `Long.parseLong` se padho, jo 9223372036854775807 ko exact padhta hai. `Integer.parseInt` us par `NumberFormatException` throw karega. C++ me `long long` me `cin >> n` bhi use exact padhta hai.

JavaScript me `Number` sirf 2^53 tak exact hai, lagbhag 9 · 10^15. `Number("999999999999999999")` 1000000000000000000 deta hai, `double` jaisi hi rounding. To har `n` ko `BigInt(...)` se padho aur poora search `BigInt` me karo. `BigInt` kabhi overflow nahi hota, aur positive values ke liye uska division neeche round karta hai, to wahi safe forms chalte hain. Python integers bhi kabhi overflow nahi hote, par wahan bhi hum wahi forms rakhte hain, taaki code baaki languages se line by line match kare.

### Apne machine par search ko test karna

Yahan random tests kamzor hain. 1 aur 2^63 - 1 ke beech ka random `n` lagbhag kabhi perfect square ke bagal me nahi hota, to `double` root use pass kar deta hai. Aur wo 2^62 se upar sirf aadhe time hota hai, aur `e = 1` ke saath uska sirf ek tihaai. To mushkil cases jaan boojh kar banao. 3 chhoti aadatein saare 3 traps pakadti hain.

**Type ke edges test karo.** Hamesha wo sabse badi value chalao jo type rakh sakta hai, har shape ke saath. Is problem ke liye ye har ek ki 1 line hai: `9223372036854775807 1`, `9223372036854775807 2` aur `9223372036854775807 3`. Ye ek input overflow hone wala product aur overflow hone wala middle dono pakadta hai.

**Perfect powers ke aas paas test karo.** Kuch bade `x` ke liye `x^e - 1`, `x^e` aur `x^e + 1` print karo, Python me compute karke, jahan kuch overflow nahi hota. Jawab `x - 1`, `x` aur `x` hone chahiye. Rounded root 3 me se pehle par fail hota hai.

**Ek exact checker se compare karo.** Python ka `math.isqrt` kisi bhi size ke liye exact hai. Apna program aur checker kuch hazaar aise numbers par chalao aur pehle fark par ruko:

```
for i in $(seq 1 300); do
    python3 gen.py $i > in.txt
    ./main < in.txt > a.txt
    python3 brute.py < in.txt > b.txt
    cmp -s a.txt b.txt || { echo "differs on seed $i"; break; }
done
```

Agar tumhara search kisi input par kabhi khatam nahi hota, to stress loop bhi wahin rukta hai, aur wahi seed tumhara test case hai.

### Lalchane wale galat raaste

**Galat raasta 1: `hi = n` ke saath `mid * mid <= n`.** Ye likhne ki sabse natural line hai, aur har chhota test pass karti hai.

**Lekin ye galat jawab deta hai!** `n = 999999999999999999` ke liye pehla middle 5 · 10^17 hai, aur uska square wrap ho jaata hai. Search 999999999 ki jagah 52636401108727944 par khatam hota hai.

**Galat raasta 2: `(lo + hi + 1) / 2` ke saath safe test.** Lagta hai sirf test khatarnak tha. Par `e = 1` aur `n = 2^63 - 1` ke liye `lo + hi + 1` wrap hota hai, middle negative ho jaata hai, aur loop kabhi khatam nahi hota. `e = 1` ke saath 2^62 se upar ka koi bhi `n` yahi karta hai.

**Galat raasta 3: `(long long) sqrt((double) n)` aur `cbrt`.** Koi search nahi, 1 line. Ye `n = 10^18 - 1` ke liye 1000000000 print karta hai, aur `2^63 - 1` ke cube root ke liye 2097152.

**Galat raasta 4: sides ko 1 by 1 chalna.** Sahi hai, par sabse bade `n` wale 1 square sawaal ke liye lagbhag 3 · 10^9 steps, aur row ke liye 9 · 10^18.

**Galat raasta 5: `pow(mid, e) <= n`.** `pow` `double` me kaam karta hai, to isme trap 3 wali rounding hai. Aur C++ me `mid^e` XOR hai, jo compile hota hai aur bakwaas deta hai.

**Galat raasta 6: exclusive end ki tarah `hi = n + 1`.** `n = 2^63 - 1` ke liye `n + 1` khud overflow hokar sabse negative number ban jaata hai, loop `while (lo < hi)` kabhi nahi chalta, aur program ek chhoti galat side print karta hai.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `n`, `lo`, `hi`, `mid` aur jawab sab 64-bit hain?
- Kya middle `lo + (hi - lo + 1) / 2` hai, bina `lo + hi` ka upper middle?
- Kya test divide karta hai, aur kabhi multiply nahi?
- Kya `mid` fit hone par `lo = mid` hai, aur fit na hone par `hi = mid - 1`?
- Kya `n` Java me `Long.parseLong` se aur JavaScript me `BigInt` se padha gaya hai?
- Kya saare jawab aakhir me ek baar print hote hain?

[[code-tabs]]

C++ aur Java code line by line match karte hain: `lo = 1` aur `hi = n` wala ek `side` function, safe middle, division test, aur ek `main` jo `q` aur sawaal padhta hai aur saare jawab ek baar print karta hai. C++ jawab ek `string` me jodta hai, aur Java ek `StringBuilder` me. Python apne integers par wahi search karta hai. JavaScript use `BigInt` me karta hai. C `scanf("%lld")` se padhta hai aur 1 buffer me likhta hai.

## Jaancho aur seekho

Chalo Python reference ko 2 chhote sawaalon par chalate hain, square ke liye 10 blocks aur cube ke liye 27 blocks, aur range ko chhota hote dekhte hain.

[[visual:side-search-dry-run]]

10 blocks ke liye search 6 try karta hai, jo fit nahi, phir 3, jo fit hai, phir 4, jo fit nahi. Range 3 par band hoti hai. 27 blocks ke liye wo 14, 7 aur 4 try karta hai, jo sab bahut bade hain, phir 2 aur 3, jo dono fit hain. Range phir se 3 par band hoti hai. Har frame me test ek division hai, to search ki koi value `n` se badi nahi hoti.

**Time complexity:** O(q · log n), har sawaal par zyada se zyada 63 steps, to kul lagbhag 6.3 · 10^5 steps. 1 by 1 walk har sawaal par O(answer) hai, 9 · 10^18 steps tak.

**Space complexity:** har sawaal par O(1), aur output.

Dilchasp baatein:

- **"Jawab ek prefix hai" hi poori wajah hai ki binary search chalta hai.** Pehle monotone haan/nahi sawaal dhoondho, phir search mechanical hai.
- **Har value ko range ke ends ke beech rakho.** `lo + (hi - lo + 1) / 2` aur `n / mid` kabhi `n` se bada number nahi banate. 64 bits ke andar rehne ka yahi general rule hai.
- **Ek trivial case khatarnak wala ho sakta hai.** `e = 1` ka jawab saaf hai, phir bhi yahi akeli shape hai jo `lo` ko itna upar le jaati hai ki middle overflow ho.
- **Floating point aur bade integers saath nahi chalte.** 2^53 ke upar `double` input ko bhi exact store nahi kar sakta.

Humne ise kaise test kiya:

- `math.isqrt` aur exact cube fix-ups wale brute force ne har test check kiya.
- Sabse bada `n`, 2^63 - 1, saari 3 shapes ke saath, overflow hone wala product aur overflow hone wala middle pakadta hai.
- 2^62 se thoda upar aur top ke paas `n` wali rows textbook middle ko kabhi na khatam hone wale loop me daalti hain.
- Perfect squares aur cubes, har ek apne 1 neeche aur 1 upar wale padosiyon ke saath, top ke paas aur 10^18 aur 2^60 ke paas, `double` root aur `≤` ki jagah likhe kisi `<` ko pakadte hain.
- Top se neeche ki aakhri 10^6 values me `n` wale 10^4 sawaal 1 by 1 walk ka time khatam kar dete hain.
- Chhote random tests har shape ko checker se compare karte hain.

Aam galtiyan:

- Bade `hi` ke saath `mid * mid <= n` ya `mid * mid * mid <= n`.
- `(lo + hi) / 2` jab dono ends 2^63 ke paas ho sakte hain.
- Sabse bade `n` ke liye `hi = n + 1`.
- `double` par `sqrt`, `cbrt` ya `pow`, bina fix-up ke.
- C++ me `x^e`, jo XOR hai.
- `lo = mid` ke saath lower middle, jo 2 ki range par hamesha loop karta hai.
- `n` ke liye Java me `Integer.parseInt`, ya JavaScript me `Number`.

Is chapter ke related problems: `product-limit-check` (product ko compute kiye bina tay karna ki wo limit ke paar jaata hai ya nahi) aur `epsilon-price-match` (aisi values compare karna jo `double` sirf lagbhag store karta hai).

Interview follow-ups:

- **Agar `e` 1 se 63 tak koi bhi number ho sake to?** Test ban jaata hai "`n` ko `mid` se `e - 1` baar divide karo, aur bache hue se `mid` compare karo". Quotient 0 hote hi jaldi ruk jao. Search wahi hai, har sawaal par zyada se zyada 63 · 63 divisions.
- **Agar hame sabse chhota `x` chahiye jiske liye `x^e ≥ n` ho to?** Sabse bada `y` dhoondho jiske liye `y^e ≤ n`. Agar `y^e == n`, to jawab `y` hai; warna `y + 1`. `y^e == n` ko wahi divisions se check karo: `n % y == 0`, aur aage.
- **Agar `n` unsigned hota, 2^64 - 1 tak, to?** C++ me `unsigned long long` use karo. Java me unsigned `long` nahi hai, par `Long.divideUnsigned` aur `Long.compareUnsigned` ek `long` ko unsigned ki tarah padhte hain.
- **Har jagah bas `__int128` kyun nahi?** Ye GCC ke saath C++ me chalta hai, par ye standard C++ nahi, aur Java me madad nahi karta. Division wala form har language me chalta hai.

**Revision card:** side ko `[1, n]` me binary search karo, kyunki fit hone wali sides ek prefix banati hain; middle `lo + (hi - lo + 1) / 2` hai aur fit par `lo = mid`, kabhi `(lo + hi + 1) / 2` nahi, kyunki `e = 1` ke liye `lo` `n` ke paas chadhta hai; test `mid ≤ n / mid` ya `mid ≤ n / mid / mid` hai, kabhi `mid * mid` nahi, kyunki pehla middle lagbhag `n / 2` hai; `double` par `sqrt` ya `cbrt` nahi, kyunki 10^18 - 1 round hokar 10^18 banta hai; C++ me `^` XOR hai; JavaScript me `BigInt`; O(q · log n).

**Jo bhi number banao use 1 aur `n` ke beech rakho: multiply ki jagah divide karo, dono ends ki jagah gap ka aadha jodo, aur binary search 2^63 - 1 tak sahi rehta hai.**
