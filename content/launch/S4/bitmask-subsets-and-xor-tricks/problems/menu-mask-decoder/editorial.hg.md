## Samasya

**Ek menu me `n` dishes hain, 0 se numbered. Har order 1 number `m` ban kar aata hai: `m` ka bit `i` theek tab 1 hai jab dish `i` order me hai. Har order ke liye uski dishes ke naam menu ke order me print karo, phir total price, ya `none 0` jab order khaali ho.**

```
Input:
4
dal 40
roti 10
paneer 90
lassi 35
3
5
0
14

Output:
dal paneer 130
none 0
roti paneer lassi 135
```

Code 5 base 2 me `0101` hai. Right se padho: bit 0 1 hai, bit 1 0 hai, bit 2 1 hai aur bit 3 0 hai. To order hai dish 0 (`dal`) aur dish 2 (`paneer`), aur total `40 + 90 = 130`. Code 0 me koi bit set nahi, to wo `none 0` print karta hai. Code 14 `1110` hai: bits 1, 2 aur 3 set hain, to order hai `roti`, `paneer` aur `lassi`, `10 + 90 + 35 = 135` ka.

## Samasya samjho

Ye problem 1 idea ke baare me hai jis par poora chapter khada hai: **ek whole number ek set ko represent kar sakta hai**. Koi bhi code likhne se pehle ye idea bilkul saaf kar lete hain, kyunki chapter ki har agli problem isi ko use karti hai.

13 jaisa number base 2 me `1101` likha jaata hai. Us form ke har digit ko **bit** kehte hain, aur hum bits ko **0 se number karte hain, right se shuru karke**. Bit 0 1s wala digit hai, bit 1 2s wala, bit 2 4s wala, bit 3 8s wala. To 13 `8 + 4 + 1` hai, aur uske bits 0, 2 aur 3 1 hain jabki bit 1 0 hai.

Ab `n` dishes ko ek row me `n` boxes socho, dish `i` ke liye box `i`. Ek order kuch boxes me tick lagata hai. Agar ticks ko bits ki tarah likhen, box `i` me tick matlab bit `i` 1, to poora order 1 number ban jaata hai. Us number ko **mask** ya **bitmask** kehte hain: wo har bina tick wali dish ko chhupata hai aur har tick wali ko dikhata hai. `n` dishes ke saath theek `2^n` alag masks hain, 0 (kuch tick nahi) se `2^n - 1` (sab tick) tak, aur har mask ek alag order hai. Isi liye waiters kisi bhi order ke liye 1 number use kar sakte hain.

Hamara kaam ulti disha hai. Humein number diya hai, aur set wapas nikaalna hai: kaunse boxes tick hain, unhe kis order me print karna hai, aur saath me unki keemat kya hai.

Wo details pakki karte hain jin par output tika hai:

- **Dishes 0 se numbered hain.** Input ki pehli dish dish 0 hai aur bit 0, sabse neeche wale bit, ki hai. Ye statement ki sabse zaroori line hai. Agar dimaag me dishes ko 1 se gino, to har jawab khisak jaata hai.
- **Menu order me print karo.** Pehle dish 0, phir dish 1, aur aage. Ye badhte bit index ka order hai, jo likhe hue binary form me *right se left* hai.
- **Khaali order khaas hai.** `m = 0` ke liye print karne ko koi naam nahi, to statement shabd `none` maangta hai, phir total 0.
- **Total chhota hai.** Zyada se zyada 20 dishes, har ek zyada se zyada 10^5 rupaye, matlab `2 · 10^6`, 32-bit limit lagbhag `2.1 · 10^9` se bahut neeche. Simple `int` kaafi hai. Yahan 64-bit ki zaroorat nahi, aur *kyun* ye jaanna accha hai, aadat se har jagah `long long` lagaane ke bajaye.

Solution ka dhaancha:

```
read the menu -> for each code m: for i = 0 .. n-1: is bit i of m set? -> collect names and add prices -> print
```

> **Note:** Bits 0 se right se number hote hain, sabse neeche wala bit pehle. "Bit `i`" ka matlab hamesha wo digit hai jiski value `2^i` hai. Jab statement item `i` ko bit `i` se jodta hai, to item 0 sabse neeche wala bit hai, aur input ka pehla item item 0 hai.

