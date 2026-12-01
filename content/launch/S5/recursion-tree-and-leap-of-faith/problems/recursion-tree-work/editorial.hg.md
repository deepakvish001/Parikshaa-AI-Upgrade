## Samasya

**Size `n` ka kaam apne level par `n^c` leta hai aur size `floor(n / b)` ke `a` kaamon me bantta hai; size 0 ka kaam kuch nahi leta. Har sawaal `a b c n` ke liye poore tree ka total kaam `1000000007` ke modulo me print karo. Ise ek recursive function `treeCost(a, b, c, n)` se likho.**

```text
Input          Output
3              13
2 2 1 5        49
1 10 2 7       4
3 2 0 3
```

Size 5 ka kaam 5 leta hai aur size 2 ke do kaam banata hai. Un me se har ek 2 leta hai aur size 1 ke do kaam banata hai. Size 1 ke chaaron kaamon me se har ek 1 leta hai. To total `5 + 2 · 2 + 4 · 1 = 13` hai. `b = 10` ke saath size 7 ke kaam ke bachche size 0 ke hain, to sirf `7^2 = 49` ginta hai. `c = 0` me har kaam 1 leta hai, aur size 3 ke tree me 4 kaam hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse kaam ka sawaal hai: "tree kitna bada ho sakta hai?" Iska jawab baaki sab tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har sawaal ek alag tree hai. Har sawaal ke liye ek number print karna hai.
- Size `n ≥ 1` ka kaam apne level par **`n^c`** leta hai, aur phir uske **`a` bachche** hote hain.
- Har bachche ka size **ek jaisa** hai: `floor(n / b)`, yaani size ko `b` se bhaag karke neeche round kiya hua.
- Size **0** ka kaam 0 leta hai aur uske koi bachche nahi. Yahin tree rukta hai.
- Total ko **`1000000007` ke modulo** me print karna hai. Ab se is number ko `p` kahenge.
- `treeCost` **recursive** hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long treeCost(long long a, long long b, int c, long long n) {
    // base case: n == 0, nothing to pay
    // recursive case: the work here, plus the work of the a children
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek kaam ka size leta hai, us kaam ke neeche ke poore tree ka cost lautata hai, aur chhote size par khud ko bulata hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Nahi**, har sawaal me `n ≥ 1` hai. Par bachche 0 ho sakte hain, aur 0 hi hamara base case hai.
- `n` kitna bada hai? **10^18 tak.** Iske liye 64-bit number chahiye.
- `a` kitna bada hai? **1 se 8.**
- `b` kitna bada hai? **2 se 10.** To size hamesha chhota hota hai: har `n ≥ 1` ke liye `floor(n / b) < n`.
- `c` kya hai? **0, 1 ya 2.** To ek kaam 1, `n` ya `n^2` leta hai.
- Kitne sawaal? **10^4 tak.**

### Tree ke baare me sawaal

- Tree me kitne levels hain? `b = 2` ke liye **asli kaamon ke zyada se zyada 60 levels**: `10^18` 60 baar aadha hokar 0 tak pahunchta hai. Phir ek aur call size 0 dekhti hai.
- Usme kitne kaam ho sakte hain? **Behisaab.** `a = 8` aur `b = 2` me sirf level 59 par hi `8^59` kaam hain. `a = 2` me bhi neeche `2^59` kaam hain.
- Upar wale kaam ka cost kitna bada hai? **`(10^18)^2 = 10^36` tak.** Ye 64 bits se bahut aage hai, jo lagbhag `9.2 · 10^18` par ruk jaate hain.

> **Note:** Yahan do alag cheezein badi hain. **Tree** bada hai, to hum har kaam tak nahi ja sakte. **Numbers** bade hain, to unhe laaparwaahi se guna nahi kar sakte. In dono mushkilon ko dimaag me alag rakho; har ek ka apna ilaaj hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 3, b = 2, c = 0, n = 3   ->  4
```

**Kyun ye example?** Ye ek se zyada kaam wala sabse chhota tree hai. `c = 0` me har kaam 1 leta hai, to jawab bas **kaamon ki ginti** hai: size 3 ka ek kaam aur size 1 ke teen kaam. Size 0 ke kaam muft hain.

```text
a = 2, b = 2, c = 1, n = 5   ->  13
```

**Kyun ye example?** Isme asli kaamon ke teen levels hain, aur har kaam ke bachche ek jaise dikhte hain. Haath se chalaane ke liye hum yahi lenge.

```text
a = 1, b = 10, c = 2, n = 7   ->  49
```

**Kyun ye example?** Yahan `n < b` hai, to akele bachche ka size 0 hai. Jawab sirf upar wale kaam ka cost hai, `7^2`. Ye dikhata hai ki kaam ke bachche ho kar bhi neeche kuch nahi jud sakta.

Chalo doosre example ka poora tree banate hain, jise hum follow karenge. Har dabba ek kaam hai, aur uska number uska size hai:

```text
level 0:                 5                    1 job  of size 5, cost 5
                  /             \
level 1:         2               2            2 jobs of size 2, cost 2 + 2 = 4
               /   \           /   \
level 2:      1     1         1     1         4 jobs of size 1, cost 4
             / \   / \       / \   / \
level 3:    0   0 0   0     0   0 0   0       8 jobs of size 0, cost 0
```

Total: `5 + 4 + 4 + 0 = 13`. Kuch observations:

- **Ek level ke saare kaamon ka size ek jaisa hai.** Size `m` ke kaam ke bachche ka size `floor(m / b)` hai, aur level 1 ke saare kaam ek hi parent se aaye. To level `i` par `a^i` kaam hain, sab size `floor(n / b^i)` ke.
- Ek jaise size ke do kaam ek jaisa subtree banate hain. To **dono ka cost ek jaisa hai.**
- Har level par size kam se kam 2 guna chhota hota hai, to tree **uthla** hai: lagbhag `log_b n` levels.
- Par tree **chauda** hai: usme lagbhag `a^(levels)` kaam hain.

### Brute force

Sabse seedha idea hai wahi karna jo kahani kehti hai: har kaam sach me apne `a` bachchon ko ek-ek karke bulata hai, aur jo wo lautate hain use jodta hai.

```python
def literal(a, b, c, n):
    if n == 0:
        return 0
    total = n ** c
    for _ in range(a):
        total += literal(a, b, c, n // b)
    return total
```

Ye sahi hai: ye niyam ko shabd-dar-shabd maanta hai, aur Python ke integers kabhi overflow nahi hote. Chalo upar ki drawing par iski calls gino: size 5 ke liye 1 call, size 2 ke liye 2, size 1 ke liye 4 aur size 0 ke liye 8. Yaani 7 asli kaamon ke tree ke liye `1 + 2 + 4 + 8 = 15` calls.

**Calls ki ginti recursion tree ke dabbon ki ginti hai.** `a = 2`, `b = 2` aur `n = 10^18` ke liye tree me asli kaamon ke 60 levels hain, to sirf neeche wale level par hi `2^59` dabbe hain, lagbhag `5.8 · 10^17`. Computer ek second me lagbhag `10^8` simple steps karta hai. Brute force ko kai saal lagenge.

To brute force ek hi kaam ke liye achha hai: chhote trees par tez hal ko jaanchna. Hamara test data ise sirf chhote trees par chalata hai, zyada se zyada lagbhag aadhe million kaam.

Chalo sochte hain kitna time hum le sakte hain. `10^4` tak sawaal hain. Agar ek sawaal `O(log n)` le, lagbhag 60 steps, to poora input lagbhag `6 · 10^5` steps hai. Ye bahut chhota hai. To lakshya hai: **do barabar kaamon tak kabhi mat jao.**

### Optimal

Chalo **leap of faith** lagaate hain. Maan lo `treeCost(a, b, c, m)` kisi bhi chhote size `m` ke liye pehle se sahi total lautata hai. Hum uske andar kya hota hai ye trace nahi karte. Hum sirf poochhte hain: bachchon ke jawab mil gaye, to `n` ka jawab kaise banaayein?

- Size `n` ka kaam apna kaam deta hai: `n^c`.
- Uske `a` bachche hain, aur **har ek ka size `n / b` hai** (integer division neeche round karta hai). Hamare bharose se, har bachche ka poora subtree `treeCost(n / b)` leta hai.
- Bachche barabar hain, to `a` calls ki zaroorat nahi. **Ek call, `a` se guna**, sabko de deti hai.

To recursion ye hai:

```text
treeCost(0) = 0
treeCost(n) = n^c + a · treeCost(n / b)        for n ≥ 1
```

- **Base case:** `n == 0`. 0 lautao. Calls ki har chain yahan pahunchti hai, kyunki har call par size ghatta hai.
- **Recursive case:** `n / b` par ek call, phir jodo.

Chalo ise `a = 2, b = 2, c = 1, n = 5` par haath se chalaate hain, upar wali call se shuru karke, aur stack frames ki list banaate hain:

```text
treeCost(5)  here = 5, waits for treeCost(2)
  treeCost(2)  here = 2, waits for treeCost(1)
    treeCost(1)  here = 1, waits for treeCost(0)
      treeCost(0)  base case, returns 0
    treeCost(1)  returns 1 + 2 · 0 = 1
  treeCost(2)  returns 2 + 2 · 1 = 4
treeCost(5)  returns 5 + 2 · 4 = 13
```

15 ki jagah chaar calls. Har frame teen kaam karta hai: apna kaam nikaalta hai, **ek** bachche ka intezaar karta hai, aur `here + a · rest` lautata hai. Dekho ki `treeCost(2)` ne 4 lautaya, jo drawing me baayen subtree ka cost hai, aur daayen ka bhi. `a = 2` se guna dono ka hisaab rakhta hai.

Yahi idea level-dar-level dekho. Level `i` par size `floor(n / b^i)` ke `a^i` kaam hain, to:

```text
total = n^c + a · (n/b)^c + a^2 · (n/b^2)^c + ... + a^(d-1) · (n/b^(d-1))^c
```

Hamara recursion theek yahi jod nikaalta hai, neeche ke level se upar tak, har call me ek level. Ye level wala nazariya ye bhi batata hai ki **kaam kahan hai**. `a` ki tulna `b^c` se karo:

- Agar `a < b^c`, to har level apne upar wale se kam leta hai. **Upar wala kaam** sabse zyada kaam karta hai.
- Agar `a = b^c`, to har level lagbhag barabar leta hai. Total lagbhag (upar ka cost) × (levels ki ginti) hai.
- Agar `a > b^c`, to har level apne upar wale se zyada leta hai. **Neeche ke levels** sabse zyada kaam karte hain.

Is tarah sochne ko log master theorem kehte hain. Yahan tumhe uska formula nahi chahiye; uski tasveer chahiye: **levels, har level par kaam, har kaam ka cost.** Hamare doosre example me `a = 2` aur `b^c = 2`, to har level barabar leta hai, lagbhag `n`: 5, 4 aur 4.

Ab numbers ke do jaal. Dono tabhi dikhte hain jab `n` bada ho, to haath se try kiye samples unhe nahi dikhaayenge.

**Jaal 1: square overflow hota hai.** Maan lo hum 64-bit `n` ke saath `here = n * n % MOD` likhte hain. `n = 10^18` ke liye `n * n` `10^36` hai. 64-bit number sirf aakhri 64 bits rakhta hai, to `% MOD` chalne se pehle hi product ghoom jaata hai. Unsigned 64-bit number bhi, jo lagbhag `1.8 · 10^19` tak jaata hai, fail hota hai: `n = 2^32 = 4294967296` ke liye square theek `2^64` hai, aur wo ghoom kar 0 ban jaata hai. Ilaaj hai pehle chhota karna: `r = n % MOD`, phir `r * r % MOD`. Ab `r < 1000000007`, to `r * r` `1.0000000140000000049 · 10^18` se neeche hai, jo aa jaata hai.

**Jaal 2: bahut jaldi chhota karna.** Ab jab pata hai ki "modulo jaldi lo", to mann karega ki function ke upar `n %= MOD` likh do aur phir `treeCost(n / b)` bulao. **Lekin ye galat hai!** Modulo **costs** par chalta hai, kyunki unhe hum sirf jodte aur guna karte hain. **Size** `n` cost nahi hai: use hum bhaag karte hain aur neeche round karte hain, aur neeche round karna modulo ki izzat nahi karta. `n = 1000000008 = p + 1` aur `b = 2` lo. Asli bachche ka size `500000004` hai. `n %= MOD` ke baad `n` 1 hai, aur bachche ko size 0 milta hai. Neeche ka poora tree gayab ho jaata hai.

**Seekh: modulo sirf un numbers ko chhoo sakta hai jinhe tum jodte aur guna karte ho. Jo size tum bhaag karte ho, compare karte ho ya ginti ki tarah use karte ho, wo exact rehna chahiye.**

Teesra galat raasta speed ka hai, numbers ka nahi. Jo brute force se shuru kare, wo loop `for _ in range(a): total += treeCost(n / b)` rakh sakta hai aur sirf modulo jod sakta hai. Jawab sahi hain, par har call ab bhi `a` calls karti hai, aur tree utna hi chauda hai jitna pehle. `a = 2` aur `n = 10^18` par ye kabhi khatam nahi hota. **Seekh: jab bachche barabar hon, to ek ko hal karo aur guna karo. Leap of faith ek call par bharose ke baare me hai, saari calls karne ke baare me nahi.**

Chalo dohraate hain:

1. Barabar bachchon ka cost barabar hai, to har level par ek recursive call kaafi hai.
2. Recursion hai `treeCost(n) = n^c + a · treeCost(n / b)`, aur `treeCost(0) = 0`.
3. Costs par modulo `p` me kaam karo: `n % p` ka square lo, aur har guna ke baad `% p` lo.
4. Asli size `n` ko bhaag karo, chhote kiye hue ko kabhi nahi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya size 0 par base case **0** lautata hai, aur baaki har size kam se kam apna kaam deta hai? Haan.
- Kya **ek** recursive call hai, `a` se guna? Haan.
- Kya `n` **64-bit** number hai? Haan, `long long` / `long`; JavaScript `BigInt` use karta hai, kyunki `10^18` `2^53` se upar hai.
- Kya hum `n % MOD` ka square lete hain, `n` ka nahi? Haan. Kya `a · rest` surakshit hai? `a ≤ 8` aur `rest < 1000000007`, to ye `9 · 10^9` se neeche hai, 64 bits me surakshit.
- Kya hum asli `n` ko bhaag karte hain? Haan: recursive call `n / b` use karti hai, aur `n` kabhi chhota nahi kiya jaata.
- Kya depth surakshit hai? Zyada se zyada 61 frames: kisi bhi language me bade stack ki tarkeeb nahi chahiye.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

> **Note:** `c = 0` ke liye har kaam ka `here` 1 hai, to program tree ke kaam ginta hai, sabse bade case me lagbhag `8^60`, bina kisi tak gaye. Bade tree ko level-dar-level ginna ek pattern hai jo tumhe phir milega.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain. Har sawaal ke liye calls size 0 tak neeche jaati hain, aur wapas aate waqt har frame apna kaam aur ek bachche ke cost ka `a` guna jodta hai.

[[visual:tree-work-dry-run]]

### Time complexity kya hai?

Har level par ek call, aur har call `O(1)` kaam karti hai (`n^c` ke liye zyada se zyada do guna). Tree me asli kaamon ke zyada se zyada 60 levels hain, to ek sawaal zyada se zyada 61 calls leta hai: `O(log_b n)`. Poore program ki Time complexity `O(t · log_b n)` hai, zyada se zyada lagbhag `6 · 10^5` calls. Iske ulat brute force tree ke har dabbe ke liye ek call leta hai, `O(a^d)`, jahan `d` levels ki ginti hai.

### Space complexity kya hai?

Sabse gehre pal me har level ka ek frame hai, to `O(log_b n)` stack, zyada se zyada 61 frames. Ye har language ke liye chhota hai. Input ke saath badhne wali memory sirf output ka text hai.

### Dilchasp observations

- Asli niyam ka recursion tree aur hamare code ka recursion tree alag trees hain. Hamara ek hi chain hai: **ye upar se ek leaf tak ek raasta chalta hai** aur is baat ka faayda uthata hai ki baaki saare raaste ek jaise dikhte hain.
- Recursion ki time complexity (calls ki ginti) × (har call ka kaam) hai. Yahan humne pehla hissa `a^d` se `d` kar diya, jawab badle bina.
- `c = 0` me jawab kaamon ki ginti hai; `a = 1` me tree ek chain hai aur jawab ek seedha jod hai.
- Ratio `a / b^c` batata hai ki kaam kaunsa level uthata hai. Yahi divide and conquer algorithms, jaise merge sort, ke running time ke peeche ka idea hai: `a = 2`, `b = 2`, aur har level par merge ka kaam `n`, to har level lagbhag `n` leta hai.

### Aam galtiyan

- Ek call guna `a` ki jagah `a` calls karna: jawab sahi, par time tree ki chaudai ki tarah badhta hai.
- Modulo se pehle `n * n`: ye `2^64` paar karke ghoom jaata hai aur galat par yakeen layak number deta hai.
- Bhaag se pehle `n %= MOD`: `n > p` hone par neeche ke saare levels ke size galat ho jaate hain.
- `n` ke liye `int`: input `10^18` usme aata hi nahi.
- `here + a · rest` ke baad aakhri `% MOD` bhool jaana: values `p` se upar khisakti hain, aur jaldi hi 64 bits se upar.

### Edge cases jo hamare tests jaanchte hain

`b` se chhote sizes (ek hi asli kaam), `b` ki powers ke aas-paas ke sizes (tree `b^k` par ek level badhta hai), `p` par aur thoda upar ke sizes, `2^63` aur `2^64` paar karne wale squares, `8^60` kaamon wale `c = 0` trees, `a = 1` wali chains, jawab 0 aur `p − 1`, aur `10^18` tak ke `n` ke saath `10^4` sawaal.

### Interview follow-ups

- "Agar bachchon ke size alag hote, jaise `n / 2` aur `n / 3`?" Tab do calls chahiye, aur tree sach me shaakhaon me bantta hai. Par barabar sizes phir laut aate hain: kai calls ek hi size dohraati hain, aur unke jawab ek map me yaad rakhne se ye phir tez ho jaata hai. Ye idea tum baad me theek se seekhoge.
- "`c = 0` aur `a ≥ 2` ke liye formula do." Tree me `d` levels hain, to ginti `1 + a + ... + a^(d-1) = (a^d − 1) / (a − 1)` hai. Modulo `p` me isme bhaag chahiye, isliye recursion zyada aasan hai.
- "`a = 8`, `b = 2`, `c = 2` me sabse zyada kaam kaunsa level karta hai?" Yahan `a = 8 > b^c = 4`, to neeche ke levels jeet-te hain.

**Reflection se nayi seekh purane idea se judti hai: leap of faith kehta hai "chhoti call par bharosa karo"; recursion tree kehta hai "gino ki calls kitna leti hain". Saath me ye `2^60` leaves wale tree ko 61 calls ki chain bana dete hain.**
