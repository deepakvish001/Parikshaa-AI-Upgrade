## Samasya

**Har sawaal `n` ke liye `F(n) mod 1000000007` print karo, jahan `F(0) = 0`, `F(1) = 1` aur `F(k) = F(k - 1) + F(k - 2)`. Yahan `n` `10^18` jitna bada ho sakta hai.**

```
Input:
3
0
1
10

Output:
0
1
55
```

Sequence `0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55` se shuru hota hai, to `F(0) = 0`, `F(1) = 1` aur `F(10) = 55`. Mushkil hissa ye 3 sawaal nahi hain. Mushkil `n = 10^18` jaisa sawaal hai, jahan koi loop nahi pahunch sakta.

## Samasya samjho

Turant code par mat koodo. Fibonacci ka loop sabne likha hai. Ye problem is baare me hai ki **jab loop ek arab guna lamba ho to kya karein**, aur jawab ek naye tarah ka fast power hai: matrix ka fast power.

Pehle kahani. `F(k)` `k − 1` beats ki rhythms kyun ginta hai? `W(t)` ko un rhythms ki ginti kaho jo 1 aur 2 beats ke strokes se theek `t` beats bharti hain. Aakhri stroke dekho. Agar wo chhota hai, to baaki `t − 1` beats bharta hai: `W(t − 1)` tareeke. Agar lamba hai, to baaki `t − 2` beats bharta hai: `W(t − 2)` tareeke. To `W(t) = W(t − 1) + W(t − 2)`, `W(0) = 1` (khaali rhythm) aur `W(1) = 1` ke saath. Ye 1 se khiska hua Fibonacci niyam hai: `W(t) = F(t + 1)`. 3 beats ke liye `W(3) = F(4) = 3`: chhota-chhota-chhota, chhota-lamba, lamba-chhota. Bharat ke kaviyon ne sadiyon pehle syllables ke liye theek yahi gina tha.

Ab size. Numbers har step par lagbhag `1.618` guna badhte hain (golden ratio). `F(50) = 12586269025` pehle hi `2^31 − 1` paar karta hai, `F(93)` `2^63 − 1` paar karta hai, aur `F(10^18)` me lagbhag `2 · 10^17` digits honge. Isliye hum hamesha sirf `F(n) mod 1000000007` rakhte hain.

> **Note:** Interview me jaise hi recurrence ke saath "`n` up to `10^18`" dikhe, bolo: "loop nahi chalega; mujhe `O(log n)` chahiye, to main step ko matrix ki tarah likhunga aur fast power use karunga". Details se pehle plan bolna dikhata hai ki tum pattern jaante ho.

Hal ka dhaancha, hal jaanne se pehle:

```
read q -> for each n: [[1, 1], [1, 0]]^n by fast power, entries mod M -> print its top-right entry
```

### Input ke baare me sawaal

- Kitne sawaal? **1 se 2 · 10^4 tak.**
- `n` kitna bada? **0 se 10^18 tak.** Ye 64-bit integer me aata hai (`long long` lagbhag `9.22 · 10^18` tak rakhta hai), par `int` me nahi.
- Kya `n` 0 ho sakta hai? **Haan,** aur `F(0) = 0`. Har formula ko wahan 0 dena chahiye.
- Kya poore raaste sirf remainders rakh sakte hain? **Haan.** Niyam sirf jod use karta hai, aur `(a + b) mod M = ((a mod M) + (b mod M)) mod M`. To remainders ka sequence wahi niyam follow karta hai jo sequence khud. Yahi baat neeche ke matrix products par bhi laagu hai, jo sirf jod aur guna use karte hain.

### Output ke baare me sawaal

- Kitni lines? **Har sawaal ki 1.**
- Kaunsi range? **0 se 1000000006.**
- Kya sawaal ek doosre se alag hain? **Haan.** Har `n` ka jawab apne aap, diye gaye order me, diya jaata hai, aur do baar poochhe gaye `n` ko do baar wahi line milti hai. Matrix `B` ke alawa sawaalon ke beech kuch share nahi hota.
- Kya `n > 0` ke liye jawab 0 ho sakta hai? **Haan.** Prime ke modulo sequence dohraata hai, aur modulo 1000000007 ye `n = 1000000008` par aur uske har multiple par phir 0 par aata hai. Hamare tests ye use karte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch sawaal haath se hal karte hain.