### Input ke baare me sawaal

- Kitni dishes? **1 se 20 tak.** To mask `2^20 = 1048576` se kam hai, jo aaraam se `int` me aata hai.
- Kya 2 dishes ka naam same ho sakta hai? **Nahi.** Naam sab alag hain, aur koi bhi `none` nahi hai, to output ka shabd `none` kabhi kisi dish se confuse nahi hota.
- Code kya ho sakta hai? **0 se `2^n - 1` tak koi bhi number.** Code me position `n` ya usse upar kabhi bit set nahi hota, to "jo dish hai hi nahi" wala case nahi aata.
- Kitne codes? **3000 tak.** Isse output 1 MB se neeche rehta hai, tab bhi jab har order me saari 20 dishes hon.

### Output ke baare me sawaal

- Kitni lines? **Theek `q`,** har code ki 1, input ke order me.
- Shabdon ke beech kya? **Single spaces,** aur total line ka aakhri shabd.
- Kya kai output sahi ho sakte hain? **Nahi.** Menu order naamon ka order tay kar deta hai.

Ab task pata hai. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch codes haath se decode karte hain, dheere, jaise ek beginner ko karna chahiye.

**Example 1:** menu `dal 40, roti 10, paneer 90, lassi 35` aur codes 5, 0, 14 → `dal paneer 130`, `none 0`, `roti paneer lassi 135`.

**Kyun ye example?** Isme ek order neeche wale sire se hai (bit 0 andar), khaali order hai, aur ek order upar wale sire se hai (bit 0 bahar, bit 3 andar). Jo program dishes ko 1 se gine wo pehli aur aakhri line galat karta hai, aur jo `none` bhool jaaye wo beech wali line galat karta hai.

**Example 2:** menu `chai 15, samosa 20, jalebi 25` aur codes 7, 4, 1 → `chai samosa jalebi 60`, `jalebi 25`, `chai 15`.

**Kyun ye example?** 7 `111` hai, poora order. 4 `100` hai, sirf sabse upar wala bit, jo *aakhri* dish `jalebi` hai. 1 `001` hai, sirf sabse neeche wala bit, *pehli* dish `chai`. Ye jodi, 4 aur 1, bits ki disha ka sabse saaf test hai: jo digit kaagaz par pehle likhte ho wo aakhri dish ka hai.

**Example 3:** menu `idli 30, dosa 50, vada 20, upma 25, poha 15` aur codes 16, 31, 10 → `poha 15`, `idli dosa vada upma poha 140`, `dosa upma 75`.

**Kyun ye example?** 16 `10000` hai, ek akela upar wala bit. 31 `11111` hai, saari 5 dishes. 10 `01010` hai, bit 1 se shuru karke har doosri dish. Wo aakhri code binary me palindrome nahi hai, to use galat disha se padhne par alag jawab aata hai.

Chalo Example 1 ke code 14 par index 0 se shuru karte hain aur use haath se, bit by bit, decode karte hain. Kisi number ka bit `i` padhne ke liye number ko `2^i` se divide karo (remainder chhod do) aur dekho ki result odd hai ya nahi.

- Bit 0: `14 / 1 = 14`, even, to bit 0 0 hai. `dal` bahar.
- Bit 1: `14 / 2 = 7`, odd, to bit 1 1 hai. `roti` andar, total 10.
- Bit 2: `14 / 4 = 3`, odd, to bit 2 1 hai. `paneer` andar, total 100.
- Bit 3: `14 / 8 = 1`, odd, to bit 3 1 hai. `lassi` andar, total 135.

Order hai `roti paneer lassi 135`. Dhyaan do ki hum bit 0 se upar ki taraf chale, aur wahi menu order hai. Koi sorting nahi chahiye: agar bits ko badhte order me test karo aur bit milte hi naam print karo, to naam apne aap sahi order me aate hain.

Observations:

