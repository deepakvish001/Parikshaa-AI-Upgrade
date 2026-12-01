## Samasya

**`n + 1` numbers `a[0..n]` diye hain, har ek 1 se `n` ke beech, jisme theek 1 value ek se zyada baar aati hai (2 baar ya bahut baar); wo value print karo. Parchiyon ka order badalna ya un par nishaan lagana mana hai.**

```
Input:
7
5 1 4 2 6 7 3 6

Output:
6
```

Number 6 5th parchi par hai aur 8th parchi par bhi. 1 se 7 tak baaki har number theek 1 parchi par hai. To jawab 6 hai.

## Samasya samjho

Kuch bhi likhne se pehle thoda ruko. Kaam khud bolne me aasaan hai: dohraaya gaya number dhoondho. Isse dilchasp banata hai **kahaani ka niyam**: nurse parchiyaan shuffle nahi kar sakti aur un par likh nahi sakti. Interview ki bhasha me iska matlab hai "**array read-only hai**". Interviewer aksar ek doosra niyam bhi jodte hain: "**sirf O(1) extra memory use karo**". Hamara judge in dono me se koi niyam check nahi kar sakta. Jo solution numbers ko ek seen array me copy karta hai wo har test pass karta hai, aur wo version hum bhi likhenge. Par ye problem jis wajah se hai wo trick hai jo dono niyam maanti hai, aur yahi trick ye editorial sikhata hai.

Pehle input aur output ki shakal:

```
read n -> read n + 1 numbers a[0..n], each in 1..n -> print 1 number: the one that repeats
```

Ye raha Sample 1 ek table me. Upar ki row slot hai (position, 0 se ginti), neeche ki row parchi ka number:

| slot i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| a[i] | 5 | 1 | 4 | 2 | 6 | 7 | 3 | 6 |

Number 6 slot 4 me hai aur slot 7 me. Aur kuch nahi dohrata.

**Koi number dohrana kyun zaroori hai?** `n + 1` parchiyaan hain aur sirf `n` alag numbers print ho sakte hain. Har parchi ko uske number wale dabbe me daalo: `n` dabbon me `n + 1` parchiyaan matlab kisi dabbe me kam se kam 2 parchiyaan aayengi. Ye **pigeonhole principle** hai. Statement iske upar ek vaada jodta hai: theek 1 number dohrata hai. To jawab hamesha hai aur unique hai.

### Input ke baare me sawaal

- `n` kitna bada hai? **1 se 1.4 · 10^5 tak.** To 140,001 tak parchiyaan.
- Numbers kis range me hain? **1 se `n` tak.** Kabhi 0 nahi aur kabhi `n` se zyada nahi. Ye detail tez trick ki chaabi hai, ise yaad rakho.
- Dohraaya gaya number kitni baar aa sakta hai? **2 baar, ya zyada.** `n = 4` par saari 5 parchiyon par 4 ho sakta hai, jaise Sample 3 me.
- Agar wo 3 baar aaye, to baaki numbers ka kya hota hai? **Kuch numbers gayab hote hain.** `n + 1` parchiyaan, dohraayi value unme se `k` leti hai, baaki `n + 1 - k` parchiyon par alag numbers hain, to `n - 1 - (n + 1 - k) = k - 2` numbers kisi parchi par nahi hote.
- Kya 2 alag numbers dono dohra sakte hain? **Nahi.** Input theek 1 ka vaada karta hai.
- Kya order maayne rakhta hai? **Jawab ke liye nahi.** Jawab ek value hai, position nahi. Par order "jam ka record" hai, isliye hume use badalna nahi hai.

### Output ke baare me sawaal

- Kitne numbers print karne hain? **Theek 1**, dohraayi gayi value, apni line par.
- Kya wo 1 ho sakta hai? **Haan.** Kya wo `n` ho sakta hai? **Haan.** Hamare tests dono sire check karte hain.
- Kya ye print karna hai ki wo kahan aata hai? **Nahi.** Sirf value.