**Example 1:** `0` → `0`, `1` → `1`, `10` → `55`.

**Kyun ye example?** Ye 2 shuruaati values cover karta hai, jo nikaali nahi balki di gayi hain, aur 1 value jo sequence likh kar check ho sakti hai. Jo tareeka `n = 0` ya `n = 1` par galat hai, wo yahan dikh jaata hai.

**Example 2:** `50` → `586268941`.

**Kyun ye example?** `F(50) = 12586269025` `int` ki kshamta se bada hai, to ye pehli jagah hai jahan mod aur 64-bit types maayne rakhte hain. `12586269025 − 12 · 1000000007 = 586268941`.

**Example 3:** `1000000008` → `0`, aur `10^18` → `209783453`.

**Kyun ye example?** Pehla ek bada `n` hai jiska jawab 0 hai, jo dikhata hai ki 0 output mumkin aur sahi hai. Doosra sabse bada sawaal hai: loop ke liye lagbhag `10^18` steps, aur fast power ke liye lagbhag 60 squarings.

### Loop, aur wo kaafi kyun nahi

Shuruaati values se chalo: `a = F(k)` aur `b = F(k + 1)` rakho, aur unhe `b` aur `a + b` se badlo, har baar mod lete hue.

- `k = 0`: `a = 0, b = 1`.
- `k = 1`: `a = 1, b = 1`.
- `k = 2`: `a = 1, b = 2`.
- `k = 3`: `a = 2, b = 3`.
- ... aur 10 steps ke baad `a = 55`.

Ye sahi hai aur `n ≤ 10^6` ke liye yahi sahi solution hai. **Pehla galat mod** ise `n = 10^18` ke liye rakhna hai: `10^9` steps per second par 1 sawaal lagbhag 30 saal lega. **Par ye galat jawab deta hai!** Galat number nahi, time limit, jo barabar ginti me aata hai. **Seekh: jab `n` `10^8` se bahut aage ho, to steps ki ginti `log n` ki tarah badhni chahiye, `n` ki tarah nahi.**

**Doosra galat mod** closed formula `F(n) = (φ^n − ψ^n) / √5` hai, `φ ≈ 1.618` ke saath. Ye sundar hai, par computer par floating point use karta hai. `double` lagbhag 15 se 16 significant digits rakhta hai, to jab tak `F(n)` me usse zyada digits hon, formula pehle hi galat ho chuka hota hai, `n = 70` se thoda aage. Aur ye `2 · 10^17` digits wale number ka remainder nahi de sakta. **Seekh: modulo `M` exact jawabon ke liye integers me raho.**

### Step ek matrix ki tarah

Ye raha key idea. Sequence ka 1 step jode `(F(k), F(k − 1))` ko jode `(F(k + 1), F(k))` me le jaata hai:

```
F(k + 1) = 1 · F(k) + 1 · F(k - 1)
F(k)     = 1 · F(k) + 0 · F(k - 1)
```

Ye ek fixed 2 × 2 matrix se multiplication hai:

```
[ F(k + 1) ]   [ 1  1 ]   [ F(k)     ]
[ F(k)     ] = [ 1  0 ] · [ F(k - 1) ]
```

Us matrix ko `B = [[1, 1], [1, 0]]` kaho. Step ko `n` baar karna `B` se `n` baar multiply karna hai, jo `B^n` hai. Aur bhi accha, `B` ki powers seedhe jawab rakhti hain:

```
B^n = [[F(n + 1), F(n)], [F(n), F(n - 1)]]     for n >= 1
```

Chhote `n` ke liye check karo: `B^1 = [[1, 1], [1, 0]] = [[F(2), F(1)], [F(1), F(0)]]`. `B^2 = [[2, 1], [1, 1]] = [[F(3), F(2)], [F(2), F(1)]]`. Aam taur par, agar `B^n` ka ye roop hai, to `B^(n + 1) = B^n · B` ki top row `[F(n + 1) + F(n), F(n + 1)] = [F(n + 2), F(n + 1)]` hai, 1 step aage wahi roop. `n = 0` ke liye `B^0` identity `[[1, 0], [0, 1]]` hai, aur uski top-right entry 0 hai, jo `F(0)` hai. To **`F(n)` hamesha `B^n` ki top-right entry hai**, har `n ≥ 0` ke liye.

