## Samasya

**Ek family register me `n` log likhe hain. Insaan 1 founder hai, aur har doosre insaan `i` ka ek parent `p_i` hai jo pehle likha gaya tha, to p_i < i. Har insaan ke liye generation number print karo: founder 0 hai, aur har insaan apne parent se ek zyada.**

```
Input:
7
1 2 2 4 1 6

Output:
0 1 2 2 3 1 2
```

Insaan 2 insaan 1 ka bachcha hai, to 2 ki depth 1 hai. Insaan 3 aur 4 insaan 2 ke bachche hain, to unki depth 2 hai. Insaan 5 insaan 4 ka bachcha hai: depth 3. Insaan 6 insaan 1 ka ek aur bachcha hai: depth 1. Insaan 7 insaan 6 ka bachcha hai: depth 2.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padho aur sawaal poochho. Ye problem kitaabi tree problem jaisa dikhta hai, aur kitaabi jawab hi wo hai jo crash hota hai.

> **Note:** Interview me recursion aur loop ke beech chunne se pehle poochho "tree kitna gehra ho sakta hai?". 10^5 nodes ka tree 10^5 levels gehra ho sakta hai, aur yahi ek baat poora design tay karti hai.

Statement ko tod kar dekho:

- **Ek rooted tree.** Insaan 1 root hai. Har doosre insaan ka theek ek parent hai. To register n nodes aur n − 1 edges wala tree batata hai.
- **Depth.** Node se root tak edges ki ginti. Root ki depth 0 hai. Bachche ki depth uske parent ki depth plus 1 hai.
- **Vaada p_i < i.** Parent ka number hamesha bachche se chhota hota hai. Ye is problem ki sabse zaroori baat hai. Hum iska poora fayda uthayenge.
- **Jawab.** Ek line me n numbers, insaan 1 ki depth, phir insaan 2 ki, aur aise hi.

Hal pata nahi, par dhaancha pata hai:

```
depths(parents) -> depth[1], depth[2], ..., depth[n]
```

### Input ke sawaal

- Kitne log? **1 se 10^5 tak.**
- Agar n = 1 ho to? **Tab doosri line khaali hai.** Jawab ek akela 0 hai.
- Kya parent apne bachche ke baad aa sakta hai? **Nahi.** Statement p_i < i ka vaada karta hai.
- Kya ek insaan ke bahut bachche ho sakte hain? **Haan.** Insaan 1 sabka parent ho sakta hai.
- Kya tree ek lambi line ho sakta hai? **Haan.** Agar har i ke liye p_i = i − 1, to register ek chain hai: 1 → 2 → 3 → … → n.
- Input file kitni badi hai? 10^5 logon ki chain ke liye lagbhag 600 KB: 1 se 99999 tak ke numbers space ke saath. To padhne ki speed thodi matter karti hai, aur output bhi utna hi lamba hai.

### Output ke sawaal

- Depth kitni badi ho sakti hai? **n − 1 = 99999**, chain par.
- Kya depths `int` me aati hain? **Haan, aaraam se.** Is problem me khatra numbers ke size ka nahi hai. Khatra program ki gehraai ka hai.

Ab input, output aur khatra pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch registers haath se banate hain.

**Example 1:** sample, parents `1 2 2 4 1 6`.

```
        1            depth 0
      /   \
     2     6         depth 1
    / \     \
   3   4     7       depth 2
       |
       5             depth 3
```

**Kyun ye example?** Isme ek shaakha hai (2 ke do bachche), ek gehra raasta (1 → 2 → 4 → 5) aur ek doosra subtree (1 → 6 → 7). Jo tareeka yahan chale, wo shape samajhta hai.

**Example 2:** ek star, parents `1 1 1 1 1` (n = 6).

```
         1
   / /   |   \ \
  2 3    4    5 6
```

Root ke alawa har depth 1 hai. Jawab `0 1 1 1 1 1` hai.