> **Note:** Jab interviewer kahe "duplicate dhoondho", to code karne se pehle hamesha 3 cheezein poochho: "Kya main array badal sakta hoon?", "Kitni extra memory use kar sakta hoon?" aur "Kya duplicate theek do baar aata hai?". Har jawab sahi solution badal deta hai. Ye problem sabse mushkil combination hai: read-only, O(1) memory, aur kitni bhi copies.

## Hal tak pahuncho

Chalo pehle haath se kuch examples ikattha karte hain.

**Example 1:** `n = 7`, parchiyaan `5 1 4 2 6 7 3 6` → `6`.

**Kyun ye example?** Ye seedha case hai: value theek do baar aati hai aur baaki har number ek baar. Har sahi tareeke ko ise sambhalna hai, aur isi ko hum baad me step by step trace karenge.

**Example 2:** `n = 5`, parchiyaan `2 4 2 1 2 3` → `2`.

**Kyun ye example?** Number 2 3 baar aata hai aur number 5 kisi parchi par nahi. Ye har us tareeke ko todta hai jo "theek do baar" maan leta hai, sabse zyada neeche wale sum formula ko.

**Example 3:** `n = 4`, parchiyaan `4 4 4 4 4` → `4`.

**Kyun ye example?** Sabse extreme case: ek value har parchi bhar deti hai, aur 4 me se 3 numbers gayab hain. Isme jawab `n` ke barabar bhi hai, sabse badi allowed value.

**Example 4:** `n = 5`, parchiyaan `1 2 3 4 5 5` → `5`.

**Kyun ye example?** Slot 5 dekho: usme 5 hai, uska apna slot number. Jaldi hi hum slots ko arrows ki tarah padhenge, aur ye slot ek arrow hai jo khud ki taraf point karta hai, length 1 ka loop. Aise chhote loops par kai galat solutions galti se pass ho jaate hain, isliye inhe yaad rakhna kaam ka hai.

**Pehle ek galat mod.** Hum me se kai log pichhle chapter ki ek saaf trick yaad rakhte hain: agar 1 se `n` tak saare numbers maujood hain aur unme se 1 extra hai, to extra wala `sum(a) - (1 + 2 + ... + n) = sum(a) - n(n + 1)/2` hai. Example 1 par: jod `5 + 1 + 4 + 2 + 6 + 7 + 3 + 6 = 34` hai aur `7 · 8 / 2 = 28`, to trick kehti hai `34 - 28 = 6`. Sahi! Ab Example 2: jod `2 + 4 + 2 + 1 + 2 + 3 = 14` hai aur `5 · 6 / 2 = 15`, to trick kehti hai `-1`. **Par ye galat jawab deta hai!** Jawab 2 hai. Sum formula chupchaap maan leta hai ki 1 se `n` tak har number maujood hai. 2 ki 3 copies ke saath number 5 gayab hai, aur difference "ek extra 2, ek aur extra 2, minus ek gayab 5" ko ek aise number me mila deta hai jiska koi matlab nahi. **Seekh: jo formula poore array ko 1 ya 2 numbers me daba deta hai wo tabhi chalta hai jab aapko theek pata ho ki kya gayab hai aur kya extra. Yahan nahi pata.**

Doosra idea: **parchiyaan sort karo**, tab dohraayi value apne bagal me baithti hai. Ye sahi hai aur O(n log n) leta hai. Par sort parchiyon ka order badalta hai, jo kahaani mana karti hai; copy sort karne ke liye O(n) extra memory chahiye. Checker ke liye theek hai (hamara Python brute solution theek yahi karta hai), par ye dono niyam todta hai.

### Brute force

Wo idea jo bina kisi chaalaaki ke dono niyam maanta hai: parchiyon ke har pair ko compare karo.