- **Har dish 1 bit se tay hoti hai,** baaki se alag. Koi search nahi, har code par sirf `n` chhote haan/na sawaal.
- **`i` ko 0 se `n - 1` tak chalane se menu order muft me milta hai.**
- **Code 0 hi akela code hai jisme koi dish nahi.** Har doosre code me kam se kam 1 bit set hai.
- **Total zyada se zyada `2 · 10^6` hai,** to 32-bit integers ke saath overflow mumkin hi nahi.

### Brute force

Maan lo tumhe abhi bits par bharosa nahi. Tum jaante ho ki har order menu ka koi subset hai, aur subset `S` ka code "`S` ki har dish `i` ke liye `2^i` ka jod" hai. To pehla natural idea: **har subset try karo, uska code nikaalo, aur us par ruko jo `m` ke barabar ho**.

```
for each code m:
    for every subset S of the n dishes:     // 2^n subsets
        c = 0
        for each dish i in S: c = c + 2^i
        if c == m: print the names of S and their total; stop
```

Ye sahi hai, kyunki 2 alag subsets ke hamesha 2 alag codes hote hain (base 2 ke digits unique hain), to theek 1 subset match karta hai.

Kitna slow hai? `n = 20` ke liye `2^20`, lagbhag 10^6, subsets hain, aur har ek ka code nikaalne me 20 tak steps. Ye **1 order ke liye** lagbhag `2 · 10^7` steps hai. 3000 orders ke saath lagbhag `6 · 10^10` steps, jo C++ me bhi minutes lega. Aur ye search poori barbaadi hai: code humein subset pehle se *bata* raha hai. Hum wo cheez dhoondh rahe hain jo saamne kaagaz par likhi hai.

Tests check karne wala brute force, `brute.py`, isi soch ka naram roop hai: wo `m` ko 2 se baar baar divide karke base 2 me likhta hai, digits sabse neeche wale se ikatthe karta hai, aur digit `i` 1 hone par dish `i` tick karta hai. Ye bilkul upar wala haath ka tareeka hai, aur check karne ke liye kaafi fast hai.

> **Note:** "Jawab dhoondhne" wala brute force kabhi kabhi wo cheez dhoondh raha hota hai jo input pehle se de raha hai. Saare subsets par loop lagaane se pehle poochho ki kya subset input me kisi aur roop me likha hai. Yahan likha hai: mask *hi* subset hai.

### Optimal

Humein 1 fast sawaal chahiye: **kya `m` ka bit `i` 1 hai?** Programs ise shift aur AND operators se answer karte hain, jo tumne bit manipulation chapter me dekhe.

- `m >> i` `m` ko `i` jagah right shift karta hai. Isse bits 0 se `i - 1` gir jaate hain aur bit `i` position 0 par aa jaata hai. Ye `2^i` se divide karke remainder chhodne jaisa hi hai, bilkul hamara haath ka tareeka.
- `x & 1` `x` ka sirf bit 0 rakhta hai. Ye 1 hai jab `x` odd ho aur 0 jab `x` even ho.

To `(m >> i) & 1` theek tab 1 hai jab `m` ka bit `i` 1 ho. Barabar ka test hai `m & (1 << i)`: `1 << i` wo number hai jisme sirf bit `i` set hai (wo `2^i` hai), aur AND `m` ka bit `i` rakhta hai aur baaki sab saaf kar deta hai. Result `2^i` hai jab bit set ho aur 0 jab na ho. Dhyaan do ki bit set hone par ye **1 nahi** hai (jab tak `i = 0` na ho), to ise 0 se compare karna hai, kabhi 1 se nahi.

Chalo Example 1 ko is test ke saath chalaate hain.

Code 5, binary me `0101`:

- `i = 0`: `5 >> 0 = 5`, `5 & 1 = 1`. `dal` lo, total 40.
- `i = 1`: `5 >> 1 = 2`, `2 & 1 = 0`. `roti` chhodo.
- `i = 2`: `5 >> 2 = 1`, `1 & 1 = 1`. `paneer` lo, total 130.
- `i = 3`: `5 >> 3 = 0`, `0 & 1 = 0`. `lassi` chhodo.

Line hai `dal paneer 130`.

Code 0: har test 0 deta hai, kuch nahi liya jaata, to hum `none 0` print karte hain.

