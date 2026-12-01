## Samasya

**`n` passengers ke queue me token numbers `1..n` ulat-pulat kram me hain: position `i` par token `p[i]` hai. 1 swap koi bhi 2 passengers aapas me badalta hai. Wo sabse kam swaps print karo jo queue ko token ke kram me laa dein, yaani position `i` par token `i` ho.**

```
Input:
6
3 1 2 5 4 6

Output:
3
```

Positions 1, 2 aur 3 par tokens 3, 1, 2 hain. Ye 3 passengers aapas me ek loop me phanse hain aur inhe 2 swaps chahiye. Positions 4 aur 5 par 5 aur 4 hain, seedha adla-badli: 1 swap. Position 6 par pehle se token 6 hai. Kul mila kar 2 + 1 + 0 = 3 swaps.

## Samasya samjho

Task ko dheere padhte hain, kyunki isme 2 chhote shabd sab kuch tay karte hain.

Pehla shabd hai **koi bhi**. Ek swap queue ke koi bhi 2 passengers leta hai, paas ke ya door ke, aur unhe badal deta hai. Ye bubble sort wala "2 padosiyon ka swap" nahi hai. Padosi swaps ke saath queue `5 4 3 2 1` ko 10 swaps lagte. Koi bhi 2 passengers ke saath sirf 2 lagte hain: positions 1 aur 5 ki passengers swap karo, phir positions 2 aur 4 ki. Token 3 pehle se beech me hai.

Doosra shabd hai **sabse kam**. Kai swap plans queue ko sort kar dete hain. Hume sabse chhote plan ki lambai nikaalni hai, aur plan khud print nahi karna, sirf ginti.

Input ek **permutation** hai: 1 se `n` tak ka har token number theek ek baar aata hai. Ye ek mazboot baat hai. Iska matlab har passenger ki theek 1 sahi position hai, aur har position ki theek 1 sahi passenger. Na kuch gayab hai, na kuch dohraaya.

Is problem me 2 cheezein aasaani se mil jaati hain, to unke naam rakhte hain:

- **Position** queue me ek jagah hai, 1 (sabse aage, counter par) se `n` tak.
- **Token** passenger par likha number hai. Token `r` wala passenger position `r` par jaana chahiye.

To `p[i] = r` ko aise padho: "position `i` wala passenger position `r` par jaana chahiye". Ise ek teer ki tarah padho: **position `i` position `p[i]` ki taraf ishaara karti hai**. Ye teer wali tasveer is problem ki poori chaabi hai, aur hum is par wapas aayenge.