**Kyun ye example?** Tree jitna ho sake utna chauda aur uthla hai. Dheema tareeka bhi yahan tez ho sakta hai, isliye ye speed ke bugs chhupa deta hai.

**Example 3:** ek chain, parents `1 2 3 4 5` (n = 6).

```
1 → 2 → 3 → 4 → 5 → 6
```

Depths `0 1 2 3 4 5` hain.

**Kyun ye example?** Tree jitna ho sake utna gehra hai. n = 10^5 par chain 10^5 levels gehri hai. Yahi test neeche ke dono galat ideas ko todta hai.

**Example 4:** n = 1, khaali doosri line. Jawab `0` hai.

**Kyun ye example?** Ye jaanchta hai ki program khaali line bina dikkat ke padhta hai aur phir bhi ek number print karta hai.

Observations:

- depth[i] = depth[p_i] + 1. Har depth ko sirf ek aur depth chahiye, parent ki.
- Parent ka number chhota hai. To agar hum logon par 1, 2, 3, … ke order me chalein, to parent ki depth hamesha zaroorat ke waqt taiyar hai.
- Tree ki shape star (depth 1) se chain (depth n − 1) tak kuch bhi ho sakti hai. Jo bhi karein, dono ke liye tez aur safe hona chahiye.

### Brute force

Sabse seedha idea: har insaan ke liye register me upar chadho, parent dar parent, jab tak founder tak na pahuncho. Kadam gino.

```
for v from 1 to n:
    steps = 0, u = v
    while u != 1:
        u = p[u]
        steps = steps + 1
    print steps
```

Ye saaf taur par sahi hai: depth ki definition ko shabd-dar-shabd follow karta hai. Kitna tez hai? Insaan v depth[v] kadam leta hai. To kul kaam saari depths ka jod hai. Sample par chadhaai 0 + 1 + 2 + 2 + 3 + 1 + 2 = 11 kadam leti hai.

- Star par ye kul n − 1 kadam hain. Bahut tez.
- Chain par ye 0 + 1 + 2 + … + (n − 1) = n(n − 1) / 2 kadam hain. n = 10^5 ke liye lagbhag 5 · 10^9.

Computer lagbhag 10^9 simple kadam per second karta hai, to chain C++ me lagbhag 5 second aur Python me minute leti hai. Time limit 1 second hai.

> **Note:** "Har node se root tak chadho" O(n · height) hai. Height n − 1 ho sakti hai, to worst case O(n²) hai. Hamesha poochho ki chain par kya hoga.

Brute force kaam dohraata hai. Insaan 5 5 → 4 → 2 → 1 chadhta hai. Phir insaan 6, agar wo 5 ke neeche hota, to 6 → 5 → 4 → 2 → 1 chadhta, wahi teen edges dobara. Hume 5 ki depth pehle se pata thi. Use dobara use karna chahiye.

### Better: root se recursion

Depths dobara use karne ka kitaabi tareeka depth-first search hai. Har insaan ke bachchon ki list banao, phir:

```
dfs(v, d):
    depth[v] = d
    for each child c of v:
        dfs(c, d + 1)

dfs(1, 0)
```

Har insaan ek baar visit hota hai, to time O(n) hai. Ye perfect dikhta hai. Example 1, 2 aur 4 par chalta hai, aur n = 6 wale Example 3 par bhi. **Lekin ye galat jawab deta hai!** Galat number nahi: 10^5 logon ki chain par program crash hota hai.

Kyun, ye dekho. `dfs` ki call tab tak khatam nahi hoti jab tak uske andar ki saari calls khatam na hon. Chain par dfs(1) dfs(2) ko call karta hai, jo dfs(3) ko call karta hai, aur aise hi. Jab hum insaan 10^5 tak pahunchte hain, saari 10^5 calls abhi zinda hain, intezaar me. Har ek ka memory me ek **stack frame** hai: uske parameters `v` aur `d`, bachchon par loop ki position, aur wapas kahan jaana hai.

