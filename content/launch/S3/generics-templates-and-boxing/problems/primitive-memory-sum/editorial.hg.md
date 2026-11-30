## Samasya

**Ek formula `n` values banata hai: `a_1 = (A · s + C) mod (10^9 + 1)` aur `a_i = (A · a_(i−1) + C) mod (10^9 + 1)`. `i` = 1 se `n` tak `a_i · a_(n+1−i)` ka jod, 10^9 + 7 ke modulo me, 64 MB memory limit ke saath print karo.**

```
Input:
5 7 3 2

Output:
227477
```

Formula 23, 71, 215, 647 aur 1943 deta hai: jaise 3 · 7 + 2 = 23 aur 3 · 23 + 2 = 71. Stall 1 stall 5 ke saamne hai, stall 2 stall 4 ke saamne, aur stall 3 apne hi saamne. To jod 23 · 1943 + 71 · 647 + 215 · 215 + 647 · 71 + 1943 · 23 = 227477 hai.

## Samasya samjho

Turant code par mat koodo. Yahan ka hisaab simple hai. Asli sawaal statement ki aakhri line me chhupa hai: memory limit. Chalo dheere padhte hain aur pehle sawaal poochhte hain.

> **Note:** Memory limit samasya ka hissa hai, bilkul time limit ki tarah. Jab statement jaan-boojh kar iska zikr kare, to wo bata raha hai ki seedha data structure shayad na samaaye. Code likhne se pehle bytes gin lo.

Statement ko tod kar dekho:

- **Input chhota hai, data nahi.** Hum sirf 4 numbers padhte hain, par program khud `n` values banata hai, 5 · 10^6 tak.
- **Har value pichhli value par tiki hai.** `a_i` jaanne ke liye pehle `a_(i−1)` nikaalna padta hai. Jo hum jaante hain usse seedha `a_n` par koodne ka koi raasta nahi.
- **Stall `i` stall `n + 1 − i` ke saath pair hai.** Pehla aakhri ke saath, doosra aakhri se doosre ke saath, aur aise hi.
- **Jod saare `n` stalls par chalta hai.** To aamne-saamne ke har pair ko 2 baar gina jaata hai: har taraf se ek baar. Odd `n` ka beech wala stall ek baar gina jaata hai.
- **Jawab 10^9 + 7 ke mod me liya jaata hai.**

Hal pata nahi, par dhaancha pata hai:

```
make a_1 .. a_n with the formula and keep them
sum a_i * a_(n+1-i) mod 10^9 + 7
print it
```

### Input ke sawaal

- `n` kitna bada? **5 · 10^6 tak.**
- Value kitni badi? **0 se 10^9 tak,** `mod (10^9 + 1)` ki wajah se. Ye 32-bit `int` me aati hai, jiski limit 2147483647 hai.
- Formula ke andar `A · x + C` kitna bada? **10^6 · 10^9 + 10^9 tak, lagbhag 10^15.** Ye `int` me nahi aata. Formula 64 bit me nikaalna hoga.
- Kya values rakhne se bach sakte hain? **Aasaani se nahi.** Stall 1 ko `a_n` chahiye, aur `a_n` sabse aakhir me banta hai. Jab aakhir me `a_n` milta hai, tab hume `a_1` phir chahiye. To hum values rakhte hain.

### Output ke sawaal

- 1 inaam kitna bada? **10^9 · 10^9 = 10^18 tak.** Signed 64-bit integer 2^63 − 1 tak jaata hai, lagbhag 9.22 · 10^18, to 1 inaam aa jaata hai.
- Mod se pehle jod kitna bada? **5 · 10^6 · 10^18 = 5 · 10^24 tak.** Ye kisi fixed-size type me nahi aata. To mod chalte-chalte lena hoga.

Ab kaam pata hai, aur 2 khatre bhi: memory aur overflow. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote case haath se karte hain.

**Example 1:** `5 7 3 2` → values 23, 71, 215, 647, 1943 → 227477.

**Kyun ye example?** Itna chhota hai ki har step haath se jaancha ja sake, aur `n` odd hai, isliye isme beech wala stall hai.

**Example 2:** `10 1000000000 1 0` → har value 10^9 hai → 490.