> **Note:** Interview me yahan sabse pehla sawaal ye poochho: "kya main koi bhi 2 elements swap kar sakta hoon, ya sirf padosi?". Ye 2 versions ke jawab alag hain aur algorithms bhi alag. Padosi wala version inversions ginta hai; ye wala cycles ginta hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n and p[1..n] -> find some structure in p in O(n) -> print 1 number
```

### Input ke sawaal

- Kitne passengers? **1 se 2 · 10^5 tak.** Sabse bade tests 1.4 · 10^5 passengers lete hain, kyunki 2 · 10^5 token numbers ka queue input size ki seema me nahi samaata.
- Kya koi token number dohra sakta hai ya gayab ho sakta hai? **Nahi.** Tokens theek `1..n` hain, har ek ek baar.
- Kya positions 1-based hain? **Haan,** statement me. Code me hum 0-based arrays lenge, to index `i` wala passenger index `p[i] - 1` par jaana chahiye.
- Kya queue pehle se kram me ho sakta hai? **Haan,** aur tab jawab 0 hai.

### Output ke sawaal

- Kya print hota hai? **1 integer**, sabse kam swaps.
- Ye kitna bada ho sakta hai? **Zyada se zyada `n - 1`**, jaise jab saare `n` passengers 1 lamba loop banate hain. Ye `int` me aaraam se aata hai.
- Kya 0 ho sakta hai? **Haan,** jab har passenger pehle se apni jagah par hai.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch queues ke jawab haath se nikaalte hain.

**Example 1:** Sample 1, `p = 3 1 2 5 4 6` → `3`.

**Kyun ye example?** Isme 3 tarah ke groups ek saath hain: 3 passengers ka loop (positions 1, 3, 2), 2 passengers ki seedhi adla-badli (positions 4, 5) aur ek passenger jo pehle se apni jagah par hai (position 6). Jo formula yahan chalta hai use har tarah ko sambhalna padta hai.

**Example 2:** `p = 5 4 3 2 1` → `2`.

**Kyun ye example?** Ulta queue sabse bura case lagta hai, aur padosi swaps ke saath hai bhi: 10. Koi bhi 2 passengers ke saath sirf 2 chahiye. Ye turant dikhata hai ki queue "kitna bigda dikhta hai" ginna galat paimaana hai.

**Example 3:** `p = 1 2 3 4` → `0`.

**Kyun ye example?** Kuch karna nahi. Har sahi tareeka yahan 0 print kare, aur yahan har passenger length 1 ka loop hai. Ye example tay karta hai ki koi tareeka pehle se apni jagah wale passengers ke saath kya karta hai.

**Example 4:** `p = 2 3 4 5 1` → `4`.

**Kyun ye example?** Queue sirf "1 se khiska hua" hai, jo maasoom lagta hai, par saare 5 passengers 1 hi loop banate hain. Isko 4 swaps chahiye, 5 passengers ke liye sabse zyada mumkin. Isme sirf 4 inversions bhi hain, jawab ke barabar, jo dikhata hai ki galat idea kismat se kaise paas ho sakta hai.

Position 1 se shuru karte hain aur Example 1 haath se khelte hain. Hum teeron ke peechhe chalte hain.

- Position 1 par token 3 hai, to wo passenger position 3 par jaana chahta hai.
- Position 3 par token 2 hai, to wo passenger position 2 par jaana chahta hai.
- Position 2 par token 1 hai, to wo passenger position 1 par jaana chahta hai, jahan se hum chale the.

To positions 1 → 3 → 2 → 1 ek band loop banati hain. Is loop ka koi passenger bahar nahi jaata, aur bahar ka koi passenger andar nahi aata. Aise loop ko hum **cycle** kehte hain, aur uski **length** usme passengers ki ginti hai: yahan 3.

- Position 4 par token 5 hai, position 5 par token 4: cycle 4 → 5 → 4, length 2.
- Position 6 par token 6 hai: wo khud ki taraf ishaara karti hai, length 1 ki cycle.

Ab length 3 wali cycle haath se theek karte hain. Positions 1 aur 2 swap karo: queue `1 3 2` se shuru hota hai, to token 1 apni jagah pahunch gaya. Positions 2 aur 3 swap karo: `1 2 3`, aur tokens 2 aur 3 dono 1 swap me apni jagah. 3 passengers ke liye 2 swaps. Length 2 wali cycle ko 1 swap chahiye, jo dono passengers ek saath apni jagah bhejta hai. Length 1 wali cycle ko kuch nahi. Kul: `2 + 1 + 0 = 3`.

Observations:

- **Har permutation cycles me bant jaata hai.** Kisi bhi position se teeron ke peechhe chalo, tum wapas aaoge hi, kyunki har position me theek 1 teer aata hai aur theek 1 jaata hai.
- **Cycles ek doosre se azaad hain.** Ek cycle ka passenger kabhi doosri cycle ki position par nahi jaata. To har cycle alag se theek kar sakte hain.
- **Length `L` ki cycle `L - 1` swaps me theek hoti hai.** Har swap 1 passenger ko apni jagah bhejta hai, aur aakhri swap 2 passengers ek saath.
- **Jodne par**, agar `n` passengers lengths `L1, L2, ..., Lc` ki `c` cycles banati hain, to swaps hain `(L1 - 1) + (L2 - 1) + ... + (Lc - 1) = n - c`. Jawab **`n - c`** hai, bas pehle se apni jagah wale passenger ko length 1 ki cycle gino.

Baaki examples par check karo. Example 2: cycles 1 → 5 → 1, 2 → 4 → 2 aur 3 → 3 hain, to `c = 3` aur `5 - 3 = 2`. Example 3: length 1 ki 4 cycles, `4 - 4 = 0`. Example 4: 1 cycle, `5 - 1 = 4`. Sab milte hain.

**Pehle ek galat mod.** Ek seedha pehla andaaza: "har galat jagah wale passenger ko 1 swap chahiye, to galat jagah wale passengers gino". Example 1 par ye 5 deta hai, kyunki sirf position 6 sahi hai. **Par ye galat jawab deta hai!** Jawab 3 hai. Andaaza bhool jaata hai ki 1 swap 2 passengers ek saath apni jagah bhej sakta hai: har cycle ka aakhri swap yahi karta hai. Length `L` ki cycle me `L` galat passengers hain par use sirf `L - 1` swaps chahiye. **Seekh: har kharab element par 1 kadam lagaane se pehle check karo ki kya ek kadam 2 ko theek kar sakta hai.**

**Doosra galat mod.** Kisi ko yaad aata hai ki "sort karne ke swaps" inversions ki ginti hai, yaani wo pairs `i < j` jinme `p[i] > p[j]`. Example 2, `5 4 3 2 1`, par har pair inversion hai, jo 10 deta hai. **Par ye galat jawab deta hai!** Jawab 2 hai. Inversions **padosi** passengers ke swaps ginte hain: har padosi swap theek 1 inversion theek karta hai. Hamare swaps poori queue ke paar kood sakte hain, aur unme se 1 kai inversions ek saath theek kar sakta hai. Example 4 par inversions sanyog se 4 hain, sahi jawab, aur theek isi tarah ye bug kamzor test se bach nikalta hai. **Seekh: allowed move paimaana tay karta hai. Padosi swaps inversions ginte hain; free swaps cycles ginte hain.**

**Teesra galat mod, chhota sa.** Koi cycle ka idea sahi pakadta hai, par cycles ginte waqt pehle se apni jagah wale passengers chhod deta hai: "wo dikkat nahi hain, to wo cycle bhi nahi". Example 1 par ye 2 cycles ginta hai aur `6 - 2 = 4` print karta hai. **Par ye galat jawab deta hai!** Formula `n - c` har cycle par `L - 1` lagaata hai, aur apni jagah wala passenger `L = 1` aur cost 0 wali cycle hai. Agar tum use `c` se hata do, to tum ek aisi passenger ke liye 1 swap lagaate ho jise kuch nahi chahiye. **Seekh: jab formula hisson par jod karta hai, to chhote-mote hisse bhi gino, ya formula badlo.**

### Brute force

Seedha tareeka wahi karta hai jo counter ka guard karta. Queue me aage se peechhe chalo. Agar position `i` par token `i` nahi hai, to queue me peechhe token `i` wala passenger dhoondo, aur use aage swap karo.

```
swaps = 0
for i = 1 .. n:
    if p[i] != i:
        find j > i with p[j] == i      // scan the rest of the queue
        swap p[i] and p[j]
        swaps += 1
