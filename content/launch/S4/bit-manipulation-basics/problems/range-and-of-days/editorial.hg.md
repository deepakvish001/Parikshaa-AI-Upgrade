## Samasya

**`q` dinon ke stretches `[l, r]` diye hain, `0 ≤ l ≤ r ≤ 10^18` ke saath; har ek ke liye `l` se `r` tak har din number ka bitwise AND print karo: `l & (l + 1) & ... & r`.**

```
Input:
3
5 7
10 13
9 9

Output:
4
8
9
```

5, 6 aur 7 binary me `101`, `110` aur `111` hain. Sirf bit 2 un sab 3 me 1 hai, to AND `100 = 4` hai. Din 10 se 13 sirf bit 3 share karte hain, to AND 8 hai. 1 din ka stretch, 9 se 9, khud 9 deta hai.

## Samasya samjho

Turant code par mat koodo. Statement 1 line ka hai, par range me `10^18 + 1` tak numbers ho sakte hain, aur ye sab kuch badal deta hai. To chalo ise dheere padhte hain.

- **Input bahut se stretches hain, har ek ek pair `l ≤ r`.** Har stretch ka jawab alag se dena hai.
- **Jawab stretch ke har integer par AND hai,** sirf uske 2 siron par nahi.
- **Bits 0 se gine jaate hain, sabse neeche wala bit.** Jawab ka bit `b` tabhi 1 hai jab `l` se `r` tak har din number me bit `b` 1 ho.
- **Numbers bahut bade hain.** `10^18` lagbhag `2^59.8` hai, to din numbers ko 60 bits chahiye. Wo `long long` (C++) ya `long` (Java) me aate hain, `int` me nahi.

**Range par AND ka matlab shabdon me kya hai?** Har bit position ke liye saare din numbers ka column upar se neeche dekho. Agar kisi bhi din wahan 0 hai, to jawab ka wo bit 0 hai. Sirf wo columns bachte hain jo upar se neeche tak 1 hain.

> **Note:** Interview me pehle poochho "ye 2 siron ka AND hai, ya beech ke har number ka?". Dono alag hain, aur 2 siron wala version 1 line ka jawab hai jo yahan galat hai. Ye bhi poochho ki `r` kitna bada ho sakta hai: `r` `10^18` tak ho to har number ko chhoo nahi sakte.

Hal ka dhaancha, hal jaane se pehle:

```
read q -> for each stretch (l, r): find the AND without walking the range -> print q lines
```

### Input ke sawaal

- Kitne stretches? **1 se 2 · 10^4 tak.**
- Kya `l` 0 ho sakta hai? **Haan.** Din 0 wo din hai jab station khula.
- Kya `l = r` ho sakta hai? **Haan.** Tab stretch me 1 din hai aur jawab `l` hai.
- `r` kitna bada ho sakta hai? **`10^18` tak.** To `r - l` bhi lagbhag `10^18` ho sakta hai.
- Kya stretches aapas me jude hain? **Nahi.** Har ek alag sawaal hai.

### Output ke sawaal

- Kitni lines? **Har stretch ki 1, `q` lines.**
- Kya jawab 0 ho sakta hai? **Haan,** aksar. Jo bhi stretch 0 rakhta hai, ya kisi power of two ko paar karta hai, 0 deta hai.
- Ye kitna bada ho sakta hai? **Zyada se zyada `l`,** kyunki AND `l` ke kisi 0 bit ko kabhi 1 nahi banata. To ye wahan aata hai jahan `l` aata hai: 64 bits.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch stretches haath se dekhte hain.

**Example 1:** `[5, 7]` → `4`.

**Kyun ye example?** Ye chhota hai, to har number binary me likh sakte hain. Ye dikhata hai ki range ke andar neeche ke bits badalte hain aur mit jaate hain, jabki ek upar ka bit bach sakta hai.

**Example 2:** `[9, 11]` → `8`.