```
dfs(1, 0)                      waiting for dfs(2)
  dfs(2, 1)                    waiting for dfs(3)
    dfs(3, 2)                  waiting for dfs(4)
      ...
        dfs(100000, 99999)     running: 10^5 frames alive
```

Star par tasveer bilkul alag hai. dfs(1) dfs(2) ko call karta hai, jiske koi bachche nahi aur wo turant return karta hai. Phir dfs(1) dfs(3) ko call karta hai, jo bhi turant return karta hai. Kabhi 2 se zyada frames zinda nahi hote. Wahi code, calls ki wahi ginti, aur 50000 guna chhota stack. Tree ki shape tay karti hai.

- **Python** default me lagbhag 1000 nested calls deta hai. Call number 1001 par wo `RecursionError` deta hai. Ye Runtime Error hai, 1001 logon ki chain par hi.
- **C++** me aisa koi counter nahi, par stack chhota hai: aksar 8 MB, Windows par kabhi sirf 1 MB. Is `dfs` ka ek frame bachchon ke loop ke saath lagbhag 50 se 100 bytes leta hai. 10^5 frames ko lagbhag 5 se 10 MB chahiye. Ye bilkul kinare par hai, to program ek judge par pass ho sakta hai aur doosre par segmentation fault se crash.
- **Java** har thread ka stack size tay karta hai. Kuch judges bada dete hain, kuch nahi. Uspar bharosa nahi kar sakte.

Tum Python ki limit `sys.setrecursionlimit` se badha sakte ho. Par wo sirf suraksha jaanch hataata hai. Frames ko phir bhi memory chahiye, aur Python ke neeche ka asli C stack khatam ho sakta hai, to program bina kisi message ke mar jaata hai. Limit badalne se gehraai nahi badalti.

> **Note:** Recursion har us call ka ek frame rakhta hai jo abhi return nahi hui. Iski memory recursion ki **gehraai** ke saath badhti hai, calls ki ginti ke saath nahi. Tree ke liye recursion ki gehraai tree ki height hai.

To recursion ka time sahi hai, O(n), par memory galat: O(height) stack, jo O(n) ho sakta hai. Hume O(n) time aur O(1) stack chahiye.

### Optimal

Vaade p_i < i ko phir dekho. Iska matlab log pehle se acche order me hain: har parent apne har bachche se pehle likha hai. To "pehle parent tak pahunchne" ke liye recursion ki zaroorat nahi. Register ka order ye kaam hamare liye karta hai.

```
depth[1] = 0
for i from 2 to n:
    depth[i] = depth[p[i]] + 1
```

Ye sahi kyun hai? Chalo i par induction se sabit karte hain.

- **Shuruaat.** Loop se pehle depth[1] = 0 set hai. Yahi root ki depth hai.
- **Kadam.** Maan lo kadam i se pehle insaan 1 se i − 1 tak ki saari depths sahi hain. Insaan i ka parent p_i hai, aur p_i < i, to p_i ki depth un sahi wali me se ek hai. Tab depth[p_i] + 1 theek insaan i ki depth hai.
- To aakhri kadam ke baad har depth sahi hai.

Chalo ise Example 1, parents `1 2 2 4 1 6`, par chalate hain:

```
i   p[i]   depth[p[i]]   depth[i]
2    1         0            1
3    2         1            2
4    2         1            2
5    4         2            3
6    1         0            1
7    6         1            2
```

Jawab `0 1 2 2 3 1 2` hai, jo sample se milta hai.

Loop n − 1 kadam chalta hai: O(n) time. Ye n + 1 numbers ke do arrays use karta hai, `int` me har ek lagbhag 400 KB, to kul 800 KB. Memory limit 256 MB hai, usse 300 guna se zyada. Aur ye O(1) stack use karta hai: poore run me wahi kuch local variables, tree chahe kitna bhi gehra ho. 10^5 logon ki chain par ye star jitna hi tez hai.