print swaps
```

Kya ye sahi hai, aur kya ye **sabse kam** swaps deta hai? Har swap token `i` ko position `i` par hamesha ke liye apni jagah bhejta hai. Aur token `i` wala passenger us position par hai jiska teer `i` ki taraf hai, jo position `i` ka cycle wala padosi hai. To har swap 1 cycle ke **andar** hota hai aur theek 1 passenger ko alag karta hai jo ab apni jagah par hai. Length `L` ki cycle ko aise `L - 1` swaps milte hain (aakhri 2 passengers apni jagah bhejta hai). To ginti `n - c` hai, asli minimum.

Ye kitna dheema hai? Har swap ko queue me peechhe ek scan chahiye. `2 3 4 ... n 1` jaise queue par jo token hum dhoondhte hain wo hamesha bilkul peechhe hota hai, to scans lagbhag `n + (n - 1) + ... + 1 ≈ n^2 / 2` steps lete hain. `n = 2 · 10^5` ke liye ye `2 · 10^10` hai. Hamare sabse bade tests (`n = 1.4 · 10^5`) me ye lagbhag `10^10` steps hai, aur C++ version 1 second ki limit ke saamne 5 seconds se zyada chalta hai. Chhote queues ke checker ke roop me ye perfect hai.

Barbaadi kahan hai? Har scan 1 token dhoondhta hai, phir jo dekha sab bhool jaata hai. Jabki queue pehle se batata hai ki har passenger kahan jaana chahiye: position `j` wala passenger position `p[j]` par jaana chahiye. Hume kabhi dhoondhne ki zaroorat nahi.

### Optimal

Hume swaps sach me karne ki zaroorat hi nahi. Hume sirf cycles ki ginti `c` chahiye, aur jawab `n - c` hai.

**`n - c` minimum kyun hai, sirf ek tareeka kyun nahi?** Ye raha tark. Dekho 1 swap cycles ke saath kya karta hai.

- Agar swap ki gayi 2 positions **ek hi** cycle me hain, to cycle 2 cycles me toot jaati hai. Ginti `c` 1 badh jaati hai.
- Agar 2 positions **alag** cycles me hain, to 2 cycles jud kar 1 ban jaati hain. Ginti `c` 1 ghat jaati hai.

To har swap `c` ko theek 1 se badalta hai, kabhi zyada nahi. Sorted queue me `n` cycles hain (har passenger length 1 ki cycle hai). `c` cycles se shuru karke `n` cycles tak pahunchne ke liye **kam se kam** `n - c` swaps chahiye. Aur upar hum dikha chuke ki ye theek `n - c` swaps me kaise hota hai, hamesha cycle ke andar swap karke. To `n - c` minimum hai.

Example 1 par "tootne" wala niyam check karte hain. Cycle 1 → 3 → 2 → 1 hai. Positions 1 aur 2 swap karne se queue `1 3 2 5 4 6` banta hai. Ab position 1 khud ki taraf ishaara karti hai (length 1 ki cycle) aur positions 2 aur 3 ek doosre ki taraf (length 2 ki cycle). 1 cycle 2 ban gayi: `c` 3 se 4 hua.

**Cycles ginna.** Teeron par chalo. Har us position par mark rakho jisse hum guzar chuke. Positions par baayein se daayein chalo. Jab kisi bina mark wali position par pahuncho, wo ek nayi cycle shuru karti hai: use gino, phir usse teeron ke peechhe chalo aur raste ki har position mark karo, jab tak kisi marked position par na pahuncho. Wo marked position hamesha is chaal ki shuruaat hoti hai, kyunki chaal ek band loop hai.

```
cycles = 0
for i = 0 .. n - 1:              // 0-based now
    if i is marked: continue
    j = i
    while j is not marked:
        mark j
        j = p[j] - 1             // the position this passenger belongs at
    cycles += 1