```
for i = 0 .. n:
    for j = i + 1 .. n:
        if a[i] == a[j]: print a[i] and stop
```

Ye saaf taur par sahi hai: dohraayi value kam se kam 2 parchiyon par hai, to koi pair `(i, j)` match karega, aur koi doosri value match nahi kar sakti. Ye sirf array padhta hai aur 2 index variables use karta hai, to ye read-only hai aur O(1) memory. Dono niyam maane gaye.

Kitna slow hai? `n + 1` parchiyon me pairs ki ginti `(n + 1) · n / 2` hai. `n = 1.4 · 10^5` ke liye ye lagbhag `9.8 · 10^9` comparisons hain. Loop pehle match par ruk jaata hai, to kismat wala input jaldi khatam hota hai, par jab 2 copies aakhri 2 parchiyaan hon, to ye lagbhag har pair padhta hai. Iska hamara C++ version aise test par 3 second se zyada leta hai, jabki limit 1 second hai.

Barbaadi kahan hai? Har parchi apne baad ki saari parchiyon se baar-baar compare hoti hai, aur har comparison se hum sirf "barabar ya nahi" seekhte hain. Hum is input ki sabse khaas baat kabhi use nahi karte: **har value 1 se `n` ke beech hai**.

### Better

Values ko indexes ki tarah use karo. `n + 1` size ka `seen` array banao, sab false. Parchiyon par chalo; value `v` ke liye, agar `seen[v]` pehle se true hai, to `v` jawab hai; warna `seen[v] = true` set karo.

```
seen = [false] * (n + 1)
for v in a:
    if seen[v]: print v and stop
    seen[v] = true
```

Ye O(n) time hai aur **is problem ka har test pass karta hai**. Agar aapko sirf green tick chahiye, to itna kaafi hai, aur contest me yahi likhna chahiye. Par ye O(n) extra memory leta hai.

Is chapter ke lesson se ek mashhoor in-place version hai: **sign se mark karo**. Alag `seen` ki jagah, value `v` pehli baar milne par `a[v]` ko negative kar do; agar `a[v]` pehle se negative hai, to `v` jawab hai. Har value `abs` ke saath padho, kyunki jo slot aap padh rahe ho wo pehle flip ho chuka ho sakta hai. Isme O(1) extra memory lagti hai, par ye **parchiyon par likhta hai**, jo read-only niyam todta hai. Aap aakhir me signs wapas palat sakte ho, par code chalte waqt array to badla hi hua hai, aur jis interviewer ne "read-only" kaha wo ise nahi maanega.

To hamare paas 3 ideas hain aur har ek ek niyam todta hai: pairs bahut slow hain, `seen` memory leta hai, sign marking likhta hai. Kya ek saath O(n) time, O(1) memory aur koi likhaai nahi, mumkin hai? Haan, aur chaabi ek tasveer hai.

### Optimal

**Har slot ko ek arrow ki tarah padho.** Slot `i` me number `a[i]` hai, jo 1 se `n` ke beech hai. Slots 0 se `n` tak hain. To `a[i]` khud ek valid slot number hai, aur hum slot `i` se slot `a[i]` tak ek arrow kheench sakte hain. Har slot se theek 1 arrow bahar jaata hai. Ye wahi dhaancha hai jaise ek linked list jisme `a[i]` node `i` ka "next" pointer hai.

Sample 1 arrows me:

```
slot:   0 -> 5 -> 7 -> 6 -> 3 -> 2 -> 4 -> 6 -> 3 -> ...
```

Slot 0 se shuru karo: `a[0] = 5`, to slot 5 par jao. `a[5] = 7`, 7 par jao. `a[7] = 6`, 6 par jao. `a[6] = 3`, 3 par jao. `a[3] = 2`, 2 par jao. `a[2] = 4`, 4 par jao. `a[4] = 6`, aur hum wapas slot 6 par hain, jahan pehle ja chuke hain. Ab se walk hamesha `6 -> 3 -> 2 -> 4 -> 6` ghoomti rahegi. (Slot 1 par kabhi nahi jaate: `a[1] = 1` ek chhota arrow hai jo khud ki taraf point karta hai, raaste se hat kar. Wo theek hai.)

