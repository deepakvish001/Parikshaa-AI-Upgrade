## Samasya

**`2^k` pehelwan ek fixed order me knockout bracket khelte hain. Har match me zyaada strong jeet-ta hai, tie me bada number jeet-ta hai, aur jeetne wala thak jaata hai: uski strength haarne wale ki strength ke aadhe se, neeche round karke, ghat jaati hai. Champion aur uski aakhri strength print karo, phir har round ke winners bracket order me.**

```
Input:
3
10 9 2 8 5 5 1 6

Output:
8 3
1 4 6 8
4 8
8
```

Player 1 sabse strong shuru karta hai, strength 10 ke saath. Phir bhi wo round 2 me player 4 se haar jaata hai, kyunki uske pehle match ne, player 2 ke against jiski strength 9 thi, use sirf 6 par chhod diya. Champion player 8 hai, aur uski strength end me 3 hai.

## Samasya samjho

Ye chapter ek hi skill ke baare me hai: statement jo kehta hai bilkul wahi karo. Is problem me koi chhupa hua clever trick nahi hai. Poori mushkil ye hai ki har rule padho, sahi state rakho, aur ek bhi line skip mat karo. Isliye step 1 hai statement ko checklist me badalna.

Apne shabdon me: Ludhiana ke paas ek gaon ke Baisakhi mele me `2^k` naujawan panja, yaani arm wrestling, ke liye naam likhwaate hain. Unhe naam likhwaane ke order me 1 se `2^k` tak numbers milte hain. Player `i` strength `s_i` se shuru karta hai. Bracket pehle match se pehle hi fixed hai. Round 1 me player 1 ka match player 2 se, player 3 ka player 4 se, aur aise hi aage. Winners apna order rakhte hain, aur round 2 me 1st winner 2nd winner se milta hai, 3rd 4th se, aur aise hi. Ye tab tak chalta hai jab tak 1 player na bache.

**Statement se checklist.** Rules ko numbered steps me likho. Har step code ki 1 ya 2 lines banega.

1. Jo players abhi game me hain wo bracket order me ek line me khade hain. Shuru me line 1, 2, ..., `2^k` hai.
2. Ek round line ko left se pairs me baant-ta hai: positions 1 aur 2, phir 3 aur 4, aur aise hi.
3. Match me jiski **current** strength zyaada hai wo jeet-ta hai.
4. Agar dono ki strength barabar hai, to **bade number** wala jeet-ta hai.
5. Winner ki strength `floor(haarne wale ki strength / 2)` se ghat-ti hai. Haarne wala bahar.
6. Winners nayi line banate hain, **apne matches ke order me**.
7. Har round ke baad nayi line print karo. Jab 1 player bache, wo champion hai.
8. Output ka order: pehle champion aur uski aakhri strength, phir har round ki 1 line.

Rules 3 aur 5 ko saath me dekho. Shabd "current" maayne rakhta hai. Winner apni ghati hui strength agle round me le jaata hai. To shuru ka sabse strong player jeete, ye zaroori nahi: sample bilkul yahi dikhata hai.

Ab limits.

- `k` 0 se 16 tak hai, to 1 se 65536 players hain.
- Har `s_i` 1 se 10^9 tak hai. Strength sirf ghat-ti hai, to wo hamesha 32-bit `int` me aati hai. Wo kabhi 0 bhi nahi hoti: winner ke paas kam se kam haarne wale jitni strength hai, to wo apni strength ka zyaada se zyaada aadha khota hai.
- Kul `2^k - 1` matches hain. Ye bahut chhota hai. Jo bhi simulation har match ek baar khelta hai, wo fast hai.
- `k = 0` ka matlab 1 player aur 0 rounds. Tab output sirf 1 line hai.

> **Note:** Simulation problem me limits aksar kehti hain "seedha tareeka kaafi fast hai". Yahan 65535 matches kuch bhi nahi. Khatra speed ka nahi; khatra ek skip hue rule ka hai.

Details jaanne se pehle solution ka shape:

```
read k and the strengths -> line = 1 .. 2^k -> while the line has 2 or more players: play a round -> print
```

