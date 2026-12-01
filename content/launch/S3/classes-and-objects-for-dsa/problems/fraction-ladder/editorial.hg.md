## Samasya

**Tanker `i` ka salt level a / b milligram per litre hai. Tanker numbers sabse kam level se sabse zyada tak print karo, aur barabar levels unke number ke order me.**

```
Input:
5
1 2
3 4
0 7
2 4
5 3

Output:
3 1 4 2 5
```

Levels 1/2, 3/4, 0, 2/4 aur 5/3 hain. Tanker 3 me namak nahi tha, isliye wo pehla hai. Tankers 1 aur 4 ka level same hai, kyunki 2/4 bas 1/2 ko doosre tareeke se likhna hai. Unke numbers faisla karte hain: 1 pehle, 4 baad me. Phir 3/4 aur 5/3 aate hain.

## Samasya samjho

Turant hal par mat koodo. Ye "bhaag do aur sort karo" jaisa lagta hai, aur yahi jaal hai. Chalo dheere padhte hain aur pehle sawaal poochhte hain.

> **Note:** Interview me jab samasya kahe "a / b se sort karo", turant poochho: "2 alag values kitni paas ho sakti hain?" Jawab tay karta hai ki floating point numbers safe hain ya nahi. Yahan wo safe nahi hain.

Statement ko tod kar dekho:

- **Ek tanker ki 3 cheezein hain: `a`, `b` aur uska number.** Output number print karta hai. Order `a` aur `b` par tikta hai. Teeno, yani 3 saath chalni chahiye.
- **Level ek fraction hai, a / b.** Ye whole number nahi. 1/2 matlab 0.5 aur 5/3 matlab 1.666…
- **Barabar levels ho sakte hain.** 1/2 aur 2/4 same level hain, bhale numbers alag hon.
- **Ties tanker number se.** Chhota number pehle aata hai.

Hal pata nahi, par dhaancha pata hai:

```
read n tankers -> sort them by a / b, ties by number -> print the numbers
```

### Input ke sawaal

- Kitne tankers? **1 se 10^5 tak.**
- `a` aur `b` kitne bade? **10^9 tak.** Dono 32-bit `int` me aa jaate hain, jo 2147483647 tak jaata hai.
- Kya `a` 0 ho sakta hai? **Haan.** Tab level 0 hai, sabse kam.
- Kya `b` 0 ho sakta hai? **Nahi.** b ≥ 1, to hum kabhi zero se bhaag nahi dete, aur har level maujood hai.
- Kya 2 tankers barabar ho sakte hain? **Haan.** Dono output me rehte hain.
- Kya level 1 se upar ho sakta hai? **Haan.** a, b se bada ho sakta hai. Sabse uncha level 10^9 / 1 = 10^9 hai.

### Output ke sawaal

- Kya order unique hai? **Haan.** Alag levels size se order hote hain, aur barabar levels number se.
- 2 alag levels kitne paas ho sakte hain? Chalo andaaza lagao. 10^9 ke paas wale denominators ke saath levels lagbhag 1 / (10^9 · 10^9) = 10^-18 se alag ho sakte hain. Ise baad me exact karenge. Ye number yaad rakho.

Ab khatra pata hai. Values ek fraction ke chhote se hisse se alag hain. Chalo unhe exact compare karne ka tareeka dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhoti lists haath se order karte hain.

**Example 1:** `1/2, 3/4, 0/7, 2/4, 5/3` → tankers `3 1 4 2 5`.

**Kyun ye example?** Isme zero level hai, ek hi level ke 2 roopon ke beech tie hai, aur 1 se upar ka level hai. Statement ka har rule ek baar kaam aata hai.

**Example 2:** `999999999/1000000000, 999999998/999999999, 1/1` → tankers `2 1 3`.

**Kyun ye example?** Pehle 2 levels lagbhag same hain. Dono lagbhag 0.999999999 hain. Sirf exact arithmetic bata sakta hai ki kaunsa chhota hai.

**Example 3:** `1000000000/999999999, 1000000000/1000000000, 0/1000000000` → tankers `3 2 1`.