Walk ki shakal Greek letter rho jaisi hai: ek **tail** `0 -> 5 -> 7`, phir ek **loop** `6 -> 3 -> 2 -> 4 -> 6`. Chalo jo saabit kar sakte hain wo ikattha karte hain.

**Observation 1: slot 0 se walk ek loop me khatam honi hi hai.** Har slot ka ek bahar jaata arrow hai, to walk kabhi rukti nahi. Sirf `n + 1` slots hain, to zyada se zyada `n + 1` steps ke baad koi slot dohrata hai, aur tab se walk bhi dohrati hai.

**Observation 2: slot 0 loop par nahi hai.** Koi arrow slot 0 ki taraf point nahi karta, kyunki kisi parchi par 0 nahi hai. Loop ke slot me loop khud se hi ghusa jaata hai, to slot 0 hamesha tail par hai. Tail me kam se kam 1 step hai.

**Observation 3: jis slot par loop shuru hota hai, us par 2 arrows aate hain.** Use `e` kaho ("entrance" ke liye). Ek arrow tail ke aakhri slot se aata hai (use `p` kaho), doosra loop ke aakhri slot se (use `q` kaho). Ye alag slots hain, kyunki `p` tail par hai aur `q` loop par. Dono `e` ki taraf point karte hain, to `a[p] = a[q] = e`: **value `e` 2 parchiyon par hai**. Theek 1 value dohrati hai, to `e` hi jawab hai.

Sample 1 me: entrance slot 6 hai. Tail slot 7 par khatam hoti hai (`a[7] = 6`) aur loop slot 4 par khatam hota hai (`a[4] = 6`). Slots 4 aur 7 dono me 6 hai. Wahi duplicate hai.

To ab problem ye hai: **ek linked list me loop ki shuruaat dhoondho, bina kuch mark kiye.** Ye classic hai, aur classic jawab hai **Floyd ki cycle walk**, jise tortoise and hare bhi kehte hain.

**Phase 1: loop par koi bhi slot dhoondho.** 2 walkers slot 0 par rakho. `slow` har round 1 step leta hai, `fast` har round 2 steps. Dono loop me phans jaate hain. Jab dono usme hon, `fast` har round `slow` par 1 slot badhata hai, to gap har round 1 se ghatta hai aur loop ke zyada se zyada 1 chakkar me unhe ek hi slot par aana padta hai. Us slot ko meeting point kaho.

**Phase 2: entrance dhoondho.** `slow` ko wapas slot 0 par rakho, `fast` ko meeting point par rehne do, aur ab **dono ko har round 1 step** chalao. Jis slot par wo milte hain wahi entrance hai.

Phase 2 kyun chalta hai? Maano tail me `T` steps hain (slot 0 se entrance tak) aur loop ki length `C` hai. Walk ke saath slots ko number do: position 0 slot 0 hai, position `T` entrance hai, aur wahan se positions loop me ghoomti hain, to positions `x` aur `x + C` (dono kam se kam `T`) ek hi slot hain.

- Phase 1 me, `k` rounds ke baad `slow` position `k` par hai aur `fast` position `2k` par. Wo ek hi slot par tab hain jab dono loop par hon (`k ≥ T`) aur gap `2k - k = k` `C` ka multiple ho. To wo `k` rounds ke baad milte hain, jahan `k` `C` ka multiple hai.
- Phase 2 me, `slow` position 0 se shuru hota hai aur `fast` position `k` se. `T` rounds ke baad `slow` position `T` par hai, entrance, aur `fast` position `k + T` par. Kyunki `k` `C` ka multiple hai, position `k + T` wahi slot hai jo position `T`. **Theek `T` rounds ke baad dono entrance par khade hain.**
- Wo pehle nahi mil sakte: round `T` se pehle `slow` abhi tail par hai aur `fast` loop par, aur koi slot dono par nahi hai.

