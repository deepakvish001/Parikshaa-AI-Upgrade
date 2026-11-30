## Samasya

**Tumhe `n` alag names milte hain (`n ≤ 8`). Unka har order print karo, har line me 1, lexicographic (dictionary) order me, aur phir orders ki ginti.**

```
Input:
3
RK AM PS

Output:
AM PS RK
AM RK PS
PS AM RK
PS RK AM
RK AM PS
RK PS AM
6
```

Sort karne par names AM, PS, RK hain, aur wahi pehla order hai. Phir AM se shuru hone wale baaki orders aate hain, phir PS se shuru hone wale, phir RK se shuru hone wale.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Saare names ka ek order ek **permutation** hai. "Lexicographic order" ka matlab dictionary order: 2 orders ko seat by seat compare karo, aur pehli seat jahan wo alag hon wahi faisla karti hai.

Statement ko tod kar dekho:

- **Har order**: har line me har name theek ek baar baithta hai. Koi order chhootna nahi chahiye, aur koi repeat nahi hona chahiye.
- **Dictionary order me**: sabse chhota order pehle, sabse bada aakhir me.
- **Ginti**: aakhri 1 line jisme orders ki ginti ho.

Hal ka dhaancha:

```
sort the names                 (this is the first order)
repeat:
    print the current order
    move to the next order in dictionary order
until there is no next order
print the count
```

### Input ke sawaal

- Kitne names? **1 se 8.** Orders ki ginti `n!` hai: 1 · 2 · … · n. `n = 8` ke liye ye 40320 hai.
- Name kitna lamba? **1 ya 2 capital letters.** Isse output 1 MiB se neeche rehta hai: zyada se zyada 2 letters wale 8 names ki 40320 lines, spaces ke saath, lagbhag 970000 bytes hain.
- Kya names sorted hain? **Nahi.** Wo kisi bhi order me aate hain.

### Output ke sawaal

- Names ki `n!` lines, phir 1 line jisme `n!`.

## Hal tak pahuncho

Chalo kuch cases haath se karte hain.

**Example 1:** upar wala sample → 6 orders, phir `6`.

**Kyun ye example?** Input `RK AM PS` pehla order nahi hai. Ye 5th hai. Jo program input order se shuru karega wo 4 orders chhod dega.

**Example 2:** `Z` → `Z`, phir `1`.

**Kyun ye example?** 1 name ke saath theek 1 order hai. Sorted order hi aakhri order bhi hai. Jo loop print karne se pehle agle order par jaata hai wo kuch bhi print nahi karta.

**Example 3:** `B A AB` → `A AB B`, `A B AB`, `AB A B`, `AB B A`, `B A AB`, `B AB A`, phir `6`.

**Kyun ye example?** Ye check karta hai ki strings kaise compare hoti hain. `A` `AB` se pehle aata hai, kyunki `A` `AB` ki shuruaat hai. Aur `AB` `B` se pehle aata hai, kyunki pehle letters `A` aur `B` hi faisla kar dete hain. To sorted order `A AB B` hai.

Observations:

- `n!` zyada se zyada 40320 hai, to har order print karna theek hai. Mehnat unhe sahi order me bina koi chhode print karne me hai.
- Agar hum 1 order se agle par ja sakte hain, to bas ek starting point chahiye: sabse chhota order, jo sorted list hai.

### Brute force

Har seat me har khaali name try karke har order banao. Saare `n!` orders store karo, list sort karo, phir print karo.

```
build(seat): if all seats are full: store the order
             else for each unused name: put it here, build(seat + 1)
sort the stored orders; print them; print their count
```

Ye sahi hai. Ye saare 40320 orders store karke sort karta hai, jisme O(n! · n log(n!)) time aur O(n! · n) memory lagti hai. Is size par ye phir bhi tez chalta hai. Par library hume ek saaf tool deti hai jise koi extra list nahi chahiye.

### Optimal

C++ me `<algorithm>` ka `next_permutation(a.begin(), a.end())` hai. Ye range ko dictionary order me **agle** order me badal deta hai aur `true` lautata hai. Agar range pehle se **aakhri** order hai (saare names girte order me), to ye use wapas pehle order me badal deta hai aur `false` lautata hai.

Ye agla order kaise dhoondhta hai? `AM RK PS` lo, 2nd order:

1. Right se, pehli jagah dhoondho jahan ek name apne baad wale se chhota hai. `RK > PS`, par `AM < RK`. To `i` `AM` ki seat hai.
2. Right se, `AM` se bada pehla name dhoondho. Wo `PS` hai. Dono swap karo: `PS RK AM`.
3. Seat `i` ke baad ka hissa gir raha hai (`RK AM`). Use reverse karo taaki wo chadhe: `PS AM RK`.