**Kyun ye example?** A = 1 aur C = 0 ke saath formula baar-baar s hi deta hai, isliye saari 10 values 10^9 hain. Har inaam 10^18 hai, jitna bada inaam ho sakta hai. Ye dikhata hai ki jod kitni jaldi 64 bit se bahar nikalta hai.

**Example 3:** `8 46341 1 0` → har value 46341 hai.

**Kyun ye example?** 46341 · 46341 = 2147488281, jo 2^31 − 1 = 2147483647 se zara aage hai. Ye sabse chhota square hai jo 32-bit `int` me nahi aata. 46340 ke saath square 2147395600 hai, jo abhi bhi aata hai.

**Example 4:** `1 1000000000 1 0` → 49.

**Kyun ye example?** 1 stall ke saath stall apne hi saamne hai, aur jod 1 square hai. 10^18 mod (10^9 + 7) 49 hai, kyunki 10^9 ≡ −7 aur (−7) · (−7) = 49.

Chalo Example 1 poora chalate hain. A = 3 aur C = 2 ke saath:

- a_1 = 3 · 7 + 2 = 23.
- a_2 = 3 · 23 + 2 = 71.
- a_3 = 3 · 71 + 2 = 215.
- a_4 = 3 · 215 + 2 = 647.
- a_5 = 3 · 647 + 2 = 1943.

Inme se koi 10^9 + 1 se aage nahi jaata, isliye mod abhi kuch nahi badalta. Ab inaam. Stall 1 aur 5 23 · 1943 = 44689 dete hain, aur ye inaam 2 baar aata hai, ek baar stall 1 ke liye aur ek baar stall 5 ke liye. Stall 2 aur 4 71 · 647 = 45937 dete hain, ye bhi 2 baar. Stall 3 215 · 215 = 46225 deta hai, 1 baar. Jod 2 · 44689 + 2 · 45937 + 46225 = 89378 + 91874 + 46225 = 227477 hai.

Observations:

- Aamne-saamne ke stall same product dete hain, isliye hum sirf pehle aadhe par chal sakte hain: `i` aage se, `j` peeche se, 2 · a_i · a_j jodo, aur `n` odd ho to beech ka square ek baar jodo.
- Hume saari values rakhni hain, ya kam se kam aadhi. Memory yahin jaati hai.
- Har guna 64 bit me hona chahiye, aur jod ko har step par 10^9 + 7 ke mod me chhota karna chahiye.

Ab lalchane wala galat mod. "1 inaam `long` me aa jaata hai, to sab `long` me jodo aur aakhir me ek baar mod lo." Har step ka ek mod bachta hai. **Lekin ye galat jawab deta hai!** Example 2 lo. Har inaam 10^18 hai, aur 10 inaam 10^19 banate hain. `long` 2^63 − 1 ≈ 9.22 · 10^18 par khatam hota hai, to jod 10th inaam par usse aage nikal jaata hai. Java aur C++ rukte nahi: jod ghoom kar negative number ban jaata hai, aur negative number ka aakhri `% P` bhi negative hota hai. Program 490 ki jagah kachra print karta hai. Ilaaj hai har inaam ko jodne se pehle mod P me chhota karo, aur har jod ke baad sum ko bhi. Tab sum hamesha 3 · (10^9 + 7) se neeche rehta hai, limit se bahut door.

### Brute force

Seedha tareeka values ko bhasha ki roz wali list me rakhta hai: Python `list`, ya Java `ArrayList<Integer>`, aur products jodta hai:

```
a = empty list
x = s
repeat n times:
    x = (A * x + C) mod (10^9 + 1)
    append x to a
answer = sum of a[i] * a[n-1-i] for all i, mod 10^9 + 7
```

Ye saaf-saaf sahi hai, aur iska time theek hai: O(n), lagbhag 10^7 simple steps. Dikkat memory ki hai. Chalo bytes ginte hain.

Java me `ArrayList<Integer>` `int` values nahi rakh sakti. Wo `Integer` objects ke references rakhti hai. Har `add(x)` value ko box karta hai: heap par ek naya `Integer` object banata hai. `Integer` cache sirf −128 se 127 tak hai, aur hamari values 10^9 tak jaati hain, isliye lagbhag har value ko apna box milta hai.