print n - cycles
```

Har position ek baar mark hoti hai aur `for` loop ise ek baar dekhta hai, to ye kul O(n) hai, chahe loop ke andar loop ho. Andar ka `while` poore run me kisi position par do baar nahi chalta.

**Mark kahan rahenge?** Aasaan tareeka `n` booleans ka ek alag `visited` array hai. Ye O(n) extra memory hai, aur **yahan saare tests paas karta hai**. Par ye chapter in-place karne ke baare me hai, aur input me khud mark ki jagah hai: har `p[j]` 1 se `n` tak ka positive number hai. To hum **sign** ko mark bana lete hain. "Marked" ka matlab `p[j] < 0`. Mark karne ke liye `p[j] = -p[j]` likho. Token number abhi bhi wahin hai: use `-p[j]` ya `abs(p[j])` se wapas padho.

Chalo Example 1 par chalaate hain, 0-based, `p = 3 1 2 5 4 6`:

| step | i | j | p[j] pehle | mark → p[j] | agla j | step ke baad p |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 3 | -3 | 2 | -3 1 2 5 4 6 |
| 2 | 0 | 2 | 2 | -2 | 1 | -3 1 -2 5 4 6 |
| 3 | 0 | 1 | 1 | -1 | 0 | -3 -1 -2 5 4 6 |
| 4 | 3 | 3 | 5 | -5 | 4 | -3 -1 -2 -5 4 6 |
| 5 | 3 | 4 | 4 | -4 | 3 | -3 -1 -2 -5 -4 6 |
| 6 | 5 | 5 | 6 | -6 | 5 | -3 -1 -2 -5 -4 -6 |

Step 3 ke baad `j` wapas 0 par hai, jo marked hai: cycle 1 band. Indexes 1 aur 2 ko `for` loop chhod deta hai, wo pehle se marked hain. Step 5 ke baad `j` wapas 3 par hai: cycle 2. Step 6 ke baad `j` 5 par hi rehta hai, marked: cycle 3, wo passenger jo pehle se apni jagah par tha. To `cycles = 3` aur jawab `6 - 3 = 3` hai.

Example 4, `p = 2 3 4 5 1`, par index 0 se chaal 0 → 1 → 2 → 3 → 4 → 0 jaati hai aur 1 chaal me saari 5 positions mark kar deti hai. Phir `for` loop sab chhod deta hai. `cycles = 1`, jawab `5 - 1 = 4`.

> **Note:** Sign wala mark sirf isliye chalta hai kyunki shuru me har value positive hai, to negative value ka matlab sirf "marked" ho sakta hai. Agar values 0 ya negative ho sakti, to trick ko doosri encoding chahiye hoti, jaise mark ke liye `n + 1` jodna aur value `% (n + 1)` se wapas padhna. Hamesha check karo ki mark kisi asli value se takra na sake.

**Ek aur tareeka: cyclic sort aur swaps gino.** Is chapter ke lesson ne cyclic sort bhi dikhaya tha: jab tak position `i` par uska apna token nahi hai, uska passenger seedhe uski apni jagah par swap karo. Aisa har swap 1 passenger ko hamesha ke liye apni jagah bhejta hai, aur 1 cycle ke andar hota hai, to swaps ki ginti phir se theek `n - c` hai. Ye swaps sach me karta hai, jo tab kaam aata hai jab interviewer sorted queue bhi chahe.

```
swaps = 0
for i = 0 .. n - 1:
    while p[i] != i + 1:
        t = p[i] - 1             // compute the target index FIRST
        swap p[i] and p[t]
        swaps += 1