Chalo Sample 1 chalate hain, `T = 3` (tail `0 -> 5 -> 7`, phir 6) aur `C = 4` (loop `6 3 2 4`) ke saath.

Phase 1. Hamara code `slow = a[0] = 5` (slot 0 se 1 step) aur `fast = a[a[0]] = a[5] = 7` (2 steps) se shuru karta hai:

| round | slow | fast |
|---|---|---|
| start | 5 | 7 |
| 1 | a[5] = 7 | a[a[7]] = a[6] = 3 |
| 2 | a[7] = 6 | a[a[3]] = a[2] = 4 |
| 3 | a[6] = 3 | a[a[4]] = a[6] = 3 |

Wo `slow` ke 4 steps ke baad slot 3 par milte hain, aur 4 `C = 4` ka sabse chhota multiple hai jo kam se kam `T = 3` ho, jaisa proof kehta hai. Dhyaan do ki 3 jawab **nahi** hai.

Phase 2. `slow = 0`, `fast = 3`:

| round | slow | fast |
|---|---|---|
| start | 0 | 3 |
| 1 | a[0] = 5 | a[3] = 2 |
| 2 | a[5] = 7 | a[2] = 4 |
| 3 | a[7] = 6 | a[4] = 6 |

Wo `T = 3` rounds ke baad 6 par milte hain. 6 print karo.

Example 3 bhi check karte hain, parchiyaan `4 4 4 4 4`. Har arrow slot 4 ki taraf point karta hai. Walk hai `0 -> 4 -> 4 -> ...`: 1 step ki tail aur length 1 ka loop (slot 4 khud ki taraf point karta hai). Phase 1 `slow = a[0] = 4` aur `fast = a[a[0]] = a[4] = 4` se shuru hota hai: wo pehle se barabar hain, to phase 1 koi round nahi karta. Phase 2: `slow = 0`, `fast = 4`; 1 round `slow = a[0] = 4` aur `fast = a[4] = 4` deta hai. 4 print karo. Sahi.

Aur Example 2, parchiyaan `2 4 2 1 2 3` (slots 0 se 5). Walk: `0 -> 2 -> 2 -> ...`. Slot 2 me 2 hai, to loop sirf slot 2 hai, aur tail `0 -> 2` hai. Phase 1: `slow = a[0] = 2`, `fast = a[a[0]] = a[2] = 2`, turant barabar. Phase 2: `slow = 0`, 1 round, `slow = 2`, `fast = a[2] = 2`. 2 print karo. 2 ki 3 copies ne kuch gadbad nahi ki: Observation 3 ko sirf "entrance par kam se kam 2 arrows" chahiye, aur 3 copies ke saath bas zyada arrows aate hain.

**Ek aur galat mod: meeting point print karna.** Phase 1 ke baad ruk jaane ka mann karta hai, kyunki "humne dhoondh liya ki wo kahan milte hain, aur duplicate wahi hai jahan cheezein dohrati hain". Sample 1 par ye 3 print karta hai. **Par ye galat jawab deta hai!** Meeting point loop par bas koi slot hai, jo is par tay hota hai ki gap band hote waqt `slow` kahan tha. Sirf entrance par 2 arrows aate hain. **Seekh: phase 1 saabit karta hai ki loop hai aur ek walker ko us par rakhta hai; duplicate phase 2 dhoondhta hai.**