Ye theek 3rd order hai. Step 3 chaabi hai: swap ke baad tail sabse badi mumkin hai, aur use reverse karna use sabse chhota bana deta hai.

> **Note:** Java me `next_permutation` **nahi** hai. Ye 3 steps hum khud likhte hain, `compareTo` se compare karke. C aur JavaScript bhi yahi 3 steps likhte hain. Python me `itertools.permutations` hai, jo orders ko apne input ki positions ke hisaab se deta hai, to wo dictionary order sirf `sorted()` ke baad deta hai.

Ab pehla lalchaane wala galat mod: padhe hue names par seedha `next_permutation` call karo. **Lekin ye galat jawab deta hai!** `next_permutation` sirf aage chalta hai. `RK AM PS` se shuru karke ye `RK AM PS` aur `RK PS AM` print karta hai, aur phir `false` lautata hai. Input se pehle ke 4 orders kho jaate hain, aur ginti 2 aati hai. Pehle sort karo.

Doosra galat mod loop ki shape hai. Student likhta hai:

```
while (next_permutation(a.begin(), a.end())) print(a);
```

Call pehle print se **pehle** chalti hai, to sorted order chhoot jaata hai. Sample 5 orders aur ginti 5 print karta hai. 1 name ke saath ye sirf `0` print karta hai. Hal hai `do { print(a); } while (next_permutation(...));`. Body pehle chalti hai, ek baar, sorted order par.

> **Note:** `next_permutation` repeated values bhi sambhalta hai: wo barabar orders chhod deta hai. Yahan saare names alag hain, to ginti theek `n!` hai.

## Code likho

Pehle sanity checks:

- Kya sample `AM PS RK`, yaani sorted order, se shuru hota hai?
- Kya 1 name wo name aur phir `1` print karta hai?
- Kya `A` `AB` se pehle aata hai, aur `AB` `B` se pehle?

[[code-tabs]]

C++ `sort` call karta hai, phir `next_permutation` ke saath `do`-`while` loop, aur output 1 string me banata hai. Java `String[]` par `Arrays.sort` aur unhi 3 steps aur `compareTo` wala haath se likha `nextPermutation` use karta hai. Python sort karta hai aur `itertools.permutations` par loop karta hai. C names ko `strcmp` se compare karta hai, aur JavaScript `<` se, jo capital letters ke liye same dictionary order hai.

> **Note:** Output lagbhag 970000 bytes ka ho sakta hai. Ise ek string ya `StringBuilder` se ek baar print karo, 40320 alag print calls se nahi.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain.

[[visual:seating-orders-dry-run]]

**Time complexity:** O(n! · n): `n!` orders hain, aur har ek O(n) me print hota hai. Har `next_permutation` call worst me O(n) aur average me O(1) hai.

**Space complexity:** names ke liye O(n), plus jo output hum banate hain.

Dilchasp observations:

- **Sorted order pehla permutation hai, aur girta order aakhri.** `next_permutation` dictionary order me inke beech chalta hai.
- **`do`-`while` "use karo, phir step lo" me fit hota hai.** Pehli value pehle step se pehle use honi chahiye.
- **Strings letter by letter compare hoti hain.** Jo name doosre ki shuruaat hai wo pehle aata hai.

Aam galtiyan:

- Sort karna bhool jaana, to list beech se shuru hoti hai.
- `do`-`while` ki jagah `while` use karna, to pehla order kho jaata hai.
- Saade string order ke alawa kisi aur cheez se compare karna, jaise pehle length se.
- Har line ko apni alag call se print karna: 40320 lines ke liye dheema.

Is chapter ke related problems: `next-arrangement` (next permutation ki 1 call, sirf 3 steps) aur `permutation-filter-count` (isi loop se har order par chalo aur test paas karne wale gino).

Interview follow-ups:

- **Agar 2 names barabar ho sakte?** `next_permutation` pehle se barabar orders chhod deta hai. Ginti `n!` ko har repeat count ke factorial se bhaag dene par aati hai.
- **Orders ko aakhri se pehle tak kaise list karein?** Girte order me sort karo aur `prev_permutation` use karo.

**Revision card:** names sort karo, phir `do { print; } while (next_permutation(...))`. Java next permutation likhta hai: aakhri `i` jahan `a[i] < a[i + 1]`, `a[i]` ko aakhri bade name se swap karo, tail reverse karo. `n!` orders, O(n! · n). Sort na karna pehle ke orders kho deta hai (WA); `while` pehla order chhod deta hai (WA).

**Pehle sort, pehle print, phir step: next_permutation har order aise hi list karta hai.**