Isse madad kyun milti hai? Kyunki **matrix multiplication associative hai**: `B^10 = B^8 · B^2`, factors ko kaise bhi group karo. To numbers ke liye jo fast power loop use karte hain wo matrices ke liye bina badlaav chalta hai: base ka square karo, aur jab `n` ka koi bit 1 ho to use result me multiply karo. `n ≤ 10^18` ke liye ye lagbhag 60 squarings hain.

Chalo 1 product haath se karte hain taaki dikhe ki "step ka square" kya hai. `B · B`: top-left entry `B` ki pehli row guna pehla column hai, `1 · 1 + 1 · 1 = 2`. Top-right pehli row guna doosra column hai, `1 · 1 + 1 · 0 = 1`. Bottom-left `1 · 1 + 0 · 1 = 1` hai, aur bottom-right `1 · 1 + 0 · 0 = 1`. To `B^2 = [[2, 1], [1, 1]]`, aur isse multiply karna sequence ko ek saath **2 steps** aage le jaata hai: `(F(k), F(k − 1))` ban jaata hai `(2F(k) + F(k − 1), F(k) + F(k − 1)) = (F(k + 2), F(k + 1))`. Phir square karne se aisa matrix milta hai jo 4 steps chalta hai, phir 8, phir 16. 60 squarings ke baad hamare paas aisa matrix hai jo `2^60` steps chalta hai, `10^18` se zyada, aur wahan tak ka har `n` in chhalaangon me se kuch ka jod hai, `n` ke har 1 bit ke liye 1.

Theek kitni squarings? `10^18` `2^60 ≈ 1.15 · 10^18` se thoda neeche hai, to uske binary roop me 60 digits hain. Loop har binary digit par ek baar chalta hai: zyada se zyada 60 rounds, har ek me 1 squaring aur zyada se zyada 1 product.

### Brute force

```
for each question n:
    a = 0, b = 1
    repeat n times: (a, b) = (b, (a + b) mod M)
    print a
```

Ye sahi hai: `k` rounds ke baad sequence ke niyam se `a = F(k)` aur `b = F(k + 1)`. Iski keemat har sawaal me `n` rounds hai. `n = 10^18` ke liye ye `10^18` rounds hain, jabki 1 second me lagbhag `10^9` simple steps aate hain. Sabse bade size ka 1 sawaal bhi bekaar hai, aur hamare tests me aise `2 · 10^4` hain.

Barbaadi kahan hai? Har round ek hi kaam karta hai, "`B` se multiply karo". Ek hi multiplication `n` baar karna theek wahi hai jisse fast power bachata hai.

### Optimal

**Matrix fast power.** `R` (result, identity se shuru) aur `P` (`B` ki current power, `B` se shuru) rakho. `n` ke har bit ke liye, sabse neeche wale se:

```
while n > 0:
    if n is odd: R = R · P
    P = P · P
    n = n / 2
answer = R[0][1]
```

Code base ko `b` aur result ko `r` kehta hai. 2 × 2 matrices ka har product, modulo `M`, 4 entries hai:

```
z[i][j] = (x[i][0] · y[0][j] + x[i][1] · y[1][j]) mod M
```

Chalo `n = 10` ko shuru se chalaate hain. Binary me `10 = 1010`.

- Shuru: `R = [[1, 0], [0, 1]]`, `P = B = [[1, 1], [1, 0]]`, `n = 10`.
- `n = 10`, sabse neeche ka bit 0: `R` waisa hi. `P = B^2 = [[2, 1], [1, 1]]`. `n = 5`.
- `n = 5`, sabse neeche ka bit 1: `R = R · B^2 = [[2, 1], [1, 1]]`. `P = B^4 = [[5, 3], [3, 2]]`. `n = 2`.
- `n = 2`, sabse neeche ka bit 0: `R` waisa hi. `P = B^8 = [[34, 21], [21, 13]]`. `n = 1`.
- `n = 1`, sabse neeche ka bit 1: `R = B^2 · B^8 = B^10 = [[89, 55], [55, 34]]`. `P = B^16 = [[1597, 987], [987, 610]]`. `n = 0`.
- `R` ki top-right entry 55 hai, jo `F(10)` hai.