- 1 `Integer` object: 12-byte header plus 4-byte `int`, yaani 16 bytes.
- List me uska 1 reference: 4 bytes (itne chhote heap par Java 4-byte references use karta hai).
- List bharne par 1.5 guna badhti hai, isliye uske ek tihaai tak slots khaali spare jagah hote hain.

5 · 10^6 values ke liye ye 80 MB ke box hain, plus 20 MB se 30 MB references. Kul 100 MB se zyada, jabki limit 64 MB hai. Program `OutOfMemoryError` se mar jaata hai: memory limit verdict. Python list aur bhi buri hai: har Python `int` object 28 bytes leta hai aur har list slot 8 bytes.

> **Note:** Boxing code me dikhti nahi. `list.add(x)` `a[i] = x` jitna sasta dikhta hai, par har baar ek object banata hai. 10^5 values par kisi ko pata nahi chalta. 5 · 10^6 values par box apne andar ke numbers se 5 guna memory lete hain.

### Optimal

Idea brute force jaisa hi hai. Sirf storage badalta hai: hum values ko simple 4-byte integers ki tarah paas-paas rakhte hain, bina objects ke. Har value zyada se zyada 10^9 hai, isliye 4 bytes kaafi hain, aur 5 · 10^6 values 20 MB leti hain. 5 · 10^6 values ka memory budget ye hai:

- Java me `int[]`, C++ me `vector<int>`: har value 4 bytes, **20 MB**.
- `long[]`, `vector<long long>`: har value 8 bytes, 40 MB.
- `ArrayList<Integer>`: har value lagbhag 20 bytes, plus spare jagah, **100 MB se zyada**.

**C++ template.** C++ reference storage type ko template parameter banata hai:

```cpp
template <typename Store>
long long pairSum(int n, long long s, long long A, long long C) {
    vector<Store> a(n);           // n * sizeof(Store) bytes
    long long x = s;
    for (int i = 0; i < n; i++) {
        x = (A * x + C) % M;
        a[i] = (Store)x;
    }
    long long total = 0;
    for (int i = 0, j = n - 1; i < j; i++, j--)
        total = (total + 2 * ((long long)a[i] * a[j] % P)) % P;
    if (n % 2 == 1) {
        long long mid = a[n / 2];
        total = (total + mid * mid % P) % P;
    }
    return total;
}
```

`main` `pairSum<int>(n, s, A, C)` bulata hai. Template chunaav ko saaf dikhata hai: vector `n * sizeof(Store)` bytes leta hai, to `pairSum<int>` 20 MB leta hai aur `pairSum<long long>` 40 MB leta. Hisaab `Store` par tika nahi hai: `x`, `total` aur har product `long long` hain. Values sirf 4 bytes me **rakhi** jaati hain. Yahi asli bantwaara hai: chhota rakho, chauda hisaab karo.

Is code ki 2 baatein bahut maayne rakhti hain.

Pehli, `vector<Store> a(n)` vector ko 1 step me theek `n` slots ke saath banata hai. Iski tulna khaali vector par `push_back` se karo. Bhara hua vector apni capacity double karta hai: do guna bada naya block leta hai, purane items copy karta hai, aur tab jaakar purana block chhodta hai. Ek pal ke liye dono block zinda hote hain. `long long` values ke saath 2^22 slots (32 MB) se 2^23 slots (64 MB) tak badhne ko us pal 96 MB chahiye, aur program `std::bad_alloc` ke saath fail hota hai, memory limit verdict. Vector ko ek baar size dena, ya pehle `reserve(n)` bulana, extra copy se bachata hai.

Doosri, `(long long)a[i] * a[j]`. Cast ke bina `a[i] * a[j]` 2 `int` values ka guna hai, to C++ ise 32 bit me nikaalta hai. Example 3 ise todta hai: 46341 · 46341 = 2147488281 nahi aata, aur product kahin rakhne se **pehle** hi overflow ho jaata hai. `long long total` likhne se madad nahi milti, kyunki overflow `=` ki right side par hota hai. Cast pehle operand ko 64-bit banata hai, to poora product 64 bit me hota hai.