**Kyun ye example?** Yahan akele 2 sire galat jawab dete hain: `9 & 11 = 1001 & 1011 = 1001 = 9`. Beech ka number, `10 = 1010`, bit 0 clear kar deta hai. Jo bhi idea seedhe AND se sirf `l` aur `r` dekhta hai wo is par fail hota hai.

**Example 3:** `[16, 31]` → `16`.

**Kyun ye example?** Ye ek poora block hai jo ek power of two se shuru hota hai. Har number me bit 4 set hai, aur bit 4 ke neeche `0000` se `1111` tak har pattern aata hai. Jawab theek share kiya hua upar ka hissa hai.

**Example 4:** `[7, 8]` → `0`.

**Kyun ye example?** Ye ek power of two paar karta hai: `0111` aur `1000` koi bit share nahi karte. 2 padosi din hi 0 de sakte hain.

**Example 5:** `[2^59, 2^59 + 2^58]` → `2^59`.

**Kyun ye example?** Range me `2.8 · 10^17` se zyada numbers hain aur AND kabhi 0 nahi hota. Jo bhi hal range par chalta hai wo yahan bekaar hai, wo bhi jo AND 0 hote hi ruk jaata hai.

Chalo seedhe tareeke se shuru karte hain, Example 2 ke pehle din se, aur ek baar me ek number ka AND lete hain.

- `acc = 9 = 1001` se shuru karo.
- `10 = 1010` ke saath AND: `1001 & 1010 = 1000 = 8`.
- `11 = 1011` ke saath AND: `1000 & 1011 = 1000 = 8`.
- Stretch khatam. **Jawab 8 hai.**

Aur Example 1, `[5, 7]`:

- `acc = 5 = 101`.
- `6 = 110` ke saath AND: `100 = 4`.
- `7 = 111` ke saath AND: `100 = 4`. **Jawab 4 hai.**

Dekho neeche ke bits kitni jaldi marte hain. Ek baar `acc` me koi bit 0 ho gaya to wo kabhi wapas nahi aata, kyunki AND sirf 1s ko 0s bana sakta hai. Aur sabse neeche ka bit har ek step par palatta hai, to agar stretch me kam se kam 2 din hain, to jawab ka bit 0 pakka 0 hai.

### Brute force

Stretch par chalo aur har number ka AND lo. AND 0 ho jaaye to jaldi ruk jao, kyunki wo 0 hi rahega.

```
acc = l
for x = l + 1 .. r:
    if acc == 0: stop
    acc = acc & x
print acc
```

Ye saaf sahi hai: ye theek definition nikaalta hai. Jaldi rukna ise kai stretches par tez banata hai, kyunki AND aksar kuch steps me 0 ho jaata hai.

Ye kitna dheema hai? Sabse bure case me 1 stretch ke liye ye `r - l` steps karta hai. Example 5 me `r - l = 2^58` hai, lagbhag `2.9 · 10^17` steps, aur AND poore raaste `2^59` rehta hai, to jaldi rukna kabhi nahi hota. Lagbhag `10^9` seedhe steps per second par ye 1 stretch ke liye lagbhag 9 saal hain. Hamare paas `2 · 10^4` tak stretches hain. "Sirf" `2^30` numbers ki ranges bhi, lagbhag `10^9`, har ek ek second leti hain. Hamara C++ version har bade test par time se bahar ho jaata hai.

To hum chal nahi sakte. Hume jawab sirf `l` aur `r` se jaanna hoga.

**Pehle ek galat raasta.** Jawab sirf siron par tika lagta hai, to haath apne aap chal padta hai: `l & r` print karo. Example 1: `5 & 7 = 101 & 111 = 101 = 5`. **Lekin ye galat jawab hai!** Jawab 4 hai: beech ka number 6 bit 0 clear kar deta hai. Example 2 bhi aise hi fail hota hai: `9 & 11 = 9`, par `10` bit 0 clear karta hai. `l & r` tabhi sahi hai jab siron ke beech ke numbers kuch naya na jodein, jaise `[6, 7]` ya `[7, 8]` me. **Seekh: range AND uske siron ka AND nahi hai. Beech ka har number bits clear kar sakta hai, aur hume jaanna hoga ki wo kaunse bits clear karte hain.**

