## Samasya

**`t` sawaalon me se har ek ke liye n! modulo 1000000007 print karo, jahan n! = 1 · 2 · … · n aur 0! = 1. 5 · 10^4 tak sawaal hain, aur n 10^6 tak bada ho sakta hai.**

```
Input:
4
0
1
5
10

Output:
1
1
120
3628800
```

0! definition se 1 hai: kisi ko na bithane ka theek ek tareeka hai. 1! = 1, 5! = 1 · 2 · 3 · 4 · 5 = 120 aur 10! = 3628800. Chaaron 1000000007 se chhote hain, to modulo abhi kuch nahi badalta.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padho aur sawaal poochho. Is chhote se statement me teen alag limits chhupi hain: time, stack aur number ka size.

> **Note:** Interview me jab ek hi tarah ki value ke bahut saare sawaal hon, to problem poochh raha hai: "kya tum sab kuch ek baar nikaal kar phir har sawaal ka jawab O(1) me de sakte ho?" Ye idea jaldi bol kar batao.

Statement ko tod kar dekho:

- **n!.** n alag mehmaanon ko ek line ki n kursiyon par bithane ke tareekon ki ginti. Pehli kursi ke n vikalp, doosri ke n − 1, aur aise hi, to n! = n · (n − 1) · … · 1.
- **0! = 1.** Khaali line ko theek ek tareeke se sajaya ja sakta hai: khaali chhod do.
- **Modulo 10^9 + 7.** 1000000007 se bhaag dene par bacha remainder print karte hain, jo ek prime number hai. Asli n! print karne ke liye bahut bada hai.
- **Bahut saare sawaal.** Input ki har line ek alag sawaal hai, aur ek hi n do baar aa sakta hai.

Hal pata nahi, par dhaancha pata hai:

```
answer(n) -> n! mod 1000000007,  for t values of n
```

### Input ke sawaal

- Kitne sawaal? **1 se 5 · 10^4 tak.**
- `n` kitna bada? **0 se 10^6 tak.**
- Kya `n` 0 ho sakta hai? **Haan.** Jawab 1 hai.
- Kya sawaal sorted hain? **Nahi.** Kisi bhi order me aate hain, dohraav ke saath.
- Time limit har sawaal ki hai ya poore input ki? **Poore input ki.** 1 second saare sawaalon ko milakar hai, to kul kaam hi ginta hai.

### Output ke sawaal

- Asli n! kitna bada hai? n = 10^6 ke liye usme 5565709 digits hain. 21! = 51090942171709440000 bhi 2^64 se bada hai. To hume poore samay modulo 10^9 + 7 me kaam karna hai.
- Kya jawab 0 ho sakta hai? **Nahi.** 10^9 + 7 har n se bada prime hai, to wo 1 · 2 · … · n ko kabhi divide nahi karta.

Ab teen khatre pata hain: bahut saare bade sawaal (time), kadmon ki lambi chain (stack), aur vishaal numbers (overflow). Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch factorials haath se nikaalte hain.

**Example 1:** `n = 0` → 1.

**Kyun ye example?** Ye base case hai. Jo loop product 0 se shuru kare, ya jo formula n ≤ 1 par n lauta de, wo yahan fail hota hai.

**Example 2:** `n = 5` → 1 · 2 · 3 · 4 · 5 = 120.

**Kyun ye example?** Ye pattern dikhata hai: 5! = 4! · 5 = 24 · 5. Har factorial pichhla guna n hai.

**Example 3:** `n = 13` → 13! = 6227020800, aur 6227020800 mod 1000000007 = 227020758.

**Kyun ye example?** 12! = 479001600 abhi bhi 32-bit `int` me aata hai, par 12! · 13 nahi. Ye pehli jagah hai jahan modulo sach me number badalta hai, aur pehli jagah jahan `int` guna toot-ta hai.

**Example 4:** `n = 21` → 21! = 51090942171709440000, jo 2^64 = 18446744073709551616 se bada hai.