**Ek aur galat mod: phase 2 ko `a[0]` se dobara shuru karna.** Hamare phase 1 ne `slow` ko `a[0]` se shuru kiya, to wahin se dobara shuru karna natural lagta hai. Tab phase 2 me `slow` us jagah se 1 step aage hai jahan proof ko chahiye. `T - 1` rounds ke baad `slow` entrance par pahunchta hai jabki `fast` usse 1 slot pehle hai, aur tab se wo ek hi speed se loop me ek doosre ka peechha karte hain, hamesha 1 slot ki doori par. **Wo kabhi nahi milte** (jab tak loop ki length 1 na ho, jahan "1 slot door" wahi slot hai), aur program hamesha chalta rehta hai. **Seekh: phase 2 theek wahin se shuru hona chahiye jahan se phase 1 ne ginti shuru ki: slot 0, kisi bhi step se pehle.**

> **Note:** Hamara code phase 1 ko dono ko 0 par rakhne ki jagah `slow = a[0]` aur `fast = a[a[0]]` se shuru karta hai. Ye loop se pehle pehla round karne jaisa hi hai, aur isse loop ki condition ek seedha `while (slow != fast)` reh sakti hai. Agar aap dono ko 0 se shuru karo, to `do ... while` loop chahiye, warna kuch hilne se pehle hi condition true hai.

**Complexity ke dabbe.** Brute force O(n^2) hai, `seen` array O(n) time aur O(n) memory, sort O(n log n) aur order badalta hai. O(n) time aur O(1) memory kaisa dikh sakta hai? Use har parchi constant baar padhni hogi aur sirf kuch numbers yaad rakhne honge. "2 pointers ke saath arrows ke peechhe chalo" theek wahi shakal hai. Aur hum O(n) se behtar nahi kar sakte, kyunki jo parchi hum kabhi nahi dekhte wo doosri copy ho sakti hai.

## Code likho

Code me plan: `n` aur `n + 1` parchiyaan `a[0..n]` me padho, phase 1 chalao, `slow` ko 0 par reset karo, phase 2 chalao, `slow` print karo.

**C++.**

```cpp
int slow = a[0];
int fast = a[a[0]];
while (slow != fast) {
    slow = a[slow];
    fast = a[a[fast]];
}
slow = 0;
while (slow != fast) {
    slow = a[slow];
    fast = a[fast];
}
cout << slow << '\n';
```

Har value zyada se zyada `1.4 · 10^5` hai, to `int` kaafi hai. `a[a[fast]]` safe hai: `a[fast]` 1 se `n` ke beech hai, `n + 1` size ke vector ka valid index. "Values 1..n me" wala niyam isi wajah se maayne rakhta hai: **har value ek valid index bhi hai**.

**Java.**

```java
int slow = a[0];
int fast = a[a[0]];
while (slow != fast) {
    slow = a[slow];
    fast = a[a[fast]];
}
slow = 0;
while (slow != fast) {
    slow = a[slow];
    fast = a[fast];
}
System.out.println(slow);
```

Wahi 2 loops. Array `int[] a = new int[n + 1]` hai, aur wo sirf padha jaata hai: input load hone ke baad program me kuch bhi `a` me nahi likhta. Read-only ka vaada nibha.

Submit karne se pehle sanity checks:

- **Kya `a` sach me `n + 1` size ka hai?** `n + 1` parchiyaan hain. Sirf `n` padhne se aakhri parchi kho jaati hai, aur Sample 1 me wo 6 ki doosri copy hai.
- **Kya phase 2 slot 0 se shuru hota hai, `a[0]` se nahi?** `a[0]` se restart karne par, loop 1 se lamba ho to, program hamesha chalta hai.
- **Kya hum phase 2 ke baad `slow` print karte hain, phase 1 ke baad `fast` nahi?** Phase 2 ke ant me `slow` aur `fast` barabar hain, to wahan koi bhi chalega. Phase 1 ke baad dono me se koi jawab nahi.
- **Kya phase 2 `fast` ko 1 step chalata hai, 2 nahi?** 2 steps se proof toot jaata hai aur walkers galat slot par mil sakte hain ya kabhi nahi milte.
- **Kya code kabhi `a` me likhta hai?** Nahi likhna chahiye. Is solution ka matlab hi yahi hai.