To beech ke numbers kaunse bits clear karte hain? Chalo `l` aur `r` ko ek ke neeche ek likhte hain, upar ke bit se neeche, aur wo pehli jagah dhoondhte hain jahan wo alag hain.

Example 2: `l = 9`, `r = 11`.

```
l =  9 : 1 0 0 1
r = 11 : 1 0 1 1
              ^ first difference at bit 1
```

Example 3: `l = 16`, `r = 31`.

```
l = 16 : 1 0 0 0 0
r = 31 : 1 1 1 1 1
           ^ first difference at bit 3
```

Example 4: `l = 7`, `r = 8`.

```
l = 7 : 0 1 1 1
r = 8 : 1 0 0 0
        ^ first difference at bit 3
```

Ab jawabon se milao: `8 = 1000`, `16 = 10000` aur `0 = 0000`. Har case me jawab hai **pehle fark ke upar ke bits, `l` se copy kiye (ya `r` se, wahan dono milte hain), uske baad zeros.** Example 2 me wo bits 3 aur 2 se `10` hai, phir `00`, to `1000 = 8`. Example 3 me `1` hai, phir `0000`, to 16. Example 4 me pehle fark ke upar kuch nahi, to 0.

**Ye hamesha sach kyun hai?** Maan lo `k` sabse upar ka bit hai jahan `l` aur `r` alag hain. Kyunki `l < r`, `l` me bit `k` par 0 hai aur `r` me wahan 1. `k` ke upar ke bits ko **common prefix** kaho.

- **`k` ke upar ke bits har din same hain.** `l` se `r` tak har number aise 2 numbers ke beech hai jo wo bits share karte hain, to wo bhi unhe share karta hai. (Numbers me: `l..r` saare `2^(k + 1)` numbers ke ek block ke andar baithe hain jo us prefix se shuru hote hain.) To jawab ke wo bits theek prefix hain.
- **`k` par ya uske neeche ka har bit kisi din 0 hai.** Maan lo `m` wo `r` hai jiske `k` ke neeche ke saare bits clear hain: prefix, phir bit `k` par 1, phir zeros. Tab `l < m ≤ r`, to `m - 1` aur `m` dono stretch me hain. `m - 1` hai prefix, bit `k` par 0, aur phir saare 1s. `m` hai prefix, bit `k` par 1, aur phir saare 0s. Inke beech bit `k` ek baar 0 hai (`m - 1` me) aur `k` ke neeche ka har bit ek baar 0 hai (`m` me). To jawab me wo sab 0 hain.

Example 2 phir dekho: `k = 1`, `m = 1010 = 10`, `m - 1 = 1001 = 9`. Din 9 me bit 1 clear hai, din 10 me bit 0 clear hai. Jawab bits 3 aur 2 me sirf `10` rakhta hai: `1000`. Ye theek wo "carry" ka pal hai jab `...0111` se `...1000` tak ginte hain: `k` se neeche ka har bit kam se kam ek baar palatta hai.

Observations:

- **Jawab `l` aur `r` ka common binary prefix hai, uske baad zeros.** Beech me kuch dekhne ki zaroorat nahi.
- **Agar `l = r`, to poora number hi prefix hai,** aur jawab `l` hai.
- **Agar `l` aur `r` ki bit lengths alag hain,** to pehla fark `r` ka top bit hai, prefix khaali hai, aur jawab 0 hai. Example 4 aur din 0 se shuru hone wala har stretch aisa hai.
- **Yahan jawab me zyada se zyada 60 bits hain,** aur prefix dhoondhne me zyada se zyada lagbhag 60 steps lagte hain.

### Optimal

"Common prefix ke baad zeros" nikaalne ke 3 chhote tareeke hain. Sab 3 jaanne laayak hain.