**Kyun ye example?** Unsigned 64-bit number bhi 21! nahi rakh sakta. Jo program pehle sab guna kare aur mod aakhir me le, wo yahan se galat hai.

**Example 5:** `n = 10^6`, 5 · 10^4 baar poocha gaya.

**Kyun ye example?** Ye sabse bada kaam hai. Yahi tay karta hai ki kya hum har jawab shuru se nikaal sakte hain.

Observations:

- fact[n] = fact[n − 1] · n. Har factorial ko sirf usse pehle wala chahiye.
- Modulo har guna ke baad liya ja sakta hai: (a · b) mod p = ((a mod p) · b) mod p. To har rakhi hui value 10^9 + 7 se neeche hai.
- Saare sawaal ek hi chain 0!, 1!, 2!, … baant-te hain. 500000 ka sawaal aur 10^6 ka sawaal wahi pehle 500000 kadam chalte hain.

### Brute force

Har sawaal ke liye 1 se shuru karo aur 2, 3, …, n se guna karo, har baar mod lete hue:

```
for each question n:
    f = 1
    for i from 2 to n:
        f = f * i mod 1000000007
    print f
```

Ye saaf taur par sahi hai. Chalo kadam ginte hain. n = 10^6 wala ek sawaal lagbhag 10^6 guna leta hai, jo theek hai. Par aise 5 · 10^4 sawaal ho sakte hain. Yani 5 · 10^4 · 10^6 = 5 · 10^10 guna, har ek ke saath modulo. Lagbhag 10^9 simple kadam per second par ye C++ me qareeb ek minute hai. Limit 1 second hai.

> **Note:** "Har sawaal O(n)" sasta lagta hai jab tak sawaalon ki ginti se guna na karo. Hamesha kul likho: yahan O(t · n) = 5 · 10^10.

Brute force wahi kaam baar-baar karta hai. 10^6 wala sawaal 999999! dobara nikaalta hai, jo pichhle sawaal ne pehle hi nikaala tha. Un values ko rakh lena chahiye.

### Ek lalchane wala shortcut: recursion

Definition recursive function jaisi padhti hai:

```
fact(n):
    if n == 0: return 1
    return n * fact(n - 1) mod 1000000007
```

Chhota hai aur maths se milta hai. Memo table ke saath ye sawaalon ke beech kaam dobara bhi use karega. Example 1, 2 aur 3 pass karta hai. **Lekin ye galat jawab deta hai!** Galat number nahi, balki crash. fact(10^6) nikaalne ke liye call fact(10^6) fact(999999) ka intezaar karti hai, jo fact(999998) ka, aur aise hi. Neeche pahunch kar 10^6 calls ek saath zinda hain, aur har ek ek stack frame rakhti hai.

- Python lagbhag 1000 nested calls par `RecursionError` ke saath ruk jaata hai. Ye n = 1000 par hi Runtime Error hai.
- C++ me har frame kuch dasiyon bytes leta hai. 10^6 frames ko dasiyon MB chahiye, aur stack aksar 8 MB ka hota hai. Program crash hota hai.
- Java me stack size judge par nirbhar hai, to ye bach bhi sakta hai aur nahi bhi. Uspar bharosa nahi kar sakte.

Sabse gehre pal par stack ki tasveer dekho:

```
fact(1000000)    waiting for fact(999999)
fact(999999)     waiting for fact(999998)
...
fact(1)          waiting for fact(0)
fact(0)          returns 1
```

Har line ek frame hai jo abhi bhi apna `n` aur wapas jaane ki jagah rakhta hai. Sirf jab fact(0) return karta hai, tab frames ek-ek karke, neeche se upar, khatam ho paate hain. Guna saste hain; intezaar hi memory khaata hai.

> **Note:** Memo table time bachata hai, stack nahi. Memoization ke saath bhi fact(10^6) ki pehli call 10^6 calls gehri jaati hai, kyunki uske neeche abhi kuch bhi table me nahi.

### Optimal