## Hal tak pahuncho

Chalo sample ko haath se karte hain, checklist bagal me rakh kar. Phir 2 aur chhote cases dekhenge aur tay karenge ki kaunsi state store karni hai.

**Example 1:** `10 9 2 8 5 5 1 6` → champion 8, strength 3.

**Kyun ye example?** Ye har rule use karta hai. Isme ek tie hai, thakaan wala rule ek result badalta hai, aur shuru ka sabse strong player nahi jeet-ta.

Round 1, pairs order me:

```
1 (10) vs 2 (9):  1 wins, 10 - 9/2 = 10 - 4 = 6
3 (2)  vs 4 (8):  4 wins,  8 - 2/2 =  8 - 1 = 7
5 (5)  vs 6 (5):  tie, the larger number 6 wins, 5 - 5/2 = 5 - 2 = 3
7 (1)  vs 8 (6):  8 wins,  6 - 1/2 =  6 - 0 = 6
line: 1 4 6 8
```

Round 2, winners order me pair hote hain: 1 ke saath 4, phir 6 ke saath 8.

```
1 (6) vs 4 (7):  4 wins, 7 - 6/2 = 7 - 3 = 4
6 (3) vs 8 (6):  8 wins, 6 - 3/2 = 6 - 1 = 5
line: 4 8
```

Round 3: 4 (4) ke against 8 (5). Player 8 jeet-ta hai aur `5 - 4/2 = 3` par khatam karta hai. To output `8 3` hai, phir 3 lines `1 4 6 8`, `4 8` aur `8`.

**Example 2:** `k = 0`, strength 7 → `1 7`.

**Kyun ye example?** Ye sabse chhota input hai. Na koi match, na koi round. Loop "jab tak line me 2 ya zyaada players hain" bilkul nahi chalna chahiye, aur output sirf champion wali line hai. Jo program hamesha `k` round lines print karta hai, ya match khel kar shuru karta hai, wo yahan toot-ta hai.

**Example 3:** `k = 1`, strengths `4 4` → `2 2` aur phir `2`.

**Kyun ye example?** Ye 1 match hai, aur wo tie hai. Rule 4 kehta hai bada number jeet-ta hai, to player 2 jeet-ta hai aur `4 - 4/2 = 2` par aata hai. Jo program tie par pehle player ko rakhta hai wo `1 2` print karta hai. Ye chhota case 1 line me poora tie rule hai.

**State.** Matches ke beech hume kya yaad rakhna hai?

- `s[p]`: player `p` ki current strength. Ye har jeet ke baad badalti hai, to ise har player ke liye store karna hai, input se dobara nahi padhna.
- `alive`: jo players abhi andar hain, bracket order me.
- `rounds`: har round ki line ka text, kyunki champion line pehle print hoti hai par wo hume end me hi pata chalta hai.

Bas itna. Kisne kise haraya, ye yaad rakhne ki zaroorat nahi.

### Brute force

Sabse seedha padhna saare `2^k` players ko 1 array me "abhi andar" flag ke saath rakhta hai. Har round ke liye array ko left se chalo. Pehle 2 players lo jo abhi andar hain, unka match khelo, haarne wale ko bahar mark karo. Phir agle 2 lo, aur aise hi array ke end tak. Tab tak dohraao jab tak sirf 1 player andar na bache.

```
out_flag[1..n] = false
while more than 1 player is in:
    walk i from 1 to n, collecting players who are still in, 2 at a time
    for each pair (a, b): play the match, mark the loser out
    print the players still in, in order
```

Ye sahi hai. Kyunki hum hamesha left se chalte hain, pairs bilkul bracket wale pairs hain: andar bache 1st aur 2nd player, phir 3rd aur 4th. Ye har round me `n` steps leta hai aur `k` rounds hain, to lagbhag `n · k = 65536 · 16`, yaani lagbhag 10^6 steps. Ye kaafi fast hai.

Par iski keemat clarity me hai. Har round un players ke paas se guzarta hai jo pehle hi bahar hain. Aur "har baar 2 collect karo" wala code galat likhna aasaan hai.