```

C++ me swap se pehle target index ek variable me likho. `swap(p[i], p[p[i] - 1])` doosri jagah dhoondhne ke liye `p[i]` padhta hai, aur swap ko haath se likhne ke kuch tareekon me, jab doosra index use hota hai tab tak `p[i]` badal chuka hota hai. Isse passenger galat jagah jaati hai, aur loop shaayad kabhi khatam na ho. Pehle `t` nikaalna ye jaal hata deta hai. Dono tareeke O(n) hain: har swap 1 passenger ko hamesha ke liye apni jagah bhejta hai, to kul zyada se zyada `n - 1` swaps hain.

**C++.**

```cpp
int cycles = 0;
for (int i = 0; i < n; i++) {
    if (p[i] < 0) continue;          // already walked
    int j = i;
    while (p[j] > 0) {
        int nxt = p[j] - 1;          // where this passenger belongs
        p[j] = -p[j];                // mark with the sign
        j = nxt;
    }
    cycles++;
}
cout << n - cycles << "\n";
```

Sign palatne se pehle `nxt` padho. Agar pehle palto aur phir `p[j] - 1` nikaalo, to negative index milta hai aur array ke bahar padhte ho.

**Java.**

```java
int cycles = 0;
for (int i = 0; i < n; i++) {
    if (p[i] < 0) continue;          // already walked
    int j = i;
    while (p[j] > 0) {
        int nxt = p[j] - 1;          // where this passenger belongs
        p[j] = -p[j];                // mark with the sign
        j = nxt;
    }
    cycles++;
}
System.out.println(n - cycles);
```

Wahi program, line dar line. Java me range se bahar ka array index turant exception phenkta hai, to Java me galat `nxt` crash ke roop me dikhta hai, jabki C++ me ye chupchaap kachra padh sakta hai.

**Chaal hamesha cycle ki shuruaat par hi kyun rukti hai?** Har position me theek 1 teer aata hai. Jab `i` se chaal pehli baar kisi marked position `m` par pahunchti hai, to `m` me aane wala teer us position se aaya jise humne abhi chhoda. Agar `m` kisi pichhli chaal ke beech me hoti, to `m` me 2 teer aate: ek pichhli chaal se aur ek hamari se. Permutation me ye namumkin hai. To `m` khud `i` hai, aur loop band hai.

**Complexity boxes.** Brute force O(n^2) hai. Library sort se queue sort karna O(n log n) hai, par wo sorted queue deta hai, swap ki ginti nahi. Cycles ginna O(n) hai: ye har position ko constant baar dekhta hai. Hum O(n) se behtar nahi kar sakte, kyunki kam se kam saare `n` token numbers padhne padenge.

## Code likho

Idea chhota hai, to code bhi chhota hai. Pehle sanity checks:

- Kya agli position ka index `p[j] - 1` hai, kyunki tokens 1-based hain aur array 0-based?
- Kya `nxt` sign palatne se pehle padha gaya?
- Kya `for` loop pehle se negative positions chhod deta hai?
- Kya pehle se apni jagah wala passenger cycle gina jaata hai? (Upar ke code me haan: chaal uski position mark karti hai aur turant rukti hai.)
- Kya jawab `n - cycles` hai, `cycles` nahi aur galat jagah wale passengers ki ginti nahi?
- Kya 1.4 · 10^5 numbers padhna fast input use karta hai?

Submit karne se pehle ek achha test: `5 4 3 2 1` ko 2 dena chahiye, aur `1 2 3 4` ko 0. Pehla inversions ginna aur galat jagah ginna pakadta hai; doosra apni jagah wale passengers chhodna pakadta hai.

[[code-tabs]]

Saare 5 versions sign ko mark bana kar wahi chaal chalte hain. C aur JavaScript versions C++ code ko line dar line follow karte hain; JavaScript `Int32Array` use karta hai, jo negative marks theek se rakhta hai. Koi bhi ant me signs wapas nahi karta, kyunki queue dobara use nahi hota. Agar caller ko `p` bina badlaav ke chahiye hota, to ek aur pass `p[i] = abs(p[i])` use O(n) me wapas kar deta. Signs ki jagah extra `visited` array bhi saare tests paas karta; sign trick bas wo memory bachaati hai.

## Jaancho aur seekho

Chalo Sample 1 par chaal dekhte hain. Har frame 1 position mark karta hai aur wahan koodta hai jahan uska passenger jaana chahiye, aur har band cycle gini jaati hai.

[[visual:token-cycles-dry-run]]

Chaal pehle cycle 1 → 3 → 2 band karti hai, phir 4 → 5, phir 6 akeli. 6 passengers me 3 cycles `6 - 3 = 3` swaps deti hain.

**Time complexity:** O(n). Har position andar ka loop ek baar mark karta hai aur bahar ka loop ek baar dekhta hai. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` simple steps hain, scan karne wale brute force ke lagbhag `2 · 10^10` ke saamne.