**Tareeka 1: dono ko barabar hone tak shift karo.** `l` aur `r` ko saath me 1 se right shift karo, aur shifts gino. Har shift dono ka sabse neeche ka bit hata deta hai. Jab wo barabar ho jaate hain, to pehle fark ke neeche ke saare bits ja chuke hain, aur jo bacha wo prefix hai. Zeros wapas lagane ke liye use ginti jitna wapas left shift karo.

```
shift = 0
while l != r:
    l = l >> 1
    r = r >> 1
    shift = shift + 1
answer = l << shift
```

Ise Example 2 par chalao: `(9, 11) = (1001, 1011)` → `(100, 101) = (4, 5)` → `(10, 10) = (2, 2)`. 2 shifts ke baad barabar. Jawab `2 << 2 = 8`. Example 1 par chalao: `(5, 7)` → `(2, 3)` → `(1, 1)`, 2 shifts, jawab `1 << 2 = 4`. Aur `[9, 9]`: turant barabar, 0 shifts, jawab 9.

**Tareeka 2: jab tak `r > l`, `r` ka sabse neeche ka set bit clear karo.** Chapter ki trick `r & (r - 1)` `r` ka sabse neeche ka set bit clear karti hai. Har baar karne par `r` chhota hota hai par apne upar ke bits rakhta hai. Jab tak `r > l`, clear hua bit pehle fark ke neeche ya usi par hai, to wo jawab ka hissa nahi. Jab `r ≤ l`, to `r` me bas common prefix aur zeros bache hain.

```
while r > l:
    r = r & (r - 1)
answer = r
```

Example 2: `r = 1011` → `1010` (abhi bhi `> 9`) → `1000 = 8` (ab `≤ 9`). Jawab 8. Example 1: `r = 111` → `110 = 6 > 5` → `100 = 4 ≤ 5`. Jawab 4. Ye version zyada se zyada utne steps karta hai jitne `r` me set bits hain. Hamara C reference yahi use karta hai.

**Tareeka 3: bit `k` seedhe dhoondho aur mask banao.** `l ^ r` ka sabse upar ka set bit theek pehle fark `k` par hai. Clear karne wale bits ki ginti `k + 1` hai, jo `l ^ r` ki bit length hai. Unhe ek mask se clear karo:

```
d = l ^ r
c = bit length of d            // k + 1, or 0 when l = r
answer = l & ~((1 << c) - 1)   // careful with the literal 1, see below
```

C++ me nonzero 64-bit `d` ki bit length `64 - __builtin_clzll(d)` hai; Java me `64 - Long.numberOfLeadingZeros(d)`. Dhyaan do ki `__builtin_clzll(0)` undefined hai, to C++ me `l = r` ko apna `if` chahiye. Is version me koi loop hi nahi, par ye 2 jaal chhupata hai.

**Jaal 1: shift ka literal.** `c` 60 tak ho sakta hai. C++ me `1 << c` `int` 1 ko shift karta hai, aur `int` ko 32 ya zyada se shift karna undefined behaviour hai. Java me ye defined hai par galat: `int` shift sirf `c % 32` use karta hai, to `1 << 40` hai `1 << 8 = 256`, aur mask wo bits rakh leta hai jo clear hone chahiye. Hume C++ me `(1LL << c) - 1` aur Java me `(1L << c) - 1` likhna hoga. `1LL << 64` bhi undefined hota, par yahan `c ≤ 60`, to ye surakshit hai. Hamare Java wrong solution me theek yahi bug hai, aur wo har chhota test pass kar leta hai, kyunki chhote stretches kabhi bit 32 tak nahi pahunchte.

**Jaal 2: ek bit ka off by one.** Agar tum sirf `k` ke **neeche** ke bits clear karo, to bit `k` khud rakh lete ho. Ye theek hai agar result `l` se lo (jiska bit `k` 0 hai), aur galat agar `r` se lo (jiska bit `k` 1 hai). "`k + 1` bits clear karo" sochna aur bit length use karna, jaise upar, zyada surakshit hai. Hamara Python wrong solution bit `k` `r` se rakh leta hai, aur wo pehle hi sample par fail hota hai.