Dono acche ideas milao: chain ek baar banao, aur loop se banao.

```
top = the largest n among the questions
fact[0] = 1
for i from 1 to top:
    fact[i] = fact[i - 1] * i mod 1000000007
for each question n:
    print fact[n]
```

Mod jaldi kyun le sakte hain? Ek chhoti jaanch ise vishwas layak banati hai. p = 5, a = 7 aur b = 8 lo. Seedhe, 7 · 8 = 56, aur 56 mod 5 = 1. Pehle mod lekar, 7 mod 5 = 2, phir 2 · 8 = 16, aur 16 mod 5 = 1. Wahi remainder. Aam taur par kisi whole number k ke liye a = 5k + 2, to a · b = 5kb + 2b, aur 5kb wala hissa 5 ka multiple hai, jise aakhri mod waise bhi hata deta hai.

Table sahi kyun hai? i par induction se. fact[0] = 1 = 0!. Agar fact[i − 1] (i − 1)! mod p hai, to fact[i − 1] · i mod p (i − 1)! · i mod p = i! mod p hai, kyunki guna se pehle mod lene se baad ka remainder nahi badalta.

Kitna tez? Loop `top` kadam chalta hai, zyada se zyada 10^6. Phir har sawaal ek array lookup hai. To kul O(top + t), lagbhag 10^6 + 5 · 10^4 kadam. Sabse bade tests par ye brute force se lagbhag 50000 guna kam kaam hai.

Kitni memory? Table me 10^6 + 1 tak values hain. `long long` / `long` me ye 8 MB hai, aur `int` me 4 MB hota. Dono 256 MB se bahut neeche. Par dekho table rehta kahan hai. C++ me reference `vector` use karta hai, jo apni values heap par rakhta hai. Agar tum `main` ke andar `long long fact[1000001];` likhte, to wo 8 MB stack par jaate, aur 8 MB stack ke saath program koi input padhne se pehle hi crash hota. Global array, `vector`, ya Java me `new` sab safe hain.

Ab overflow ka jaal, jo aasani se chhoot jaata hai kyunki values "chhoti" hain. Har fact[i] 10^9 + 7 se neeche hai, to `int` me aata hai. Table ko `int` banakar `fact[i] = fact[i - 1] * i % MOD` likhna lalchata hai. **Lekin ye galat jawab deta hai!** Product `%` se pehle nikalta hai, aur do `int` values ke saath 32 bit me nikalta hai. i = 13 par fact[12] = 479001600 aur product 479001600 · 13 = 6227020800 2^31 − 1 se upar hai. Java me ye ghoom kar 1932053504 ban jaata hai, to program 227020758 ki jagah 932053497 print karta hai. C++ me signed overflow defined hi nahi, to kuch bhi ho sakta hai.

Product kitna bada ho sakta hai? fact[i − 1] zyada se zyada 10^9 + 6 hai aur i zyada se zyada 10^6, to product zyada se zyada lagbhag 10^15 hai. Ye signed 64-bit type me aaraam se aata hai, jiski limit lagbhag 9.2 · 10^18 hai. To niyam ye hai: **10^9 + 7 se neeche ki do values ka product 64 bit me nikalna chahiye**, chahe dono values 32 bit me aati hon. C++ me ek factor `long long` banao (table, ya `1LL * fact[i - 1] * i`). Java me `long` use karo.

Doosra overflow jaal mod bahut der se lena hai. Agar tum `unsigned long long` me guna karo aur mod sirf print karte waqt lo, to 21! pehle hi 2^64 ke paar ghoom chuka hai. n = 21 par program 72847302 ki jagah 908159300 print karta hai. Har kadam par mod lo, taaki numbers kabhi na badhein.

10^9 + 7 modulus itna lokpriya kyun hai? Ye prime hai, jo baad me division ke liye matter karta hai (follow-ups dekho). Ye 2^30 se neeche hai, to isse neeche ki har value `int` me aati hai, aur aisi do values ka jod bhi `int` me aata hai. Aur aisi do values ka product lagbhag 10^18 se neeche hai, to signed 64-bit type me aata hai. Yani ye sabse bada suvidhajanak prime hai jiske liye "32 bit me rakho, 64 bit me guna karo" hamesha chalta hai.