**Space complexity:** sign marks ke saath O(1) extra, input wale array ke alawa. `visited` array ke saath O(n) extra, jo yahan bhi theek hai.

Dilchasp observations:

- **Permutation teeron ka set hai, aur teer cycles banate hain.** `p[i]` ko "position `i` position `p[i]` ki taraf ishaara karti hai" padhna sort karne ke sawaal ko ginne ka sawaal bana deta hai.
- **Har swap cycles ki ginti ko theek 1 se badalta hai.** Yahi ek baat lower bound aur plan dono deti hai.
- **Jawab sirf cycle lengths par tika hai,** is par nahi ki cycles queue me kahan baithi hain. `2 1 4 3` aur `3 4 1 2` dono me length 2 ki 2 cycles hain, to dono ko 2 swaps chahiye.
- **Sabse bada jawab `n - 1` hai,** 1 lambi cycle ke liye. Sabse chhota 0 hai, sorted queue ke liye. Ulte queues ko sirf `n / 2` swaps chahiye, neeche round karke.
- **Sign muft ki jagah hai.** Jo values pakka positive hain unka sign bit khaali pada rehta hai, aur wo bit har position ke liye "dekha" flag le ja sakta hai.

Humne kaise test kiya:

- Brute force, scan aur swap karke, ne har chhota test check kiya.
- Alag se, problem likhte waqt, 7 passengers tak ke saare queues par breadth-first search ne pakka kiya ki `n - c` asli minimum hai.
- Cycles ke saath mile hue apni jagah wale passengers wale queues length 1 ki cycles chhodna pakadte hain.
- Ulte queues aur padosi jodiyon wale queues inversions ginna pakadte hain; lambi cycles galat jagah wale passengers ginna pakadti hain.
- 1 ya 2 positions khiske hue 1.4 · 10^5 passengers ke queues brute force ke har scan ko queue ke ant tak chalaate hain, jo O(n^2) idea pakadta hai.
- 1.4 · 10^5 passengers ki 1 cycle wale queues sabse bada jawab dete hain, 139999.