**Kyun ye example?** Saare numbers range ke upar ke paas hain. Inme se kisi bhi 2 ka product lagbhag 10^18 hai. Ye example hamare types ka size jaanchta hai.

Haath se 2 fractions kaise compare karte hain? School me 2 tareeke seekhe the. Ek hai unhe decimals me badalna. Doosra hai unhe **common denominator** par laana. Chalo 2/3 aur 3/5 lete hain. Denominator 15 ke saath ye 10/15 aur 9/15 ban jaate hain. Ab upar wale compare karo: 10 > 9, to 2/3 > 3/5.

Dekho 10 aur 9 kahan se aaye. 10 = 2 · 5 aur 9 = 3 · 3. Humhe 15 ki zaroorat hi nahi thi. Humhe sirf 2 **cross products** chahiye the.

Observations:

- a / b ko c / d se compare karne ke liye a · d ko c · b se compare karo.
- Isme sirf whole numbers ka guna hai. Kuch round nahi hota.
- Barabar levels barabar cross products dete hain. 1/2 aur 2/4 ke liye: 1 · 4 = 4 aur 2 · 2 = 4.

### Brute force

Pehle speed ki fikar kiye bina ek seedha sahi tareeka dhoondhte hain. Seedhi par tanker ki jagah un tankers ki ginti hai jo usse pehle aane chahiye. To har tanker ke liye hum unhe ginte hain:

```
for each tanker i:
    count = 0
    for each other tanker j:
        if j comes before i:      # a_j * b_i < a_i * b_j, or equal and j < i
            count = count + 1
    the place of tanker i is count
```

Har tanker ki jagah alag hai, isliye ye seedhi ko bilkul sahi bharta hai. Ye sahi hai, aur is par bharosa aasaan hai. Par ye har pair compare karta hai: n = 10^5 par lagbhag n · n = 10^10 comparisons. Ye 1 second ki seema se bahut zyada hai.

> **Note:** "Gino ki mujhse pehle kitne aate hain" apne aap me kaam ka idea hai. Ye 1 item ka rank O(n) me deta hai. Ye tabhi dheema hai jab har item ke liye karo.

Brute force chhote tests par checker ki tarah kaam aata rehta hai.

### Optimal

Humhe library sort chahiye, jo n = 10^5 par lagbhag n · log2(n) ≈ 1.7 · 10^6 comparisons karta hai. Iske liye tanker ko **1 value** banna hoga jise sort move aur compare kar sake.

**Type.** Ek tanker hai `a`, `b` aur uska number `id`. C++ me hum `struct Frac` likhte hain. Java me `record Frac(long a, long b, int id)` theek baithta hai: padhne ke baad data kabhi nahi badalta, aur record hamare liye constructor likh deta hai.

`a` aur `b` ke liye `int` ki jagah `long` kyun, jab wo `int` me aa jaate hain? Unke saath hum jo karenge uski wajah se. Pehle compare rule dekhte hain.

**Compare rule, aur wo sahi kyun hai.** Humhe jaanna hai ki kya a / b < c / d. `b` aur `d` dono positive hain. Inequality ke dono taraf positive number se guna karne par uski disha nahi badalti. Dono taraf b · d se guna karo:

```
a / b < c / d
a * d < c * b      (multiplied by b * d > 0)
```

To levels bilkul waise compare hote hain jaise cross products. "Barabar" ke liye bhi yahi sach hai: a / b = c / d theek tab jab a · d = c · b.

C++ me ye `operator<` banta hai:

```cpp
bool operator<(const Frac& o) const {
    long long left = a * o.b, right = o.a * b;
    if (left != right) return left < right;
    return id < o.id;          // equal levels: smaller number first
}
```

Java me ye `compareTo` banta hai, products ke liye `Long.compare` aur numbers ke liye `Integer.compare` ke saath.

**Products kitne bade hote hain?** `a` aur `d` har ek zyada se zyada 10^9 hain. To a · d zyada se zyada 10^18 hai. Signed 64-bit type 2^63 − 1 ≈ 9.2 · 10^18 tak rakhta hai. To `long long` aur `long` har product aaram se rakhte hain. 32-bit `int` nahi rakhta. Uski seema lagbhag 2.1 · 10^9 hai.