**Ise dekhne ka ek aur tareeka: ek baar me 1 bit.** Har bit `b` ke liye ek seedha test bhi hai. Agar `l` me bit `b` clear hai, to jawab ka wo bit turant 0 hai. Agar `l` me bit `b` set hai, to upar ginte hue bit 1 rehta hai, jab tak ginti bit `b` set wale numbers ki maujooda run ka ant paar na kar le. Wo run `((l >> (b + 1)) + 1) << (b + 1)` se theek pehle khatam hoti hai, `l` ke upar `2^(b + 1)` ka agla multiple. To bit `b` theek tab bachta hai jab `l` me wo ho aur wo agla multiple `r` se bada ho. Ye bhi bits par 60-step loop deta hai, aur Example 5 samjhata hai: `l = 2^59` se bit 59 ki run `2^60` tak chalti hai, `r = 2^59 + 2^58` se bahut aage, to bit 59 bachta hai; har neeche ka bit `l` me 0 hai, to wo turant mar jaata hai.

Chalo bade numbers ko kaam karte dekhne ke liye Tareeka 1 Sample 3 par bhi chalate hain: `l = 999999999999999998` aur `r = 10^18`. Binary me ye bit 59 se neeche bit 19 tak saare bits par milte hain, aur pehla fark bit 18 par hai, jahan `l` me 0 hai aur `r` me 1. To loop 19 baar shift karta hai, 2 numbers barabar ho jaate hain, aur jawab 19 se wapas shift kiya prefix hai: `l` jiske sabse neeche ke 19 bits clear hain, jo `999999999999737856` hai. Doosre shabdon me, `999999999999999998 - 262142 = 999999999999737856`, jahan `262142` wo hai jo `l` apne sabse neeche ke 19 bits me rakhta hai. 3 dinon par chalne ki zaroorat nahi padi, aur `10^17` dinon ka stretch bhi zyada se zyada lagbhag 60 steps leta.

Tareeke 1 aur 2 dono jaalon se bachte hain, kyunki wo ek 64-bit variable ko shift karte aur ghataate hain, literal 1 ko kabhi nahi. Isiliye hamare references Tareeka 1 use karte hain, in 3 me sabse saaf.

> **Note:** Tareeke 1 me `l << shift` sirf isliye surakshit hai kyunki `l` 64-bit variable hai. Agar tum kahin `1 << shift` likhte, ya `l` ko `int` me rakhte, to wahi width ka jaal wapas aa jaata. Shift ki width uske left operand ka type tay karta hai, us variable ka type nahi jisme tum use rakhte ho.

**C++.**

```cpp
long long l, r;   // up to 10^18: 64 bits
cin >> l >> r;
int shift = 0;
while (l != r) {
    l >>= 1;
    r >>= 1;
    shift++;
}
long long ans = l << shift;   // l is a long long: a 64-bit shift
```

**Java.**

```java
long l = in.nextLong(), r = in.nextLong();   // up to 10^18: 64 bits
int shift = 0;
while (l != r) {
    l >>= 1;
    r >>= 1;
    shift++;
}
long ans = l << shift;   // l is a long: a 64-bit shift
```

Yahan numbers kabhi negative nahi, to Java me `>>` aur `>>>` same result dete hain. Loop zyada se zyada lagbhag 60 baar chalta hai, kyunki 60 shifts ke baad dono numbers 0 hain.

**Ye sahi kyun hai?** `s` shifts ke baad `l` aur `r` apne bits `s` se upar rakhte hain. Wo theek tab barabar hote hain jab `s` pehle alag bit `k` ko paar karta hai, yaani `s = k + 1` par, aur jo bachta hai wo common prefix hai. Use `k + 1` se left shift karna use uski jagah wapas rakhta hai, neeche `k + 1` zeros ke saath. Ye common prefix ke baad zeros hai, jo humne prove kiya ki AND hai.

**Complexity ke dabbe.** Brute force har stretch par `O(r - l)` hai, lagbhag `10^18` tak. Sort ya binary search ke paas yahan dene ko kuch nahi: range ke numbers pehle se order me hain, aur hume unhe dekhna hi nahi. Hume har stretch par `O(1)` ya `O(log r)` chahiye, jo theek bits par ek walk hai: zyada se zyada lagbhag 60 steps, ya Tareeke 3 ke saath ek akela mask.