> **Note:** Kisi bhi "jawab modulo 10^9 + 7" problem me: har rakhi value modulus se neeche rakho, aur har guna 64-bit me karo. Ye do aadatein lagbhag saare overflow bugs rokti hain.

**Python ka kya?** Python integers kabhi overflow nahi hote, to tum asli n! nikaal kar mod aakhir me le sakte ho. Par asli 10^6! me 5565709 digits hain, aur itne vishaal numbers ka guna dheema hai: `math.factorial(10**6)` bhi bahut samay aur bahut memory leta hai. Har kadam par mod lene se har number 10^9 + 7 se neeche rehta hai, to har kadam tez hai.

**Kya table rakhe bina kaam chal sakta hai?** Haan, agar sawaalon ka jawab alag order me de sakein. Sawaalon ko n se sort karo, i ko 1 se sabse bade n tak ek baar chalao, aur jab bhi i kisi sawaal ke n par pahunche, jawab note karo. Phir jawab asli order me print karo. Isme sirf sawaalon ke liye O(t) extra memory chahiye, table ke liye O(top) nahi. Yahan table sirf 8 MB hai, to saadha version behtar hai, par "queries sort karo aur sweep karo" wala idea aage ke problems ke liye yaad rakhne layak hai.

## Code likho

Pehle sanity checks:

- Kya fact[0] = 1 hai, taaki n = 0 par 1 print ho?
- Kya table sawaalon ka jawab dene se pehle **ek baar** bana?
- Kya guna 64 bit (`long long`, `long`, ya `1LL *`) me hua?
- Kya mod loop ke **andar**, har kadam par liya?
- Kya recursion nahi hai?
- Kya table heap par ya global hai, bada local array nahi?
- Kya input tez padha aur output ek string me bana? 5 · 10^4 tak lines ho sakti hain.
- JavaScript me fact[i − 1] · i lagbhag 10^15 se neeche rehta hai, jo 2^53 se kam hai, to saadha `Number` guna abhi bhi exact hai. Bade modulus ke liye `BigInt` chahiye hota.

[[code-tabs]]

C++ aur Java code line by line ek jaisa hai: saare sawaal padho, sabse bada n dhoondho, table banao, jawab do. C reference seedha poora table 10^6 tak ek global array me banata hai, jo bhi chalta hai: 10^6 kadam sirf kuch milliseconds lete hain.

> **Note:** Table ko hamesha 10^6 tak nahi, balki poochhe gaye sabse bade n tak banana ek chhoti bachat hai. Har baar 10^6 tak banana bhi yahan theek hai. Matter ye karta hai ki ise ek baar banao.

## Jaancho aur seekho

Chalo code ko ek chhote input par chalate hain, `3` sawaal `0`, `3` aur `5`, aur table ko badhte aur jawabon ko nikalte dekhte hain.

[[visual:factorial-table-dry-run]]

Loop 5 tak chalta hai, sabse bada sawaal, aur 1, 2, 6, 24, 120 bharta hai. Dhyan do ki banate waqt wo sawaalon ko dekhta hi nahi; table ko parwah nahi ki kaunsi values poochhi jaayengi. Phir har sawaal bas ek lookup hai: fact[0] = 1, fact[3] = 6, fact[5] = 120.

**Time complexity (samay):** O(top + t), zyada se zyada lagbhag 10^6 + 5 · 10^4 kadam.

**Space complexity:** table ke liye O(top), zyada se zyada 8 MB, heap par. O(1) stack.

Chalo teeno ideas ki tulna sabse bade tests par karte hain:

```
                         steps                stack
recompute per question   5 * 10^10 (TLE)      O(1)
recursion                10^6                 10^6 frames (crash)
table with a loop        about 10^6           O(1)
```