Isse `long` wale sawaal ka jawab milta hai. Agar fields `int` hote, to `a * o.b` `int` me compute hota, bhale result `long` me rakhte. Java aur C++ me product ka type uske operands ka type hota hai. Fields ko `long` banane se har product 64-bit ho jaata hai, bina koi cast bhoolne ke khatre ke. C++ me reference yahi `long long` fields se karta hai.

Chalo Example 2 par rule jaanchte hain. Kya 999999998/999999999, 999999999/1000000000 se neeche hai?

```
left  = 999999998 * 1000000000 = 999999998000000000
right = 999999999 * 999999999  = 999999998000000001
```

left < right, theek 1 se. To tanker 2 saaf hai, bas zara sa. Seedhi 2, 1 se shuru hoti hai.

Chalo Example 1 par bhi rule chalate hain, tanker 1 (level 1/2) ko baaki har ek se compare karke:

```
tanker j   level   a_1 * b_j   a_j * b_1   result
   2        3/4    1 * 4 = 4   3 * 2 = 6   tanker 1 first
   3        0/7    1 * 7 = 7   0 * 2 = 0   tanker 3 first
   4        2/4    1 * 4 = 4   2 * 2 = 4   equal: tanker 1 first (1 < 4)
   5        5/3    1 * 3 = 3   5 * 2 = 10  tanker 1 first
```

Sirf tanker 3 tanker 1 se pehle aata hai, to tanker 1 seedhi par doosra hai. Ye expected output 3 1 4 2 5 se match karta hai. Teesri row dekho: cross products barabar hain, aur sirf tie rule faisla karta hai.

Ab lalchane wala galat mod. Seedha bhaag kyun na dein? `double level = (double) a / b` rakho, aur `level` se sort karo. Ye chhota hai, aur Example 1 par chalta hai. **Lekin ye galat jawab deta hai!** Example 2 par dono levels same `double` nikalte hain, 0.999999999. Sort ko tie dikhta hai, wo chhota number pehle rakhta hai, aur `1 2 3` print karta hai. Sahi jawab `2 1 3` hai.

`double` kyun haarta hai? `double` ek number ke 53 binary digits rakhta hai, lagbhag 16 decimal digits. 1 ke paas 2 padosi `double` values lagbhag 1.1 · 10^-16 door hain. Hamare 2 levels lagbhag 10^-18 door hain, usse 100 guna paas. Unke beech koi `double` hai hi nahi, to dono same `double` par round ho jaate hain.

Is samasya me 2 alag levels kitne paas ho sakte hain? Agar a / b ≠ c / d, to a · d ≠ c · b. Ye whole numbers hain, to kam se kam 1 se alag hain. b · d se bhaag do:

```
|a / b - c / d| = |a * d - c * b| / (b * d) >= 1 / (b * d) >= 1 / 10^18
```

To 2 levels 10^-18 jitne paas ho sakte hain, aur Example 2 wahi case hai. `double` aise levels alag nahi kar sakta. Koi "epsilon" ise theek nahi karta: epsilon ya to alag levels ko mila deta hai, ya rounding error se chhota hota hai.

**C++ ke `long double` ka kya?** Normal PC par kai compilers me ye 64 binary digits rakhta hai, jo 1 ke paas 10^-18 door ke levels alag karne ke liye kaafi hai. Par iska size compiler aur machine par tikta hai; kuch par ye `double` se bada nahi hota. Jo code sirf kuch machines par sahi hai, wo sahi nahi hai. Cross products har jagah chalte hain, har language me.

> **Note:** Agar inputs whole numbers hain, to comparison bhi whole numbers me rakho. Cross multiplication exact hai. Bhaag nahi.

Doosra galat mod hai integer division. C++ aur Java me whole numbers par `a / b` fraction phenk deta hai. Tab 1/2, 3/4 aur 0/7 sab 0 ban jaate hain, aur sort unhe alag nahi kar pata. Example 1 par levels 0, 0, 0, 0 aur 1 honge, aur output `1 2 3 4 5` hoga.