## Code likho

Agar "common prefix" wali tasveer saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `l`, `r` aur jawab 64-bit (`long long`, `long`) hain?
- Kya loop `l == r` par rukta hai, aur kya wo shuru se `l = r` sambhalta hai (0 shifts)?
- Kya aakhri shift 64-bit value par hai, literal 1 par nahi?
- Agar mask use karte ho, to kya wo `(1LL << c) - 1` ya `(1L << c) - 1` hai, aur kya `__builtin_clzll` se pehle `l = r` sambhala gaya?
- Kya saare `q` jawab ikatthe karke ant me print hote hain?

**Ise brute force se jaancho.** Chalne wala brute force achha checker hai jab tak stretches chhote hon ya jaldi 0 tak pahunchein. `l, r ≤ 1000` wala stress test `l & r` aur ek bit ka off-by-one turant pakad leta hai. Par wo `int` shift kabhi nahi pakadta, kyunki chhote numbers ko bit 32 kabhi nahi chahiye. Uske liye aise bade numbers wale stretches chahiye jinke sire pehli baar bit 32 ya upar alag hon, aur chalne wala brute force unhe jaanch nahi sakta. To unhe ek doosre tareeke se jaancho: Tareeka 1 aur Tareeka 2 hamesha milne chahiye, aur unka koi code saanjha nahi.

**Galat hone par int shift kaisa dikhta hai.** `l = 2^40 + 2^35 + 5` aur `r = 2^40 + 2^36` lo. Ye pehli baar bit 36 par alag hote hain, to `c = 37`, aur sahi jawab `2^40 = 1099511627776` hai. Java ki line `~((1 << c) - 1)` `1 << 37` ko `1 << 5 = 32` nikaalti hai, to mask sirf 5 bits clear karta hai, aur ye `2^40 + 2^35 = 1133871366144` print karta hai. Na kuch crash hota hai na koi chetaavni aati hai.

[[code-tabs]]

C++ aur Java code step-ba-step milte hain: stretch padho, dono siron ko barabar hone tak right shift karo, phir wapas shift karo. Python apne unlimited integers ke saath wahi karta hai. C version Tareeka 2 use karta hai, jab tak `r > l` tab tak `r &= r - 1`, taaki doosra idea bhi code me dikhe. JavaScript `10^18` ko `Number` me exact nahi rakh sakta, jo sirf `2^53` tak exact hai, to wo dono sire `BigInt` ki tarah padhta hai aur wahi loop `>>= 1n` ke saath chalata hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum har shift ke baad `l`, `r` aur shift ki ginti dekhte hain, aur phir har stretch ka jawab.

[[visual:range-and-dry-run]]

Stretch `[5, 7]` 2 shifts me `(2, 3)` aur phir `(1, 1)` banta hai, to jawab `1 << 2 = 4` hai. Stretch `[10, 13]` 3 shifts me `(5, 6)`, `(2, 3)`, `(1, 1)` banta hai, to jawab `1 << 3 = 8` hai. Stretch `[9, 9]` ko koi shift nahi chahiye, aur jawab 9 hai.

**Time complexity:** har stretch par zyada se zyada lagbhag 60 shifts, kyunki `10^18 < 2^60`, to kul `O(q · log r)`. `q = 2 · 10^4` ke liye ye lagbhag `1.2 · 10^6` seedhe steps hain, brute force ke har stretch par `10^18` tak ke muqaable.

**Space complexity:** har stretch par `O(1)`, plus output.

Dilchasp observations:

- **Range AND 2 siron se tay hota hai, par `l & r` se nahi.** Ye common binary prefix hai, jiske liye unhi 2 numbers par ek alag operation chahiye.
- **Upar ginna hamesha ek carry se guzarta hai.** `...0111` se `...1000` jaana pehle fark se neeche ka har bit palat deta hai. Wo ek pal un sab bits ko maar deta hai.
- **Yahi idea range OR deta hai.** `[l, r]` ka OR common prefix ke baad saare 1s hai, isi wajah se: `m - 1` aur `m` `k` se neeche ka har bit set karte hain.
- **`x & (x - 1)` "kya ye power of two hai" se zyada hai.** Yahan ye `r` ko ek baar me 1 set bit karke prefix tak neeche le jaata hai.
- **Jawab kabhi `l` se bada nahi.** Kisi bhi output ke liye ek jhatpat sanity check.

Humne kaise test kiya:

- Chalne wale brute force ne har chhota test jaancha: 1000 tak ke stretches, aur chhote stretches wale bade numbers.
- 1 din ke stretches jaanchte hain ki 0 shifts chalein.
- `[9, 11]` aur `[5, 7]` jaise stretches akela `l & r` pakadte hain.
- 2 ya zyada dinon wala har sample `r` se pehla alag bit rakh lena pakadta hai.
- Aise stretches jinke sire pehli baar bit 32 ya upar alag hote hain, mask me Java ka `int` shift pakadte hain.
- Nonzero AND wale lambe stretches, jaise `[2^59, 2^59 + 2^58]`, range par chalna pakadte hain, 0 par jaldi rukne ke saath bhi.
- `10^18` ke paas ke din numbers 64-bit types jaanchte hain.

Aam galtiyan:

- `l & r` print karna.
- `l` se `r` tak chalna, jaldi rukne ke saath bhi.
- `int` par `1 << c` se mask banana.
- Bit `k` rakh lena (`k + 1` ki jagah `k` bits clear karna) aur result `r` se lena.
- `l = r` hone par `__builtin_clzll(0)` call karna.
- `l` aur `r` ko `int` me rakhna, jo `10^18` nahi rakh sakta.

Is chapter ke related problems: `highest-bit-of-ids` (sabse upar ke set bit ka index, Tareeke 3 ke peeche ka auzaar), `lowest-lit-bulb` (sabse neeche ka set bit, `x & -x`, wahi bit jo `r & (r - 1)` clear karta hai) aur `flip-bit-range-mask` (64-bit shifts se bits `l..r` ka mask banana).

Interview follow-ups:

- **`[l, r]` ke har number ka OR kya hai?** Common prefix ke baad saare 1s: `l | ((1LL << c) - 1)`, jahan `c` `l ^ r` ki bit length hai.
- **`[l, r]` ke har number ka XOR kya hai?** Ek alag pattern: `0..n` ka XOR period 4 ke saath dohraata hai (`n`, 1, `n + 1`, 0), aur `[l, r]` ka XOR `0..r` ke XOR aur `0..l - 1` ke XOR ka XOR hai.
- **Agar stretch range nahi, numbers ki koi bhi list hoti to?** Tab koi shortcut nahi: sabka AND lo, `O(n)`. Subarrays par bahut se queries ho to sparse table use karo, kyunki AND idempotent hai.
- **`[l, r]` me kitne numbers me bit `b` set hai?** `2^(b + 1)` ke poore blocks aur remainder gino, ek ginti ka idea jo problem `set-bits-up-to-n` use karta hai.
- **Agar `r` `2^64 - 1` tak ho sakta to?** C++ me `unsigned long long` use karo; Java me `>>>` use karo aur `Long.compareUnsigned` se compare karo, kyunki `long` top bit ko sign padhega.

**Revision card:** `[l, r]` ka AND `l` aur `r` ka common binary prefix hai, uske baad zeros; dono ko barabar hone tak right shift karke wapas shift karo, ya jab tak `r > l`, `r &= r - 1`; 64-bit types; kabhi akela `l & r` nahi, kabhi `int` par `1 << c` nahi.

**Jab sawaal ek bahut badi range ke har number ke baare me ho, to dekho ki sire binary me pehli baar kahan alag hote hain: ek se doosre tak ginti ek aisa carry paar karti hai jo uske neeche ka har bit tay kar deta hai.**