Dilchasp observations:

- **Wahi chain, ek baar nikaali.** Har sawaal har chhote sawaal ka kaam dobara use karta hai. Ye "pehle nikaalo, phir O(1) me jawab do" pattern baar-baar aata hai.
- **Recursion sirf style nahi, memory ka chunav hai.** Recursive aur iterative factorial wahi guna karte hain, par ek 10^6 frames rakhta hai aur doosra ek bhi nahi.
- **Chhoti values bhi overflow ho sakti hain.** Dono factor `int` me aate hain, par unka product nahi. Hamesha product ka size dekho, sirf inputs ka nahi.

Humne kaise test kiya:

- Brute force ne chhote aur beech ke tests par har jawab shuru se nikaala.
- n = 12, 13 aur 14 32-bit products pakadte hain. n = 20 aur 21 der se liya mod pakadte hain.
- n = 1000 aur usse bade Python recursion pakadte hain.
- 10^6 ke paas n wale 5 · 10^4 sawaal har sawaal par dobara nikaalna pakadte hain.

Aam galtiyan:

- Har sawaal ke liye n! dobara nikaalna.
- Factorial ko recursion se likhna.
- 10^9 + 7 se neeche ki do `int` values ko 64 bit me gaye bina guna karna.
- Mod sirf aakhir me lena.
- 10^6 elements ka table local array me rakhna.

Is chapter ke related sawaal: `iterative-total` (ek aur chalti value jo kadam-dar-kadam banti hai, jahan recursion isi tarah crash hota hai) aur `halving-call-tree` (ek recursion jo stack ke liye safe hai kyunki uthla hai).

Interview follow-ups:

- **Binomial coefficients.** C(n, k) = n! / (k! · (n − k)!). Prime ke modulo me seedha bhaag nahi de sakte, par inverses se guna kar sakte hain. Yahan jaisa `fact` banao, aur `inv_fact` bhi, jahan Fermat's little theorem se inv_fact[top] = fact[top]^(p − 2) mod p, aur neeche jaate hue inv_fact[i − 1] = inv_fact[i] · i mod p. Tab C(n, k) = fact[n] · inv_fact[k] · inv_fact[n − k] mod p, har sawaal O(1) me.
- **Agar n 10^18 ho sakta?** Tab koi table ya loop wahan tak nahi pahunch sakta. n ≥ p ke liye jawab 0 hai, kyunki p khud ek factor hai. p se neeche par vishaal n ke liye bahut gehri maths chahiye, is chapter se aage.
- **Agar sawaal ek-ek karke aayein, aur agla sawaal padhne se pehle har jawab print karna ho?** Table phir bhi chalta hai: koi bhi sawaal padhne se pehle use 10^6 tak bana lo. Ek baar lagbhag 10^6 kadam, jo kuch nahi, aur phir har sawaal ek lookup.
- **Kya Java bade stack ki maang karke recursion rakh sakta hai?** Kuch log recursive code ko bade stack size wale naye `Thread` me chalate hain. Ye pass ho sakta hai, par judge par nirbhar hai, aur saade code ko ulajh deta hai. Loop us trick se chhota hai.
- **Agar modulus lagbhag 10^18 ho?** Tab do values ke product ko lagbhag 120 bits chahiye. C++ me `__int128`, Java me `Math.multiplyHigh` ya `BigInteger`, ya Python me saade integers use karo.
- **Double factorials, n!! = n · (n − 2) · (n − 4) · …?** Wahi idea, ek kadam aur peeche: dfact[i] = dfact[i − 2] · i, jahan dfact[0] = dfact[1] = 1.

**Revision card:** fact[0] = 1, fact[i] = fact[i − 1] · i mod 10^9 + 7 loop me, ek baar; har n ka jawab lookup se; product ko 64 bits chahiye; recursion nahi; table heap par.

**Jab bahut saare sawaal kadmon ki ek hi chain baant-te hon, chain par ek baar chalo, loop se, aur jo mile use rakh lo.**