`B` ki har power 3 Fibonacci numbers rakhti hai: `B^8 = [[F(9), F(8)], [F(8), F(7)]] = [[34, 21], [21, 13]]`. Aur `R` sirf 1 bits wali powers ikattha karta hai: `10 = 8 + 2`.

`n = 0` ke liye loop kabhi nahi chalta, `R` identity rehta hai, aur top-right entry 0 `F(0)` hai. `n = 1` ke liye loop ek baar chalta hai aur `R = B`, top-right 1. Koi special case nahi chahiye, jo top-right entry padhne ki 1 wajah hai, koi aur nahi.

**Koi multiplication overflow kyun nahi kar sakta?** Har entry `M = 1000000007` se neeche rakhi jaati hai. Product ki 1 entry entries ke 2 products ka jod hai: `2 · M^2 ≈ 2.0000000280 · 10^18` se neeche. Signed 64-bit integer lagbhag `9.22 · 10^18` tak rakhta hai, to jod fit hota hai, aur hum uske turant baad mod lete hain. Margin dekho: aise 4 products ka jod abhi bhi fit hota, par 10 ka nahi. Bade matrices ke liye har product ke baad mod lo. Aur `n` khud, `10^18` tak, kabhi multiply nahi hota: hum sirf uske bits test aur shift karte hain.

**C++.**

```cpp
const long long MOD = 1000000007;

struct Mat {
    long long a[2][2];
};

Mat mul(const Mat& x, const Mat& y) {
    Mat z;
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            z.a[i][j] = (x.a[i][0] * y.a[0][j] + x.a[i][1] * y.a[1][j]) % MOD;
    return z;
}

long long fib(long long n) {
    Mat r = {{{1, 0}, {0, 1}}};
    Mat b = {{{1, 1}, {1, 0}}};
    while (n > 0) {
        if (n & 1) r = mul(r, b);
        b = mul(b, b);
        n >>= 1;
    }
    return r.a[0][1];
}
```

Function ka naam `mul` hai, library ka `pow` ya `multiply` nahi, aur `n` ek `long long` hai, kyunki `10^18` `int` me nahi aata. `MOD` integer literal `1000000007` hai, `1e9 + 7` nahi.

**Java.**

```java
static final long MOD = 1000000007L;

static long[][] mul(long[][] x, long[][] y) {
    long[][] z = new long[2][2];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            z[i][j] = (x[i][0] * y[0][j] + x[i][1] * y[1][j]) % MOD;
    return z;
}

static long fib(long n) {
    long[][] r = {{1, 0}, {0, 1}};
    long[][] b = {{1, 1}, {1, 0}};
    while (n > 0) {
        if ((n & 1) == 1) r = mul(r, b);
        b = mul(b, b);
        n >>= 1;
    }
    return r[0][1];
}
```

Matrices `long[][]` hain. `int[][]` ke saath product `x[i][0] * y[0][j]` 32 bits me nikalta aur `% MOD` se bahut pehle chupchaap wrap ho jaata, jo yahan Java ki classic galti hai.

**Ye sahi kyun hai?** Loop invariant `R · P^n = B^(original n)` banaaye rakhta hai: shuru me `R = I` aur `P = B`; jab sabse neeche ka bit 1 ho, `P` ka 1 factor `R` me le jaane se product wahi rehta hai; `n` aadha karte hue `P` ka square karne se `P^n` wahi rehta hai. Jab `n` 0 par pahunche, `R = B^(original n)`. Upar wale induction se `B^n` ki top-right entry `F(n)` hai, aur har product ke baad har entry ko modulo `M` reduce karna koi remainder nahi badalta.

### Better: fast doubling

Matrix 3 alag numbers rakhta hai, `F(k + 1)`, `F(k)` aur `F(k − 1)`, aur har product me 8 multiplications karta hai. 2 identities wahi kaam kam me karti hain:

```
F(2k)     = F(k) · (2 · F(k + 1) − F(k))
F(2k + 1) = F(k)^2 + F(k + 1)^2
```

`n` ke bits upar se chalte hue tum jode `(F(k), F(k + 1))` ko rakhte ho aur har step par `k` double karte ho, bit 1 hone par 1 jodte hue. Ye har bit par lagbhag 3 multiplications hain, 16 tak ki jagah. 1 jaal: mod ke baad `2 · F(k + 1) − F(k)` negative ho sakta hai, to product se pehle use `+ M` chahiye. Dono tareeke `O(log n)` hain; matrix nikaalna aasaan hai aur har linear recurrence tak failta hai, isliye hum use pehle sikhaate hain.

Chalo fast doubling ko bhi `n = 10` par chalaate hain, taaki 2 tareeke milaaye ja sakein. 10 ke bits upar se `1, 0, 1, 0` hain. `(F(0), F(1)) = (0, 1)` se shuru karo.

- Bit 1: `k = 0` ko double karke 0: `F(0) · (2 · 1 − 0) = 0` aur `0^2 + 1^2 = 1`, ab bhi `(0, 1)`; bit 1 hai, to ek step aur `(F(1), F(2)) = (1, 1)` tak.
- Bit 0: `k = 1` ko double karke 2: `1 · (2 · 1 − 1) = 1 = F(2)` aur `1 + 1 = 2 = F(3)`, to `(1, 2)`.
- Bit 1: `k = 2` ko double karke 4: `1 · (2 · 2 − 1) = 3 = F(4)` aur `1 + 4 = 5 = F(5)`; bit 1 hai, to step karke `(F(5), F(6)) = (5, 8)`.
- Bit 0: `k = 5` ko double karke 10: `5 · (2 · 8 − 5) = 55 = F(10)` aur `25 + 64 = 89 = F(11)`, to `(55, 89)`.

Phir se jawab 55, 3 multiplications wale 4 rounds se.

**Complexity ke dabbe.** Loop `O(n)` hai. Fast power `O(log n)` matrix products hai, har ek constant 8 multiplications: `n ≤ 10^18` ke liye lagbhag 60 squarings aur 60 tak products, to har sawaal me lagbhag 1000 multiplications aur sabse bade test ke liye `2 · 10^7`. Kyunki `n` ka har bit kam se kam dekhna to padega, `O(log n)` sabse accha mumkin hai.

## Code likho

Agar matrix aur loop saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `n` 64-bit integer ki tarah padha gaya?
- Kya `R` identity se aur `B` `[[1, 1], [1, 0]]` se shuru hota hai?
- Kya har product ki har entry modulo `M` reduce hoti hai?
- Kya matrix entries 64-bit hain, taaki 2 products aur unka jod overflow na karein?
- Kya jawab top-right entry, `R[0][1]`, hai?
- Kya `n = 0` bina special case ke 0 print karta hai?
- Kya output 1 string me bana?

**Ise brute force se milaao.** `n ≤ 50000` ke liye loop tez hai, to 2 ko random chhote `n` par aur 0 se 100 tak har `n` par milaao. Ye galat entry (top-left `F(n + 1)` deti hai) turant pakad leta hai. Ye `int` overflow tab tak nahi pakadta jab tak values `2^31 − 1` paar na karein, jo `n = 47` se hota hai; isi ke liye hamare edge tests me `46, 47, 48` aur `92, 93, 94` hain.

**Galat entry kaisi dikhti hai.** `R[0][0]` padhna Sample 1 ke liye `0, 1, 55` ki jagah `1, 1, 89` print karta hai: har jawab agla Fibonacci number hai. Ek aur aam khiskaav `B^(n − 1)` nikaal kar top-left entry padhna hai, jo `n ≥ 1` ke liye sahi hai par `n = 0` ke liye 1 print karta hai, kyunki exponent `−1` wala loop kabhi nahi chalta.

**Entry ki jagah ek vector.** Kuch log aakhri matrix ko start vector `(F(1), F(0)) = (1, 0)` se guna karna pasand karte hain: `B^n · (1, 0)` `(F(n + 1), F(n))` hai, `B^n` ka pehla column. Ye top-right entry jaisa hi number hai, kyunki `B^n` symmetric hai. Entry seedhe padhna extra product bachata hai, par vector wala nazariya tab kaam aata hai jab shuruaati values 1 aur 0 na hon, jaise 2 aur 1 se shuru hone wala sequence.