### Optimal

Sirf andar bache players rakho. Har round winners ki ek nayi list `nxt` banata hai, matches ke order me, aur phir `alive = nxt`. Ek round ke pairs bas `alive[0]` ke saath `alive[1]`, `alive[2]` ke saath `alive[3]`, aur aise hi hain.

```
alive = [1, 2, ..., n]
while len(alive) > 1:
    nxt = []
    for i = 0, 2, 4, ...:
        a, b = alive[i], alive[i + 1]
        w = a if beats(a, b) else b;  l = the other one
        s[w] -= s[l] // 2
        nxt.append(w)
    alive = nxt
    remember alive as this round's line
print alive[0] and s[alive[0]], then every round's line
```

Kaam `n/2 + n/4 + ... + 1 = n - 1` matches hai, to kul O(n). Speed se zyaada zaroori: is code ki har line checklist ki 1 line hai. Rule 2 hai `alive[i], alive[i + 1]`. Rules 3 aur 4 helper `beats` hain. Rule 5 hai `s[w] -= s[l] // 2`. Rule 6 hai loop ke andar `nxt.append(w)`, to order matches ka order hai.

Match rule ko saaf naam wale chhote helper me likho:

```
beats(a, b) = s[a] > s[b]  or  (s[a] == s[b] and a > b)
```

Ye 1 sawaal ka jawab deta hai: "kya `a` abhi `b` ko harata hai?" Jab tum `if beats(a, b)` padhte ho, tumhe rule dikhta hai, arithmetic nahi. Agar tie rule kabhi badle, to sirf ye 1 line badalti hai.

**Galat mod 1: tie par pehla player rakhna.** `if s[a] >= s[b]: winner = a` likhna natural lagta hai. **Lekin ye galat jawab deta hai!** Example 1 me players 5 aur 6 strength 5 par tie karte hain. `>=` ke saath player 5 jeet-ta hai, aur pehli round line `1 4 6 8` ki jagah `1 4 5 8` ban jaati hai. Example 3 aur jaldi dikhata hai: `2 2` ki jagah `1 2`. Statement ne jaan-boojh kar bada number chuna, taaki "natural" code galat ho. Comparison type karne se pehle rule 4 dobara padho.

**Galat mod 2: winners ko pehla vs aakhri pair karna.** Kai asli tournaments seeded draw use karte hain, jahan 1st aakhri se khelta hai. Jo ye jaanta hai wo round 2 ko `alive[i]` vs `alive[m - 1 - i]` likh sakta hai. Example 1 me round 2 tab 1 vs 8 aur 4 vs 6 hoga. Player 1 (strength 6) player 8 (strength 6) se tie karta hai, player 8 jeet kar 3 par aata hai, player 4 player 6 ko hara kar 6 par aata hai, aur final 8 (3) vs 4 (6) hai. Player 4 jeet-ta hai aur program `4 5` print karta hai. Statement kehta hai winners apna order rakhte hain aur 1st 2nd ke saath pair hota hai. Round 1 dono tarah same hai, to ye bug `k = 1` wale har test ko pass karta hai. Sirf `k ≥ 3` ise dikhata hai; 4 players ke saath 2 pairings same hain.

**Galat mod 3: thakaan bhool jaana.** Agar tum rule 5 skip karo, to winner apni pehli strength rakhta hai. Tab shuru ka sabse strong player har match jeet-ta hai, aur problem "maximum dhoondho" jaisi lagti hai. Example 1 me ye `1 10` print karta hai: player 1 kabhi nahi thakta, to wo sab jeet-ta hai. Sahi jawab `8 3` hai. Skip hua rule crash nahi karta; wo ek saaf, confident, galat jawab deta hai.

**Galat mod 4: strength input se dobara padhna.** Kuch programs input array `s_in` aur current strengths ke liye doosra array rakhte hain, aur phir galti se `s_in[a]` ko `s_in[b]` se compare karte hain. Ye galat mod 3 wala hi bug hai, doosri shakal me. 1 array rakho, aur use badlo.