Dekho recursion aur loop ke beech kya badla. Dono pehle ke logon ki depths yaad rakhte hain. Recursion ye bhi yaad rakhta tha ki har adhoori call me wo *kahan* tha, aur usi se stack bhara. Loop ke paas kabhi adhoora kaam nahi hota: jab kadam i khatam hota hai, insaan i hamesha ke liye ho gaya.

Ab sahi idea ke andar ek lalchane wala galat mod. Kyunki har insaan ko sirf apna parent chahiye, shayad loop ka order matter nahi karta? Chalo ise ulta chalate hain, i = n se 2 tak, Example 1 par. Insaan 7 depth[6] padhta hai, jo abhi 0 hai, to use 2 ki jagah 1 milta hai. Insaan 5 depth[4] padhta hai, abhi 0, aur 3 ki jagah 1 paata hai. Zyadatar jawab chhote aate hain. Order matter karta hai: bachchon se pehle parents. Vaada p_i < i "1, 2, 3, …" ko aisa order banata hai.

> **Note:** Loop isliye chalta hai kyunki wo nodes ko aise order me visit karta hai jahan har parent pehle aata hai. Jab problem tumhe aisa order de, use use karo, aur recursion gayab ho jaata hai.

**Agar vaada na hota to?** Maan lo parents ke koi bhi number ho sakte. Tab index order safe nahi. Ilaaj: intezaar karne wale nodes ko call stack ki jagah apni banayi structure me, heap par, rakho. Bachchon ki lists banao aur queue use karo:

```
queue = [1], depth[1] = 0
while queue is not empty:
    v = take from the front of queue
    for each child c of v:
        depth[c] = depth[v] + 1
        put c at the back of queue
```

Ye breadth-first search hai. Queue me n tak nodes ho sakte hain, par wo normal array ya `vector` me heap par rehti hai, jo poori memory limit use kar sakti hai, chhota stack nahi. Queue ki jagah explicit stack bhi chalta hai. Dono O(n) time aur O(n) heap memory hain, aur dono chain par safe hain.

## Code likho

Agar induction aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya root ki depth loop se pehle 0 set hui?
- Kya loop 2 se n tak **upar** jaata hai?
- Kya arrays ka size n + 1 hai, taaki index n valid ho?
- Kya kahin bhi **recursion nahi** hai?
- Kya n = 1 khaali doosri line ke saath chalta hai? C++ aur Java me numbers padho, lines nahi, aur khaali line se koi dikkat nahi.
- Kya input tez padha gaya? 10^5 numbers: C++ me `ios::sync_with_stdio(false)`, aur Java me `Scanner` ki jagah byte reader.
- Kya output ek string me bana aur ek baar print hua? 10^5 alag prints dheeme hain.

[[code-tabs]]

C++ aur Java code line by line ek jaisa hai. C++ me arrays `vector<int>` hain, jo numbers ko heap par rakhta hai. Java me har array waise bhi heap par hai. C reference me wo global arrays hain, jo bhi stack ke bahar rehte hain.

> **Note:** Bade local array ki wahi dikkat hai jo gehre recursion ki: `main` ke andar `int depth[100001];` stack par 400 KB rakhta hai. Ye 8 MB me aata hai, par 10^7 wale nahi aayenge. Bade arrays global memory me, `vector` me, ya heap par jaate hain.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain aur dekhte hain ki har insaan apne parent ki depth kaise padhta hai.

[[visual:family-register-dry-run]]

**Time complexity (samay):** O(n): har insaan ek kadam.

**Space complexity:** heap par do arrays ke liye O(n), aur O(1) stack. Recursive DFS ko O(height) stack chahiye, O(n) tak. Brute force ko O(1) extra memory par O(n · height) time chahiye.

Chalo teeno ideas ki tulna do chhor wale trees par karte hain, n = 10^5 ke saath:

```
                      star (height 1)      chain (height 99999)
climb to root         10^5 steps           5 * 10^9 steps (TLE)
recursive DFS         2 frames deep        10^5 frames deep (crash)
index-order loop      10^5 steps           10^5 steps
```

Sirf loop dono par safe hai.

Dilchasp observations:

- **Ek hi tree shape ke hisaab se aasan ya jaanleva ho sakta hai.** Sirf random trees wale tests dono bugs chhod dete hain. Jab har parent pehle ke saare logon me se random chuna jaaye, to 10^5 nodes ke tree ki average depth lagbhag 12 aur height lagbhag 30 hoti hai. Isiliye hamare tests jaan-boojh kar chains aur brooms jodte hain.
- **Recursion wo memory leta hai jo tumne kabhi declare nahi ki.** Tumne koi array nahi likha, par program ne har level ka ek frame use kiya.
- **Accha order recursion ki jagah le leta hai.** Recursion ye pakka karne ka ek tareeka hai ki parent bachchon se pehle sambhla jaaye. p_i < i jaisa vaada wahi order muft me deta hai.

Humne kaise test kiya:

- Brute force ne har shape ke chhote trees jaanche: random, chain, star, broom aur balanced.
- 1000 se zyada logon ki chains Python recursion pakadti hain. 10^5 logon ki chains aur brooms root tak chadhne wala idea pakadte hain.
- Random registers galat order wala processing pakadte hain.
- Khaali line ke saath n = 1, aur 10^5 ki chain, sabse chhote aur sabse bade output ke liye.

Aam galtiyan:

- Jo tree chain ho sakta hai uspar recursive DFS likhna.
- Har node ke liye root tak chadhna.
- Loop ko n se 2 tak neeche chalana.
- n = 1 wala case bhool jaana.

Is chapter ke related sawaal: `iterative-total` (chalta jod jahan recursion isi tarah crash hota hai) aur `halving-call-tree` (recursion jisme calls bahut hain par stack uthla hai).

Interview follow-ups:

- **Subtree sizes.** Har insaan ke kitne vanshaj hain, khud ko gin kar? Sabke liye size[i] = 1 rakho, phir loop ulta chalao: i = n se 2 tak, size[i] ko size[p_i] me jodo. Ab ulta order hi sahi hai, kyunki har bachcha parent se pehle poora hona chahiye. Example 1 ke sizes 7, 4, 1, 2, 1, 2, 1 hain.
- **Tree ki height.** Ye sabse badi depth hai. Array par ek aur pass, ya loop ke andar hi maximum rakho.
- **Jab parents kisi bhi order me hon tab depth.** Queue ke saath BFS, ya explicit stack ke saath DFS, jaisa upar dikhaya. Dono intezaar karne wale nodes ko heap par rakhte hain.
- **Kya Python sach me chahe to recursion rakh sakta hai?** Ek aam trick hai DFS ko bade stack wale naye thread me chalana, `threading.stack_size` se, oonchi recursion limit ke saath. Ye pass ho sakta hai, par judge ke system par nirbhar hai, aur code loop se lamba ho jaata hai. C++ me kuch log compiler ya system settings se stack badhate hain, jo zyadatar judges allow nahi karte. Loop ko koi trick nahi chahiye.
- **"Insaan a aur insaan b ke beech kitni generations?"** bahut saare sawaalon ke liye. Iske liye lowest common ancestor chahiye, jo aage ka topic hai. Is problem ki depths uska pehla kadam hain.

**Revision card:** depth[1] = 0; i = 2..n ke liye depth[i] = depth[p_i] + 1, sahi kyunki p_i < i; O(n) time, O(1) stack; recursion O(height) stack hai aur chadhna O(n · height) time.

**Jab input pehle se parents ko bachchon se pehle likhta hai, use order me chalo. Register ne recursion ka kaam tumhare liye kar diya.**