Aam galtiyan:

- `n - cycles` ki jagah galat jagah wale passengers ginna.
- Inversions ginna, jo padosi swaps ka jawab hai.
- Apni jagah wale passengers ko length 1 ki cycles na ginna.
- Agle index ke liye `p[j] - 1` ki jagah `p[j]` lena, to chaal 1 position aage chali jaati hai.
- Agla index padhne se pehle sign palatna, jo negative index deta hai.
- Haath se bane swap ke saath `swap(p[i], p[p[i] - 1])` likhna jo doosra index padhne se pehle `p[i]` badal deta hai.

Is chapter ke related problems: `cyclic-sort-roll-calls` (khud cyclic sort, har token ko uske index par rakhna), `duplicate-by-cycle-walk` (wahi teer `i → p[i]`, dohraayi value dhoondhne ke liye 2 pointers se chale) aur `min-swaps-three-colours` (sabse kam swaps jab kai passengers ka label same ho, jahan length 2 aur 3 ki cycles ek chhoti table se gini jaati hain).

Interview follow-ups:

- **Agar sirf padosi passengers swap ho sakein to?** Tab jawab inversions ki ginti hai. Unhe merge sort ya Fenwick tree se O(n log n) me gino, aur ginti 64-bit rakho: ye lagbhag `n^2 / 2` tak ja sakti hai.
- **Agar values koi bhi alag numbers hon, `1..n` nahi?** Ek copy sort karo taaki pata chale har value kahan jaani chahiye, har value ko uske rank se badlo, aur ranks ek permutation banate hain. Phir pehle ki tarah cycles gino. Sort ki wajah se O(n log n).
- **Agar interviewer swaps bhi chahe?** Cyclic sort wala version lo aur har swap kiya gaya `(i, t)` pair likh lo. Ye theek `n - c` swaps karta hai, to list ek sabse chhota plan hai.
- **Agar har swap me position 1 wala passenger hi use hona chahiye?** 1 khaali jagah wali slide puzzle jaisa. Position 1 se guzarne wali cycle `L - 1` swaps leti hai, aur `L ≥ 2` wali har doosri cycle `L + 1`: 1 swap khaali passenger andar laane ke liye, aur 1 use bahar le jaane ke liye.
- **Agar input array badalna mana ho?** `n` bits ka `visited` bitset lo, ya ant me `p[i] = abs(p[i])` se signs wapas karo. Trade-off bol kar batao: sign trick memory bachaati hai, par caller ke data me likhti hai.

**Revision card:** `p[i]` ko position `i` se position `p[i]` tak teer padho; cycles `c` gino, apni jagah wale passengers bhi; jawab `n - c` hai; visited positions ko sign se mark karo; O(n) time, O(1) extra space; padosi swaps hote to inversions gine jaate.

**Jab moves koi bhi 2 elements ke free swaps hon, to galat jagah wali cheezein ginna band karo aur cycles gino: har swap cycle ki ginti ko theek 1 se badalta hai.**