[[code-tabs]]

C++, Java aur C versions ek hi program hain: 2 × 2 matrices ke liye 1 `mul` aur fast power loop. Python version har matrix ko 4 seedhe numbers ki tarah rakhta hai aur product haath se likhta hai, kyunki ye lists aur function call se lagbhag dugna tez chalta hai; steps wahi hain. JavaScript 2 tarah se khaas hai: `10^18` tak ka `n` `2^53` se upar hai, to uske bits `BigInt` se padhe jaate hain; aur `10^9` ke paas ke 2 numbers ka product bhi `2^53` se upar hai, to `mulMod` ek factor ko 15 bits ke 2 hisson me todta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum `n` ka har bit, result `R` aur square hota base `B` dekhte hain.

[[visual:fibonacci-matrix-dry-run]]

0 ke liye loop nahi chalta. 10 ke liye base `B^2, B^4, B^8, B^16` banta hai jabki `R` `B^2` aur `B^8` uthata hai, aur `R = B^10` ki top-right entry 55 hai.

**Time complexity:** har sawaal me O(log n), loop ke lagbhag 60 rounds, to kul O(q log n), sabse bade test ke liye lagbhag `2 · 10^7` multiplications, jabki loop ke 1 sawaal ke liye `10^18` steps.

**Space complexity:** O(1): 4 numbers ke 2 matrices.

Dilchasp observations:

- **Fast power har us cheez par chalta hai jise associatively multiply kar sako.** Numbers, matrices, aur baad me permutations aur polynomials. Loop ko kabhi jaanna nahi padta ki wo kya multiply kar raha hai.
- **Matrix ek saath 3 jawab rakhta hai.** `B^n` me `F(n − 1)`, `F(n)` aur `F(n + 1)` hain, to padosi muft me milte hain.
- **Yahan order maayne nahi rakhta, problem ki kismat se.** Aam taur par matrix products commutative nahi hote: `X · Y` aur `Y · X` alag ho sakte hain. Par `R` aur `P` dono usi `B` ki powers hain, aur 1 matrix ki powers hamesha commute karti hain, to is loop me `R · P` aur `P · R` barabar hain. Alag matrices ke product ke liye wahi order rakho jo problem maange.
- **Prime ke modulo sequence dohraata hai.** Modulo 1000000007 jode `(F(k), F(k + 1))` period `2000000016` ke saath dohraate hain, aur `F(1000000008) ≡ 0`. Hamare output tests `1000000008` ke multiples par `n` (jawab 0) aur period ke multiples se `1` aur `−1` steps door (jawab 1) use karte hain.
- **Division nahi, to prime ki zaroorat nahi.** Inverses ke ulat, ye tareeka har us modulus ke liye chalta hai jo `2 · M^2` ko 64 bits ke andar rakhe, jaise `10^9`.
- **Identity matrices ka "1" hai.** `R` ko identity se shuru karna bilkul number ki power ko 1 se shuru karne jaisa hai, aur yahi `n = 0` ko bina `if` ke sahi banata hai.
- **Asal me speed.** Sabse bada test lagbhag `2 · 10^7` multiplications karta hai. C++ reference use kuch das milliseconds me khatam karta hai, 1 second ki limit ke bahut andar, aur Python wala bhi, apne haath se likhe products ke saath, 1 second se neeche rehta hai.

Humne kaise test kiya:

- Loop wale brute force ne `n = 50000` tak har chhota test check kiya.
- `n = 0, 1, 2` shuruaati values check karte hain.
- `46, 47, 48` `2^31 − 1` paar karte hain aur `int` entries pakadte hain; `92, 93, 94` mod chhodne wale solution ke liye `2^63 − 1` paar karte hain.
- Har bit set wale `n` (jaise `2^59 − 1`) loop se sabse zyada products karwaate hain.
- `10^18` ke paas aur `1000000008` ke multiples par `n` sabse bade inputs aur jawab 0 check karte hain.
- `10^18` ke paas koi bhi `n` step-by-step loop pakadta hai.