**Java ka chunaav: jaan-boojh kar `int[]`.** Java generics primitives nahi rakh sakte, isliye `ArrayList<Integer>` jaisa generic container hamesha box karta hai. Kuch hazaar values ke liye suvidha ki ye sahi keemat hai. Yahan nahi, isliye Java reference simple `int[] a = new int[n]` leta hai: 20 MB, koi object nahi, koi boxing nahi. Ye soch-samajh kar chuna gaya primitive hai, aur is samasya ka mukhya sabak yahi hai. Hisaab C++ jaisa hai: `(long) a[i] * a[j] % P`, cast pehle operand par.

Kaise pata ki `int[]` aa jaata hai? Java yahan 64 MB ke heap ke saath chalta hai. 20 MB ka array 1 object hai, aur baaki program ko thoda sa hi chahiye. Boxed list ko 100 MB se zyada chahiye. Farak chhota nahi; ye 5 guna hai.

> **Note:** "Chhota rakho, chauda hisaab karo." Har value ko us sabse chhote type me rakho jo use rakh sake (lagbhag 2 · 10^9 tak ki values ke liye `int`), aur har product ke andar 64 bit me cast karo. Storage saari `n` values ke liye memory leta hai; ek chauda temporary kuch nahi leta.

**Jod surakshit kyun rehta hai.** Har step ke baad `total` P = 10^9 + 7 se neeche hai. Chhota kiya inaam bhi P se neeche hai, to uska 2 guna 2P se neeche. Inka jod 3P se neeche hai, lagbhag 3 · 10^9, jo 64 bit me aaram se aata hai. Phir `% P` use dobara P se neeche le aata hai. To koi step 2^63 − 1 ke paas bhi nahi jaata.

**Python, JavaScript aur C.** 5 · 10^6 numbers ki Python list ko 64 MB se kahin zyada chahiye, kyunki har number ek object hai. Python reference standard library ka `array("i")` leta hai: ye simple 4-byte integers rakhta hai, Java ke `int[]` jaisa. Python integers kabhi overflow nahi hote, isliye hisaab me koi saavdhani nahi chahiye, sirf storage me. JavaScript me bhi yahi auzaar hai: `Int32Array` 4-byte integers rakhta hai. Par JavaScript numbers doubles hain, sirf 2^53 tak exact, aur product 10^18 tak ja sakta hai. Isliye JavaScript reference ek chhote helper se guna karta hai jo `b` ko 15 bit ke upar aur neeche wale aadhe me todta hai: har aadha product 2^45 se neeche rehta hai, jo exact hai. C `n` ints ke liye `malloc` leta hai, 20 MB, aur hisaab ke liye `long long`, C++ jaisa.

## Code likho

Agar storage saaf hai, to code chhota hai. Pehle sanity checks:

- Kya values **4-byte** integers me rakhi hain (`int[]`, `vector<int>`, `array("i")`, `Int32Array`)?
- Kya C++ vector ko **ek baar** size diya, bina `push_back` growth ke?
- Kya formula `A * x + C` **64 bit** me nikalta hai?
- Kya har product **pehle** operand par 64 bit me cast hota hai: `(long long)a[i] * a[j]`, `(long) a[i] * a[j]`?
- Kya har inaam jodne se **pehle** 10^9 + 7 ke mod me chhota hota hai, aur jod baad me?
- Odd `n` ke liye, kya beech ka square **ek baar** juda, aur baaki har pair **2 baar**?

[[code-tabs]]

C++ aur Java references line-by-line milte hain: values banao, `i` ko aage se aur `j` ko peeche se chalao, beech ka square jodo. C++ version walk ko `pairSum<Store>` template ke andar rakhta hai aur use `int` ke saath bulata hai. Java version sab kuch `main` me rakhta hai aur `int[]` par kaam karta hai.

> **Note:** Java me har us container ka type jaancho jisme tum laakhon values bharte ho. `List<Integer>`, `Map<Integer, Integer>` aur `Integer[]` sab box karte hain. `int[]` aur `long[]` nahi.

## Jaancho aur seekho

Chalo code ko pehle sample, `5 7 3 2`, par chalate hain. Hum values ko rakhte hue dekhte hain, phir 2 pointers ko beech me milte hue.

[[visual:lane-pairs-dry-run]]