Code 14, binary me `1110`: bits 1, 2 aur 3 1 dete hain, bit 0 0 deta hai, to line hai `roti paneer lassi 135`. Ye expected output ki wahi 3 lines hain.

**Ye sahi kyun hai?** Har `i` ke liye `(m >> i) & 1` `m` ka bit `i` hai, aur statement ke hisaab se wo bit theek tab 1 hai jab dish `i` order me ho. Loop ye sawaal 0 se `n - 1` tak har `i` ke liye poochhta hai, to har chuni hui dish mil jaati hai aur koi aur dish nahi li jaati. Naam `i` badhne ke saath jode jaate hain, to wo menu order me aate hain. Total theek unhi dishes ki prices ka jod hai. Jab koi bit set nahi, to list khaali hai aur hum khaas shabd print karte hain.

Kitna fast hai? Har code `n` tests leta hai, to saare codes `q · n`, zyada se zyada `3000 · 20 = 60000` tests. Ye kuch bhi nahi.

Ab lalchaane wale galat mod. Har ek asli galti hai jo learners apni pehli mask problem par karte hain, aur har ek tests pakad lete hain.

**Galat mod 1: dishes ko 1 se number karna.** Hum aamtaur par 1 se ginte hain, to dishes ko `name[1..n]` me rakhna aur dish `i` ke liye bit `i` test karna natural lagta hai. Code 5 par ye bits 1 se 4 test karta hai, sirf bit 2 paata hai, aur `roti 10` print karta hai. **Par ye galat jawab deta hai!** Statement pehli dish ko bit 0 se jodta hai. Seekh: jab items ko 1-based rakhte ho, to position `i` wala item bit `i - 1` ka hai. Unhe 0-based rakhna aasaan hai, taaki item `i` aur bit `i` ka index same ho.

**Galat mod 2: precedence ka jaal.** C++ (aur C) me line

```cpp
if (m & (1 << i) == 1)
```

wo matlab nahi rakhti jo dikhti hai. Operator `==` `&` se **zyada kas ke** bandhta hai, to compiler ise `m & ((1 << i) == 1)` padhta hai. `i = 0` ke liye `(1 << 0) == 1` true hai, yaani 1, to test `m & 1` hai, kismat se sahi. Har doosre `i` ke liye `(1 << i) == 1` false hai, yaani 0, to test `m & 0 = 0` hai, hamesha false. Program sirf dish 0 hi kabhi dhoondh paata hai. Example 1 par ye `dal 40`, `none 0`, `none 0` print karta hai. Java is line ko compile hi nahi karta (wo `int` aur `boolean` ko nahi milata), jo 1 wajah hai ki Java waale is bug se kam milte hain. Seekh: **compare karne se pehle bit expression ke around hamesha brackets lagao**, aur masked value ko 0 se compare karo, 1 se nahi: `(m & (1 << i)) != 0`.

**Galat mod 3: binary string ko left se padhna.** Python me `bin(14)` string `'0b1110'` hai. `'1110'` lekar uska pehla character dish 0 ko dena lalchaata hai. Par likhe hue form ka pehla character **sabse upar wala** bit hai. 14 ke liye ye `roti paneer lassi 135` ki jagah `dal roti paneer 140` deta hai. 5 jaise code, `101`, par galti chhup jaati hai, kyunki `101` dono taraf se same padha jaata hai. Isi liye Examples 2 aur 3 me 4, 1 aur 10 jaise codes hain, jo palindromes nahi hain. Seekh: number ka likha hua form upar wale bit se neeche wale bit tak jaata hai; bit 0 *right sire* par hai.

**Galat mod 4: khaali order bhoolna.** Agar line ko "naam spaces se jode, phir ek space, phir total" ki tarah banao, to code 0 ` 0` print karta hai, khaali naam list aur aage ek space ke saath. Statement `none 0` maangta hai. Seekh: khaali set har mask problem ka asli case hai. Mask 0 hamesha maujood hai, aur tumhe tay karna hai ki wo kya print karega.

Chalo code ko un 2 languages me bhi dekhte hain jinme ye course chalta hai.