> **Note:** Checklist ke har rule ke liye poochho "mere code ki kaunsi line ye karti hai?" Agar kisi rule ki koi line nahi, to wo missing hai. Agar koi line kisi rule ki nahi, to poochho wo wahan kyun hai.

**C++.** `vector<int> alive`, har round ek naya `vector<int> nxt`, aur strengths ke liye `long long` ya `int` (dono yahan safe hain; strengths sirf ghat-ti hain). Helper ek lambda hai jo strength array capture karta hai: `auto beats = [&](int a, int b) { return s[a] > s[b] || (s[a] == s[b] && a > b); };`. Integer division `s[l] / 2` pehle se neeche round karta hai, kyunki strengths positive hain.

**Java.** Ek static `long[] s` aur ek static helper `static boolean beats(int a, int b)`. Har round ki line `StringBuilder` se banao aur end me sab ek baar print karo. 1 line par 65536 numbers ke saath fast reader se padho, `Scanner` se nahi.

**Python aur JavaScript.** Python me `//` aur JavaScript me `Math.floor(x / 2)`. Saari values 10^9 se neeche rehti hain, to JavaScript numbers exact hain.

## Code likho

Type karne se pehle plan ko checklist se ek baar aur milao:

- Kya loop 1 player bachne par rukta hai, aur `k = 0` ke liye bilkul nahi chalta?
- Kya pairs `i = 0, 2, 4, ...` ke liye `alive[i]` aur `alive[i + 1]` hain?
- Kya tie bade number ko jaata hai?
- Kya winner ki strength match tay hone ke **baad** ghatai jaati hai, haarne wale ki strength se?
- Kya champion line round lines se **pehle** print hoti hai?

Aakhri point miss karna aasaan hai. Champion hume sirf end me pata chalta hai, par wo pehle print hota hai. To hum round lines ek list (ya string builder) me jama karte hain aur champion line unse pehle print karte hain.

[[code-tabs]]

Saare 3 versions ek hi plan follow karte hain. C++ code `alive` ko `vector<int>` rakhta hai aur har round naya banata hai. Java code har round aadhe size ke `int[]` arrays aur ek static helper `beats` use karta hai. Python code list `nxt` ko `append` se banata hai. Saare 3 me match rule wali line rule 3 aur rule 4 jaisi padhti hai, aur `-=` wali line rule 5 hai.

## Jaancho aur seekho

Chalo code ko pehla sample khelte dekhte hain.

[[visual:bracket-dry-run]]

Round 1 me player 1 player 2 ko harata hai aur 6 par aata hai. Player 4 player 3 ko harata hai aur 7 par aata hai. Players 5 aur 6 tie karte hain, aur player 6 jeet-ta hai kyunki uska number bada hai. Player 8 player 7 ko harata hai aur 6 rakhta hai. Line `1 4 6 8` hai. Round 2 me player 4 thake hue player 1 ko harata hai, aur player 8 player 6 ko. Round 3 me player 8 player 4 ko harata hai aur strength 3 par khatam karta hai.

**Corner cases**, har ek ke saath code kya karta hai:

- `k = 0`: 1 player. `while` loop kabhi nahi chalta. Output `1 s_1` hai.
- `k = 1`: 1 match. Output me 2 lines hain.
- Saari strengths barabar: har match tie hai. Round 1 me har even number jeet-ta hai. Phir strengths barabar nahi rehti, to aage ke rounds thakaan wale rule par tikte hain.
- Strength 1 vs strength 1: haarne wale ka aadha `1 / 2 = 0` hai, to winner 1 rakhta hai. Strength kabhi 0 nahi hoti.
- Number ke saath badhti strengths: round 1 me har baar baad wala player jeet-ta hai.
- Ek player jo bas thoda sa sabse strong hai: wo apna pehla match jeet-ta hai aur phir agla jeetne ke liye bahut thaka hota hai.

Phir stress test. Yahan brute force ek alag raasta hai: ek recursive function kehta hai "ek block ka champion uske 2 halves ke champions ke match ka winner hai". Ye wahi matches khelta hai, par bilkul alag tarah likha hai, to 2 programs ka ek jaisa bug hona mushkil hai.