`1000000008` kahan se aaya? Aise prime `p` ke liye jiska `p mod 5` 2 ya 3 ho, ek classic result kehta hai ki `F(p + 1)` `p` ka multiple hai. Yahan `1000000007 mod 5 = 2`, to `F(1000000008) ≡ 0`, aur humne ise reference se hi check kiya. Aise tests keemti hain kyunki expected output, 0, kehna aasaan hai aur galti se sahi aana mushkil.

Kuch cases doosri nazar maangte hain:

- `n = 0` wo case hai jo "chalaak" shortcuts sabse zyada todte hain: `B^(n − 1)`, ya `k = 1` se shuru hone wala loop. Identity ki top-right entry ise sambhal leti hai.
- `n = 1` loop ko theek ek baar chalaata hai aur `R = B` par khatam hota hai. Jo loop multiply se pehle square kare, wo yahan `B^2` deta.
- `64` aur `128` jaisi 2 ki powers me sirf ek 1 bit hai, to `R` sirf ek baar, bilkul ant me, multiply hota hai. "multiply" branch ka bug baaki saare bits par chhupa rehta hai.

Aam galtiyan:

- `n` baar loop chalaana.
- Top-left entry padhna, jo `F(n + 1)` hai.
- `int` matrix entries, ya 32 bits me nikla product.
- 4 me se 1 entry par mod bhoolna.
- `B^(n − 1)` use karna aur `n = 0` todna.
- Floating point aur golden ratio use karna.

Is chapter ke related problems: `repeated-squaring-steps` (ek number ka kai baar square, matrix ki jagah number ke saath wahi loop), `power-tower-mod-prime` (fast power jahan exponent khud ek power hai) aur `geometric-sum-mod` (ek aur jod jise fast power, ya chhota matrix, `O(log n)` me badal deta hai).

Interview follow-ups:

- **`T(k) = T(k − 1) + T(k − 2) + T(k − 3)` ka kya?** Wahi idea 3 × 3 matrix `[[1, 1, 1], [1, 0, 0], [0, 1, 0]]` ke saath. Tab product ki har entry 3 products ka jod hai, `3 · M^2 ≈ 3 · 10^18` se neeche, ab bhi 64 bits ke andar.
- **`a(k) = 2 · a(k − 1) + 3 · a(k − 2)` ka kya?** Matrix `[[2, 3], [1, 0]]` ban jaata hai; coefficients top row me jaate hain.
- **Jod `F(0) + F(1) + ... + F(n)` ka kya?** Ye `F(n + 2) − 1` ke barabar hai, to ye 1 aur fast power aur aakhri `% M` se pehle ek `+ M` hai.
- **Agar recurrence me constant ho, `a(k) = a(k − 1) + a(k − 2) + 5`?** Ek teesra coordinate jodo jo hamesha 1 ho: `(a(k), a(k − 1), 1)`, aur ek 3 × 3 matrix jo use 5 guna jodta hai.
- **Doosre tareeke ke bina kaise check karoge ki `F(10^18)` sahi hai?** Identities use karo: jaise `F(2k) = F(k) · (2F(k + 1) − F(k))` tumhari nikaali values ke liye sach hona chahiye, jo zyaadatar galtiyan pakadta hai.
- **Seedha loop sahi jawab kab hai?** Jab `n ≤ 10^6` ke aas-paas ho aur sawaal kam hon; tab ye simple hai aur galat karne ko koi matrix nahi. Bahut se sawaal aur `n ≤ 10^6` ke saath, `F(0..n)` ki table ek baar bharo aur har sawaal lookup se do.

**Revision card:** `B = [[1, 1], [1, 0]]`; `B^n = [[F(n + 1), F(n)], [F(n), F(n − 1)]]`; har entry mod `M` ke saath identity se fast power; jawab `R[0][1]`; lagbhag 60 squarings; har entry `M^2` se neeche ke 2 products ka jod hai, to `2.1 · 10^18` se neeche.

**Jab recurrence chalne ke liye bahut lamba ho, to 1 step ko matrix ki tarah likho, aur fast power ko 2 ki powers me steps lene do.**