Aur teesra: cross products `int` me. Example 3 lo. Product 1000000000 · 1000000000 = 10^18. 32 bits me sirf neeche ke 32 bits bachte hain, to result koi bematlab number hai, shayad negative. Tab sort ko "pehle kaun?" ke random jawab milte hain. Bade test par Java `IllegalArgumentException: Comparison method violates its general contract!` bhi phenk sakta hai.

**Barabar levels aur Java ka `equals`.** "Barabar values" aur "barabar objects" ka farak dekhne ki ye achhi jagah hai. Hamara `compareTo` kehta hai ki `Frac(1, 2, 1)` aur `Frac(2, 4, 4)` ke levels barabar hain: wo negative number sirf isliye return karta hai kyunki id 1, 4 se chhota hai. id ke bina wo 0 return karta. Par record ka `equals` har field compare karta hai: 1 ≠ 2, to `equals` false kehta hai. Aur 2 objects par `==` phir kuch aur poochhta hai: "kya ye memory me same object hain?". 2 alag `new Frac(...)` calls 2 objects dete hain, to identical fields par bhi `==` false hai. Sorting ke liye sirf `compareTo` maayne rakhta hai. `HashSet` ya `HashMap` ke liye `equals` aur `hashCode`. Teeno, yani 3 sawaal alag rakho.

**Value ya reference.** C++ me `vector<Frac>` har tanker ko vector ke andar rakhta hai, har ek 24 bytes (8 + 8 + 4, plus 4 bytes padding). `operator<` `const Frac& o` leta hai, to comparison kuch copy nahi karta. Java me `Frac[]` alag objects ke references rakhta hai, aur sort sirf references move karta hai.

**Ties.** Objects par Java ka `Arrays.sort` stable hai, aur tankers apne numbers ke order me padhe jaate hain. To Java me `compareTo` me id ke bina bhi barabar levels sahi order me rehte. C++ ka `std::sort` stable nahi. Wahan `operator<` me id zaroori hai. Hum dono languages me likhte hain, kyunki rule ko wahi kehna chahiye jo hum chahte hain, na ki is par tikna ki sort andar kaise chalta hai.

**Python.** Python me fixed-size integers nahi hain, to products kabhi overflow nahi hote. Reference `A` aur `B` ko 2 lists me rakhta hai aur tanker indexes ko ek compare function se sort karta hai, jise `functools.cmp_to_key` key bana deta hai. Function bilkul wahi karta hai jo C++ me `operator<`. Tum `fractions.Fraction(a, b)` se bhi sort kar sakte ho, wo bhi exact hai, par dheema hai, kyunki har `Fraction` gcd se khud ko reduce karta hai.

## Code likho

Idea taiyaar hai. Code se pehle sanity checks:

- Kya tum **a · d ko c · b se** compare karte ho, a / b ko c / d se nahi?
- Kya products **64-bit** hain? C++ aur Java me fields ko `long long` / `long` banao. JavaScript me `BigInt` lo: 10^18 2^53 se bahut upar hai.
- Barabar products par kya **chhota number** pehle aata hai?
- Kya output **original numbers** use karta hai, 1-based, jo sort se pehle save kiye?
- Kya input fast padha jaata hai aur output 1 string me banta hai?

[[code-tabs]]

C++ aur Java code line by line same hai. Asli chunav sirf type ka hai: C++ me `long long`, Java me `long`, dono fields ke liye, taaki har product 64-bit ho. C wahi `qsort` compare function se karta hai jo −1, 0 ya 1 return karta hai. JavaScript padhte waqt hi `a` aur `b` ko ek baar `BigInt` bana deta hai, taaki compare function ke products exact hon.

> **Note:** Jab jawab "sorted order me indexes print karo" ho, to original number ko object ke andar save karna aam trick hai. Sort ke baad bhi har object jaanta hai ki wo kahan se aaya.

## Jaancho aur seekho

Chalo code ko 4 tankers par chalate hain jinke levels 3/5, 1/2, 2/3 aur 2/4 hain. Hum sort ka har comparison dekhte hain, uske 2 cross products ke saath.

[[visual:ladder-dry-run]]