**C++: har bit ko 0 se upar ki taraf test karo.**

```cpp
for (int j = 0; j < q; j++) {
    int m;
    cin >> m;
    string line;
    int total = 0;
    for (int i = 0; i < n; i++) {
        if ((m >> i) & 1) {      // bit i is 1: dish i is in the order
            line += name[i];
            line += ' ';
            total += price[i];
        }
    }
    if (line.empty()) line = "none ";
    out += line + to_string(total) + "\n";
}
```

Yahan `name` aur `price` 0-based arrays hain, to dish `i` aur bit `i` ka index same hai. Har naam ke baad wala space total se pehle wala space bhi ban jaata hai, to line `dal paneer 130` banti hai, bina extra space ke.

**Java: wahi loop.**

```java
for (int j = 0; j < q; j++) {
    int m = in.nextInt();
    StringBuilder line = new StringBuilder();
    int total = 0;
    for (int i = 0; i < n; i++) {
        if (((m >> i) & 1) == 1) {   // bit i is 1: dish i is in the order
            line.append(name[i]).append(' ');
            total += price[i];
        }
    }
    if (line.length() == 0) line.append("none ");
    out.append(line).append(total).append('\n');
}
```

Java me `(m >> i) & 1` ek `int` hai, `boolean` nahi, to `if` me use karne ke liye use 1 (ya 0) se compare karna padta hai. Yahan 1 se compare karna sahi hai, kyunki shift ne bit ko position 0 par la diya. `m & (1 << i)` ke saath tum 0 se compare karte.

## Code likho

Ye chapter ki blank-file problem hai: starter me sirf ek khaali `main` hai, aur padhna, loops aur print karna sab tumhara hai. Poore program ka plan, upar se neeche:

1. `n` padho. Name aur price ke `n` jode 2 arrays me padho, index 0 pehle.
2. `q` padho. `q` codes me se har ek ke liye `m` padho.
3. `i` ko 0 se `n - 1` tak chalao; agar `m` ka bit `i` 1 hai, to `name[i]` line me jodo aur `price[i]` total me.
4. Agar kuch nahi juda, to line `none` hai. Line aur total print karo.

Submit karne se pehle sanity checks:

- Kya dish `i` index `i` par rakhi hai, pehli dish index 0 par?
- Kya bit test brackets me hai: `(m >> i) & 1` ya `(m & (1 << i)) != 0`?
- Kya loop `i = 0` se `n - 1` tak upar jaata hai, taaki naam menu order me aayein?
- Kya code 0 `none 0` print karta hai?
- Kya shabdon ke beech theek 1 space hai, aur line ke end me koi space nahi?
- Kya output ek buffer me ikattha hota hai, taaki 3000 lines 1 baar me likhi jaayein?

[[code-tabs]]

Saare 5 programs ek hi plan follow karte hain. Python wala input ka har shabd `split()` ki 1 call se padhta hai, jo naam aur numbers ko ek jaisa maanta hai, aur us list se slices ke saath naam aur prices nikaalta hai. C aur C++ `(m >> i) & 1` ko seedhe `if` me test karte hain, kyunki wahan non-zero `int` true maana jaata hai. Java 1 se compare karta hai. JavaScript ka `>>` 32-bit integers par chalta hai, jo theek hai, kyunki code `2^20` se kam hai. Kisi ko 64-bit type nahi chahiye, kyunki sabse bada total `2 · 10^6` hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har set bit 1 dish kaise jodta hai.

[[visual:order-decode-dry-run]]

Code 5 ke liye bits 0 aur 2 chalte hain aur total 40, 130 tak chadhta hai. Code 0 ke liye kuch nahi chalta aur line `none 0` banti hai. Code 14 ke liye bits 1, 2 aur 3 chalte hain aur total 10, 100, 135 tak chadhta hai.

**Time complexity:** O(n + q · n). Menu padhna O(n) hai, aur har code `n` bit tests hai. `n = 20` aur `q = 3000` ke saath ye 60000 tests hain, "har subset dhoondho" wale idea ke lagbhag `6 · 10^10` steps ke mukable.

**Space complexity:** menu ke liye O(n), plus output buffer.