**Agar aapko sirf pass karna hai to?** "Better" wala `seen` array bhi accept hota hai. C++ me ye `vector<char> seen(n + 1, 0);` aur parchiyon par ek loop hai; Java me `boolean[] seen = new boolean[n + 1];`. Interview me batao ki aap ise jaante ho, aur phir batao ki jab memory ya write access par rok ho to aap phir bhi Floyd kyun chunoge.

[[code-tabs]]

C++ aur Java versions line by line match karte hain. Python version wahi 2 loops hai; uske `while` loops kul milakar lagbhag `3 · 1.4 · 10^5` steps tak chalte hain, time limit se bahut neeche. C version `scanf` se ek `malloc` kiye array me padhta hai aur `printf` se print karta hai; JavaScript version poora standard input ek saath padhta hai aur wahi pointer moves use karta hai.

## Jaancho aur seekho

Chalo Sample 1 par code dekhte hain. Phase 1 me 2 walkers ke peechhe chalo jab tak wo 3 par na milein, phir dekho `slow` wapas slot 0 par jaata hai aur dono walkers saath me slot 6 par pahunchte hain.

[[visual:token-cycle-dry-run]]

Phase 1 `slow` ko 7, 6, 3 se aur `fast` ko 3, 4, 3 se le jaata hai: wo 3 par milte hain. Phase 2 `slow` ko 5, 7, 6 se aur `fast` ko 2, 4, 6 se le jaata hai: wo 6 par milte hain, jo print hota hai.

**Time complexity:** O(n). Phase 1 me `slow` `k` steps leta hai, jahan `k` `C` ka sabse chhota multiple hai jo kam se kam `T` (aur kam se kam 1) ho, to `k ≤ T + C ≤ n + 1`; `fast` `2k` leta hai. Phase 2 me dono `T ≤ n` steps lete hain. Ye zyada se zyada lagbhag `4(n + 1)` array reads hain, sabse bade input ke liye lagbhag `5.6 · 10^5`, jabki pair check ke lagbhag `10^10` comparisons.

**Space complexity:** O(1) extra: 2 integers, `slow` aur `fast`. Input array khud O(n) hai, par parchiyaan rakhne ke liye wo waise bhi chahiye, aur hum usme kabhi nahi likhte.

Dilchasp observations:

- **1..n me values ek chhupa hua pointer dhaancha hain.** Jab bhi kisi array ki values usi array ke valid indexes hon, aap use linked list ki tarah padh sakte ho (zyada sahi kahein to functional graph: har node se theek 1 arrow bahar jaata hai).
- **Slot 0 safe shuruaat hai.** Koi value 0 nahi, to koi slot 0 ki taraf point nahi karta. Isse pakka hota hai ki slot 0 tail par hai aur entrance par ek tail wala arrow aur ek loop wala arrow aata hai. Agar values `0..n-1` hoti `n + 1` size ke array me, to aap us slot se shuru karte jise koi value naam nahi de sakti, slot `n`.
- **Duplicate entrance hai, loop ka koi bhi slot nahi.** Loop ke baaki slots par walk se 1 hi arrow aata hai.
- **Bahut copies nuksaan nahi karti.** Zyada copies ka matlab bas entrance par zyada arrows; slot 0 se walk phir bhi usi value par loop se milti hai.
- **Floyd kabhi likhta nahi aur 2 positions se zyada yaad nahi rakhta.** Isiliye ye interview version ka jawab hai, aur sign marking ya `seen` array nahi.

Humne kaise test kiya:

- Brute force (copy sort karke) ne har chhota test check kiya.
- Chhote haath se bane inputs: `n = 1`, saari parchiyaan barabar, dono siron par copies, length 1 ka loop (`a[i] = i`), aur har number se guzarta loop.
- 3, 4, 50 aur 70,000 copies wale inputs sum formula ko pakadte hain.
- Chhote loops ke saath lambi tails aur lambe loops ke saath chhoti tails meeting point ko entrance se alag banati hain, jo meeting point print karne ko pakadta hai aur `a[0]` se restart ko bhi.
- 1.4 · 10^5 parchiyaan jinme 2 copies aakhri parchiyaan hain, pair check se lagbhag har pair padhwati hain aur use time limit se bahut upar le jaati hain.
- Jawab 1 aur `n` value range ke dono sire check karte hain.

Aam galtiyan:

- Phase 1 ka meeting point print karna.
- Phase 2 ko `a[0]` se restart karna (ant-heen loop) ya phase 2 me `fast` ko 2 steps chalana.
- `n + 1` ki jagah sirf `n` numbers padhna.
- Sum formula use karna, jise "theek do baar aur kuch gayab nahi" chahiye.
- Dono walkers ko 0 se ek seedhe `while (slow != fast)` ke saath shuru karna, to phase 1 kabhi chalta hi nahi.
- Har pair compare karna: sahi, par O(n^2).

Is chapter ke related problems: `all-twice-badges` (kai values do baar aati hain; wahan array badla ja sakta hai, to sign marking auzaar hai), `mark-visited-rooms` (sign ke saath in place "seen" mark karna), `first-missing-positive-shelf` (cyclic swaps ke saath index as hash) aur `two-lost-seat-numbers` (XOR se 2 gayab values dhoondhna, ek aur O(1) memory trick).

Interview follow-ups:

- **Agar 2 ya zyada alag values dohrayein to?** Entrance par phir bhi 2 arrows aate hain, to Floyd phir bhi ek dohraayi value print karta hai, par unme se sirf 1, wo jis tak slot 0 se walk pahunch jaaye. Sab ki list ke liye alag auzaar chahiye, jaise sign marking jab likhna allowed ho.
- **Agar array badal sakte ho to?** Tab sign marking ya cyclic placement (value `v` ko slot `v` me rakho) bhi O(n) time aur O(1) memory dete hain, aur ek pass me har duplicate aur har gayab value dhoondh sakte hain.
- **Kya loop ki length bhi nikaal sakte hain?** Haan: phase 1 ke baad `fast` ko rok kar rakho aur `slow` ko loop me steps ginte hue chalao jab tak wo wapas na aaye. Isse `C` milta hai.
- **Kya kam steps wala version hai?** Brent ka algorithm bhi O(1) memory me loop dhoondhta hai, aur aksar kam array reads ke saath. Whiteboard par samjhaane ke liye Floyd sahi hai, kyunki uska proof 3 lines me aa jaata hai.
- **Ye walk aur kahan aati hai?** Linked list me loop pakadna, linked list me loop ki shuruaat dhoondhna, aur check karna ki kisi function ko baar-baar lagaane se (jaise "digits ke squares ka jod") kabhi koi value wapas aati hai ya nahi.
- **Agar numbers memory me fit hi na hon to?** Tab value par binary search chalta hai: gino kitni parchiyaan zyada se zyada `m` hain; agar `m` se zyada, to duplicate zyada se zyada `m` hai. Ye input ko O(log n) baar padhta hai aur O(1) memory rakhta hai, O(n log n) time me.

**Revision card:** slot `i` ek arrow hai `a[i]` ki taraf; slot 0 se walk ek loop me ghusti hai jiski shuruaat par 2 arrows aate hain, wahi duplicate; phase 1 slow 1 step aur fast 2 steps jab tak barabar na hon; phase 2 slow slot 0 se, dono 1 step, jawab par milte hain; O(n) time, O(1) memory, read-only.

**Jab kisi array ki har value ek valid index bhi ho, to array ko arrows ki tarah padho: dohraayi value wo jagah ban jaati hai jahan walk ek loop me band hoti hai.**