Formula `a` ko 23, 71, 215, 647 aur 1943 se bharta hai. Phir `i = 0` aur `j = 4` 2 · 23 · 1943 = 89378 jodte hain. Phir `i = 1` aur `j = 3` 2 · 71 · 647 = 91874 jodte hain, to `total` = 181252. Pointers index 2 par milte hain, `n` odd hai, aur beech ka square 215 · 215 = 46225 `total` ko 227477 tak le jaata hai.

**Time complexity:** O(n): formula ke 5 · 10^6 steps aur 2.5 · 10^6 pairs.

**Space complexity:** O(n) values, har ek 4 bytes: sabse bade `n` ke liye 20 MB.

Dilchasp observations:

- **Wahi O(n) paas bhi ho sakta hai aur fail bhi.** Brute force aur optimal hal same steps karte hain. Sirf har value ke bytes alag hain, aur wahi verdict tay karta hai.
- **Template ek keemat ko dikha sakta hai.** `pairSum<int>` aur `pairSum<long long>` alag `sizeof` wala same code hain. Type chunna memory chunna hai.
- **Dekhne ko 2 overflow hain,** aur dono surakshit dikhne wali jagah chhupe hain: 2 `int` values ka product, aur kai 64-bit products ka jod.

Humne kaise test kiya:

- Brute force, Python ke exact integers wali simple list aur aakhir me 1 mod, ne har chhota test jaancha.
- `n` = 5 · 10^6 aur badi values wale tests Java me `ArrayList<Integer>` aur C++ me `push_back` se badhaya `vector<long long>` pakadte hain: dono 64 MB se bahar ho jaate hain.
- 46341 jaisi values wale, aur har value 10^9 wale tests 32-bit product aur sirf aakhir me mod liya jod pakadte hain.
- Odd aur even `n`, aur `n` = 1 wale tests beech ka stall jaanchte hain.

Aam galtiyan:

- Laakhon values ke liye `ArrayList<Integer>` ya `Integer[]`.
- 64-bit cast ke bina `a[i] * a[j]`.
- Mod sirf aakhir me lena.
- Bhool jaana ki aamne-saamne ka har pair 2 baar ginta hai, ya beech ke stall ko 2 baar ginna.
- `A * x + C` ko `int` me nikaalna.

Is chapter ki related samasyayein: `two-type-stacks` (ek generic stack jahan 10^5 values ko box karna sahi keemat hai) aur `top-frequency-value` (jahan `int[]` `Integer ==` ke jaal se bhi bachata hai).

Interview follow-ups:

- **Kya sirf aadhi values rakh sakte hain?** Haan. a_1 se a_k tak rakho, jahan k = ⌈n/2⌉. Phir formula chalate raho: agli bani value a_(k+1) hai, jo beech ke paas ki ek rakhi value ke saamne hai, aur har agli value aage ki taraf 1 jagah paas wali rakhi value ke saamne hai. Memory 10 MB tak gir jaati hai.
- **Agar values 10^18 tak jaati to?** Tab har value ko 8 bytes chahiye: `long[]` ya `vector<long long>`, 40 MB. Har product ko 128 bit, ya dhyan se kiya multiply-mod chahiye.
- **Agar `n` 10^8 hota to?** `int[]` ko bhi 400 MB chahiye, aur uska aadha bhi 200 MB hai. Ek raasta checkpoints hai: sirf har 1000th value rakho. Aage wala pointer bas formula aage chalata hai. Peeche wale pointer ke liye, 1000 values ka 1 block uske checkpoint se ek chhote buffer me dobara banao aur us buffer par ulta chalo, block ke baad block. Formula lagbhag 2 guna baar chalta hai, par memory lagbhag 400 KB checkpoints plus 1 buffer tak gir jaati hai.
- **Java ka heap pakki limit kyun hai?** JVM ko ek fixed maximum heap milta hai (yahan 64 MB). Jab wo bhar jaaye aur garbage collector kuch na chhuda sake, to wo `OutOfMemoryError` phenkta hai, bhale machine par memory khaali ho.

**Revision card:** 4-byte storage (`int[]`, `vector<int> a(n)`, `array("i")`): 20 MB; boxed lists 100 MB se zyada; pehle operand par 64 bit me cast; jodne se pehle har inaam ka mod; `i` ko aage se aur `j` ko peeche se chalao.

**Chhota rakho aur chauda hisaab karo. Container chunne se pehle har value ke bytes gino, aur memory limit surprise nahi rehti.**