Sort 1/2 ko 3/5 se compare karta hai: 1 · 5 = 5 aur 3 · 2 = 6, to 1/2 neeche hai. Wo 2/3 ko 1/2 se aur 3/5 se compare karta hai aur use ab tak sabse upar paata hai. Phir 2/4 ko 2/3 aur 3/5 se compare karta hai, aur wo dono se neeche hai. Aakhir me wo 1/2 se milta hai: 2 · 2 = 4 aur 1 · 4 = 4. Ye tie hai, to chhota number, tanker 2, pehle rehta hai. Seedhi 2 4 1 3 hai.

**Time complexity:** sort ke liye O(n log n), n = 10^5 par lagbhag 1.7 · 10^6 comparisons. Har comparison 2 guna hai, isliye O(1).

**Space complexity:** tankers aur output ke liye O(n).

Dilchasp observations:

- **Exact, tez dikhne wale se behtar.** Bhaag aasaan dikhta hai, par cross product exact hai, aur utna hi tez.
- **2 values ka gap type tay karta hai.** 10^-18 door ke levels ko lagbhag 18 exact digits chahiye. `double` ke paas lagbhag 16 hain.
- **Number data ke saath chalta hai.** id object ke andar hai, isliye sort tankers ko aazaadi se move kar sakta hai, aur aakhir me har tanker apna number jaanta hai.
- **"int me aata hai" inputs ki baat hai. "long me aata hai" products ki.** Inputs 32 bits me aate hain; kaam ko 64 chahiye.

Humne kaise test kiya:

- Exact Python products wale brute force ne har chhota test jaancha, kai barabar levels ke saath.
- 999999999/1000000000 aur 999999998/999999999 jaise padosiyon wale tests `double` compare pakadte hain.
- 10^9 ke paas har number wale tests `int` products pakadte hain. 1 se neeche wale levels ke tests integer division pakadte hain.
- 2/3 likhne ke 4 tareeke, aur ek test jisme har level 0 hai, tie rule jaanchte hain.

Aam galtiyan:

- `(double) a / b` se sort karna.
- `int` fields ke saath `a * d` likhna, ya `int` cast bahut der se karna.
- Integer division `a / b` use karna.
- Sort se pehle original number object me rakhna bhool jaana.

Is chapter ki related samasyayein: `edge-list-sort` (3 level wale compare rule ka type, aur minus karne ka overflow jaal) aur `clock-time-sort` (ek type jo compare karne ke liye apne fields ko 1 number me badal deta hai).

Interview follow-ups:

- **Agar `b` negative ho sakta?** Tab b · d se guna inequality palat sakta hai. Pehle har denominator positive banao: agar b < 0, to `a` aur `b` dono ke sign badlo. Phir wahi rule chalta hai.
- **Agar barabar levels ko group karna ho, jaise unhe ginna?** Har fraction ko g = gcd(a, b) se reduce karo: (a / g, b / g) same level ke har roop ke liye same pair hai. Tab barabar levels ke fields barabar hain, aur hash map unhe gin sakta hai.
- **Agar a aur b 10^18 tak ja sakte?** Products 10^36 tak jaate hain. C++ me `__int128`, Java me `Math.multiplyHigh` ya `BigInteger`, ya Python ke saade integers lo.
- **Agar seedhi sabse namkeen se sabse saaf tak chahiye, ties phir bhi chhote number se?** Sirf product wala test palto, `return left > right;`, aur `id < o.id` waisa hi rakho. Poori sorted list ulti karna galat hoga: wo ties ko bhi ulta kar dega.
- **Agar sirf k sabse saaf tankers chahiye?** Usi compare rule ke saath size k ka heap lo, O(n log k) me. Type aur uska rule bilkul same rehte hain.

**Revision card:** positive b, d ke liye a / b < c / d theek tab jab a · d < c · b; 10^18 tak ke products ko 64-bit chahiye; kabhi bhaag mat do, kabhi `double` mat lo; ties save kiye number se.

**Jab 2 values 10^-18 door ho sakti hain, to decimal point par bharosa mat karo. Cross me guna karo, har digit rakho, aur order exact hai.**