Dilchasp observations:

- **Mask ek number ki shakal me likha set hai.** Bit `i` jawab deta hai "kya item `i` andar hai?". Is chapter ki har problem yahin se shuru hoti hai.
- **`n` items `2^n` masks dete hain,** 0 se `2^n - 1` tak. Isi liye "har subset" wali problems me `n ≤ 20` aam limit hai: `2^20` lagbhag ek million hai.
- **Bits ko 0 se upar test karne par bina sorting ke index order milta hai.**
- **Yahan `1 << i` safe hai.** C++ aur Java me `1 << i` 32-bit `int` hai, jo `i = 30` tak theek hai. 31 bits se bade masks ke liye C++ me `1LL << i` aur Java me `1L << i` chahiye. `n ≤ 20` ke saath hum us kinaare se bahut door hain.
- **Har bit problem ko 64-bit nahi chahiye.** Yahan sabse bada total `2 · 10^6` hai. Bound jaanna andaaze se behtar hai.

Humne kaise test kiya:

- Brute force, jo har code ko baar baar division se decode karta hai, ne har chhota test check kiya.
- Sirf bit 0 aur sirf top bit wale codes 1 se numbering pakadte hain.
- 4, 6, 10 aur 14 jaise codes, jo 2 siron se alag padhe jaate hain, binary string ko left se padhna pakadte hain.
- Bahut saare single-bit codes wale tests precedence ka jaal pakadte hain, jo sirf dish 0 dhoondhta hai.
- Jin tests me aadhe codes 0 hain wo chhoota hua `none` pakadte hain.
- Sabse bade tests me 20 dishes hain, har price 10^5 aur 3000 poore orders, sabse bade output aur sabse bade total `2000000` ke liye.

Aam galtiyan:

- Pehli dish ko bit 0 ki jagah bit 1 se jodna.
- C++ me `m & (1 << i) == 1` likhna, ya `m & (1 << i)` ko 1 se compare karna.
- `bin(m)` ko left se padhna.
- Code 0 ke liye khaali naam list print karna.
- Line ke end me space, ya shabdon ke beech 2 spaces print karna.
- Naamon ko sabse bade index se neeche ki taraf print karna.

Is chapter ki related problems: `submask-listing` (diye mask ke andar ka har mask list karo), `tiffin-pack-best-taste` (best pack ke liye items ke saare masks ek saath), aur `panel-switch-fewest-presses` (switches ke masks aur lamps ke masks ek saath).

Interview follow-ups:

- **Ulti disha, dish names ki list se code tak, kaise jaaoge?** Naam se index ka ek map rakho, aur har naam ke liye `m = m | (1 << index)` karo. OR bit set karta hai; do baar karne se koi nuksaan nahi.
- **Bina loop ke order ki dishes kaise gino?** Built-in popcount use karo: C++ me `__builtin_popcount(m)`, Java me `Integer.bitCount(m)`, Python me `bin(m).count("1")`.
- **Agar menu me 50 dishes hoti to?** Mask ko 50 bits chahiye, to wo 64-bit type hona chahiye, aur shift `1LL << i` ya `1L << i` hona chahiye. `1 << i` ke saath shift 32 bits me hota hai aur program `i ≥ 31` ke liye galat hai.
- **Order se ek dish kaise hataoge?** `m & ~(1 << i)` bit `i` saaf karta hai. Use toggle karne ke liye `m ^ (1 << i)`.
- **Saare `2^n` sambhav orders kaise list karoge?** `m` ko 0 se `(1 << n) - 1` tak chalao aur har ek ko usi andar wale loop se decode karo. Isme `2^n · n` steps lagte hain, jo is chapter ki aage wali subset problems ka shuruaati point hai.

**Revision card:** item `i` ↔ bit `i`, bits 0 se right se; `(m >> i) & 1` ya `(m & (1 << i)) != 0` se test, hamesha brackets me; index order ke liye `i` ko 0 se upar chalao; mask 0 khaali set hai; har mask par O(n).

**Mask bhes badla hua set hai: items ko 0 se gino, har bit ko brackets ke saath test karo, aur hamesha tay karo ki khaali set kya print karega.**