```
for i in $(seq 1 300); do
  echo "$i 3 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

`small` mode 1 se 6 tak strengths deta hai, to lagbhag har round me ties aate hain. Hamara reference saare 300 par match hua. `>=` wala version pehle hi seed par fail hua. Pehla-vs-aakhri pairing wala version tabhi fail hua jab humne `k` ko 2 se 3 kiya: 4 players ke saath 2 pairings same hain. Ye test size ke baare me achhi seekh hai: kuch bugs dikhne ke liye thoda bada case chahte hain.

> **Note:** Jab koi bug sirf round 2 ya 3 se dikh sakta hai, to `k = 1` ya `k = 2` wala test use kabhi nahi pakdega. Sabse chhota size chuno jahan har rule kaam kar sake, yahan `k = 3`.

**Time complexity:** O(n), `n = 2^k` ke saath. `n - 1` matches hain, aur har round line ek baar print hoti hai, to output me bhi `n - 1` numbers hain.

**Space complexity:** O(n) strengths, current line aur save ki hui round lines ke liye.

Dilchasp baatein:

- **Sabse strong hamesha champion nahi.** Thakaan ka rule matches ke order ko maayne wala banata hai. Isliye hume simulate karna padta hai, sirf maximum dhoondhna kaafi nahi.
- **Strength kabhi 0 nahi hoti aur kabhi nahi badhti.** Winner ke paas kam se kam haarne wale jitni strength hai, to wo apni ka zyaada se zyaada aadha khota hai. Values 1 aur 10^9 ke beech rehti hain.
- **Har round nayi list banana delete karne se saaf hai.** 1 array ke beech se haarne wale hatana time leta hai aur off-by-one bugs bulata hai. Winners ki taaza list chhoti hai aur pehle se sahi order me hai.

Humne kaise test kiya:

- Samples tie, thaka hua favourite aur `k = 0` cover karte hain.
- 1 se 6 strengths wale tests ties aam banate hain aur galat tie rule pakadte hain.
- `k ≥ 3` wale tests round 2 se galat pairing pakadte hain.
- Jahan 1 player bas thoda sa sabse strong hai, wo tests missing thakaan rule pakadte hain.
- `k = 16` wale tests sabse bada input aur output check karte hain.

Aam galtiyan:

- Bataye gaye tie rule ki jagah `>=`.
- Winners ko pehla vs aakhri, ya match order ke alawa kisi bhi order me pair karna.
- Winner ki strength ghatana bhool jaana, ya galat amount se ghatana.
- Champion line se pehle round lines print karna.
- `k = 0` par match khelna.

Is chapter ke related problems: `ration-queue-rounds` (ek line jo har round badalti hai) aur `card-deal-rounds` (ek list par rounds, fixed order ke saath).

Interview follow-ups:

- **Agar players ki ginti 2 ki power nahi ho to?** Tab statement ko bye rule chahiye, jaise "odd line ka aakhri player bina match ke aage jaata hai". Ye rule checklist aur loop me jodo: agar line ki length odd hai, to uska aakhri player bina badle `nxt` me jodo.
- **Agar hume sirf champion chahiye, aur `n` bahut bada hai?** Phir bhi har match khelna padega, kyunki har ek strength badalta hai. Par hum ise in place kar sakte hain, pair `i` ka winner slot `i / 2` me likh kar, to doosri list nahi chahiye. C reference bilkul yahi karta hai.
- **Agar thakaan rule "haarne wale ki poori strength se ghatao" ho to?** Tab tie winner ko 0 par chhodta hai. Statement ko batana padega ki strength 0 ka matlab kya hai, aur yahi achhi wajah hai ki is mele ne aadha chuna.

**Revision card:** andar bache players ko bracket order me list rakho, `alive[i]` ko `alive[i + 1]` se khilao, strength aur tie rule ke liye `beats` helper use karo, winner ko haarne wale ki aadhi strength se ghatao, aur champion line round lines se pehle print karo.

**Har rule ko numbered checklist line me badlo, phir pakka karo ki checklist ki har line ki theek 1 line code hai.**
