## Samasya

**Boards boards ki taraf point karte hain: `nxt[i]` board `i` ke baad ka board hai, aur `0` exit hai. Board `s` se, loop se pehle ke boards (`mu`) aur loop ke boards (`lam`) gino. Agar trail exit par khatam ho, to trail ke boards ki ginti aur `0` print karo. Sirf kuch variables use karo.**

```text
Input              Output
2                  2 3
6 4                2 0
0 5 2 6 3 2
3 2
2 3 0
```

Entry 1 aise chalti hai: `4 → 6 → 2 → 5 → 3 → 2 → 5 → …`. Boards 4 aur 6 loop se pehle aate hain, to `mu = 2`. Loop `2 → 5 → 3` hai, to `lam = 3`. Entry 2 `2 → 3` chalti hai aur board 3 exit hai: 2 boards, koi loop nahi, to hum `2 0` print karte hain.

## Samasya samjho

Turant code par mat koodo. Linked lists par ginti wale problems me hi off-by-one galtiyan rehti hain, isliye hum bilkul saaf rahenge ki kya gin rahe hain.

> **Note:** Ginti ka loop likhne se pehle ek vaakya me bolo ki ginti ki ek ikaai kya hai. Yahan wo hai "ek board". "Ek arrow" nahi, "do pointers ka ek round" nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Trail ek array me rakhi **linked list** hai: board `i` `nxt[i]` ki taraf point karta hai, aur `0` null hai.
- Hum **`s`** se shuru karte hain. Jin boards tak hum kabhi nahi pahunchte wo maayne nahi rakhte, chahe unka apna loop ho.
- **`mu`** pehle loop board se **pehle ke alag boards** ginta hai. Agar `s` loop par hai, to `mu = 0`.
- **`lam`** **loop ke boards** ginta hai. Khud ki taraf point karne wala board `lam = 1` deta hai.
- **Loop na ho** to jawab hai "trail ke boards" aur `0`. Trail `2 → 3 → exit` me 2 boards hain, `s` aur exit board dono gin kar.
- Hume **`O(1)` extra memory** chahiye: koi marks array nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain:

```cpp
pair<int, int> tailAndLoop(const vector<int>& nxt, int s) {
    // 1. is there a loop? (and find one board on it)
    // 2. lam: walk once round the loop
    // 3. mu: find where the loop begins, counting the boards before it
}
```

Har line abhi nahi pata. Par kaam pehle hi teen chhote sawaalon me bant gaya, aur har ek aisa number lautata hai jise hum haath se check kar sakte hain.

### Input ke baare me sawaal

- Kya `s` loop par ho sakta hai? **Haan**, aur tab `mu = 0`.
- Kya board khud ki taraf point kar sakta hai? **Haan**: `lam = 1`.
- Kya poora trail ek board ka ho sakta hai? **Haan**: `nxt[s] = 0` deta hai `1 0`, aur `nxt[s] = s` deta hai `0 1`.
- Kitna bada? Ek entry me **`10^5` boards tak**, aur saari entries milakar `10^5`.

### Trail ke baare me sawaal

- Kya har trail me loop hai? **Nahi.** Kuch exit board par khatam hote hain.
- Kya loop poora trail ho sakta hai? **Haan**: jab `s` loop par ho, to parivaar ka dekha har board us par hai, aur `mu = 0`.
- Kya do entries boards share kar sakti hain? **Har entry apna alag test hai** apne `n` aur apne arrows ke saath, to unke beech kuch aage nahi jaata. Par ek entry ke andar kai boards ek hi board ki taraf point kar sakte hain, to ek board me kai taraf se "ghusa" ja sakta hai.

### Output ke baare me sawaal

- Loop ho to: **`mu lam`**, jahan `mu` 0 ho sakta hai aur `lam` kam se kam 1 hai.
- Loop na ho to: **`length 0`**, jahan `length` kam se kam 1 hai.
- Kya numbers se dono cases alag pehchaan sakte hain? **Haan**: `lam = 0` sirf tab hai jab loop na ho, kyunki har asli loop me kam se kam ek board hai.

> **Note:** Dhyan do ki `mu + lam` (ya `length`) hamesha un **alag** boards ki ginti hai jo parivaar dekhta hai. Ye haath se nikale har jawab ka muft sanity check hai.

### Array padhna

Input ki doosri line `nxt[1]`, `nxt[2]`, …, `nxt[n]` isi kram me deti hai. To **position `i`** ka number **board `i` ka** arrow hai, "trail ka `i`-va board" nahi. Chalo `s = 4` aur line `4 3 2 1` par practice karte hain: board 1 4 ki taraf point karta hai, board 2 3 ki taraf, board 3 2 ki taraf, board 4 1 ki taraf. `s = 4` se parivaar `4 → 1 → 4 → …` chalta hai: 2 boards ka loop jo `s` par shuru hota hai, to jawab `0 2` hai. Boards 2 aur 3 ka apna loop hai, par 4 se aane wala koi use kabhi nahi dekhta. Agar tum line ko "trail kram se" padhoge, to bilkul alag jawab aayega, isliye apni padhaai par bharosa karne se pehle hamesha kuch arrows bana kar dekho.

Ab time ka budget. `n` ka jod `10^5` hai. Har entry par `O(n)` kaam karne wala tareeka theek hai; ek lambe trail par `O(n^2)` karne wala lagbhag `5 · 10^9` steps hai aur time me khatam nahi hoga.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
s = 1, nxt = [1]                 1 → 1 → …              answer: 0 1
```

**Kyun ye example?** Sabse chhota loop, aur wo `s` par shuru hota hai. Dono numbers apni seema par hain: `mu = 0`, `lam = 1`. Galat value se shuru hone wala lap counter yahan turant pakda jaata hai.

```text
s = 1, nxt = [2, 3, 4, 5, 6, 7, 7]
1 → 2 → 3 → 4 → 5 → 6 → 7 → 7 → …                      answer: 6 1
```

**Kyun ye example?** Lamba approach aur chhota sa loop. Hum dekhenge ki yahan slow aur fast ko milne me 6 rounds lagte hain, aur 6 loop ki lambai **nahi** hai. Ye example ek lalchane wale shortcut ko khatam karta hai.

```text
s = 4, nxt = [0, 1, 2, 3]        4 → 3 → 2 → 1 → exit    answer: 4 0
```

**Kyun ye example?** Koi loop hi nahi. Jawab **boards** ginta hai: 4, 3, 2, 1 chaar boards hain, jabki unhe sirf teen arrows jodte hain. Arrows ginne se 3 aata hai, jo galat hai.

Kuch observations:

- **Observation 1.** Har trail ya to ek tail ke baad loop hai, ya ek seedhi line jo exit par khatam hoti hai. Loop ho to alag boards theek `mu + lam` hain.
- **Observation 2.** Jab pointer loop ke **kisi bhi** board par khada ho, to usi board par wapas aane tak chalne me theek `lam` moves lagte hain. To ek loop board mil jaaye to `lam` aasan hai.
- **Observation 3.** Agar do pointers trail par `lam` boards ki doori par hon aur saath chalein, to wo ek hi board par theek tab hote hain jab peeche wala loop tak pahunch jaaye. Isse `mu` milta hai.

Ye raha pehle sample ki entry 1 us shakal me jo har loop wale trail ki hoti hai:

```text
          5
        ↗   ↘
      2   ←   3       loop:     2 → 5 → 3 → 2    (lam = 3)
      ↑
      6               approach: 4 → 6            (mu = 2)
      ↑
      4  (entry s)

      1 → exit   (board 1 is never reached from 4)
```

Approach dandi hai, loop upar ka chhalla. `mu` dandi naapta hai aur `lam` chhalla. Neeche ka har tareeka in do hisson ko bina tasveer banaye naapne ka tareeka hai.

### Brute force

`s` se chalo aur har board ke liye wo step likho jis par hum pehli baar wahan pahunche (`first[board] = step`). Jab pehli baar aise board par pahunchein jiska step pehle se likha hai, to loop band ho gaya:

```python
first = [-1] * (n + 1)
step, cur = 0, s
while cur != 0 and first[cur] == -1:
    first[cur] = step
    step, cur = step + 1, nxt[cur]
if cur == 0:  answer = (step, 0)
else:         answer = (first[cur], step - first[cur])
```

Ye sahi kyun hai? Jo board wapas aata hai wo entry hai, aur us par pehli baar `mu` steps ke baad pahunche the, to `first[cur] = mu`. Abhi ka step dekhe gaye alag boards ki ginti hai, `mu + lam`, to fark `lam` hai. Loop na ho to `step` boards ginta hai. Ye `O(n)` time aur `first` ke liye `O(n)` memory hai.

Judge ke liye ye memory koi samasya nahi: `10^5` numbers ke liye 256 MB bahut hai, to ye solution pass hota hai. Ise apne tez code ko check karne me use karo. Agle tareeke ka maqsad classic follow-up hai, "loop ko **bina** extra memory ke naapo", jo interviews me aise hi poochha jaata hai, aur jo tab zaroori hai jab "list" kisi niyam se bane numbers ka lamba sequence ho, jisme index karne ko kuch na ho.

Agar brute ka idea rakhein par array hata dein? Step `k` par, ye jaanne ke liye ki abhi ka board pehle aaya tha ya nahi, aur kab, hum `s` se dobara `k` steps chalte hain. Har check `k` tak ka kharcha hai, to `10^5` boards ke trail ke liye lagbhag `5 · 10^9` moves. Yahi **TLE** wala idea hai, aur hamare `anti` tests me theek aise trails hain.

### Optimal

Hum jawab teen chhote steps me banate hain, har ek ki apni wajah ke saath.

**Step 1: loop ka ek board dhoondho, ya saabit karo ki loop nahi hai.** Ye lesson ka Floyd tareeka hai. `slow` aur `fast` `s` se shuru hote hain; har round `slow` 1 board chalta hai aur `fast` 2. Round se pehle hum check karte hain ki `fast` dono moves kar sakta hai (`nxt[fast] != 0` aur `nxt[nxt[fast]] != 0`). Agar nahi kar sakta, to trail do boards ke andar khatam hota hai aur loop nahi hai. Agar loop hai, to dono pointers us par aa jaate hain, aur unke beech ka gap har round theek 1 ghatta hai, to unhe ek hi board par utarna padta hai. Use `m` kaho, milne wala board.

Agar loop nahi hai, to bhi hume boards ki ginti chahiye. `s` se exit tak ek saada walk, boards ginte hue, wo de deta hai. Wo walk `O(n)` hai aur ek counter use karta hai.

Race ke dauran hi `lam` kyun na gin lein? Kyunki race ke dauran hume nahi pata ki `slow` pehli baar loop par kab khada hota hai, to hum sahi pal par ginti shuru nahi kar sakte. Race ke baad hume ek baat pakki pata hai: milne wala board loop **par** hai. Step 2 ko bas yahi ek pakki baat chahiye. Achhe algorithms aksar aise chalte hain: pehle ek baat lo jis par bharosa ho, phir agli baat usi par banao.

**Step 2: loop gino.** Milne wale board se tab tak chalo jab tak wapas na aa jao:

```python
lam = 1
cur = nxt[meet]
while cur != meet:
    cur = nxt[cur]
    lam += 1
```

Counter ko dhyan se dekho. Hum use **1** se shuru karte hain kyunki move `cur = nxt[meet]` loop ke `lam` moves me se pehla hi hai. Self-loop me `nxt[meet] == meet`, `while` kabhi nahi chalta, aur `lam = 1`. Sahi.

**Step 3: gap se tail gino.** Yahan hum is chapter ka "k-th from the end" idea dobara use karte hain. `ahead` ko `s` ke theek `lam` boards baad rakho, aur `behind` ko `s` par. Ab dono ko ek-ek board chalao, moves ginte hue, jab tak wo ek hi board par khade na hon.

Isse `mu` kyun milta hai? `j` moves ke baad `behind` `j` boards chala hai aur `ahead` `j + lam`.

- Jab tak `j < mu`, `behind` abhi tail par hai. `ahead` kahin aur hai: agar wo usi board par hota, to us board par step `j` aur step `j + lam` dono par pahuncha gaya hota, to wo loop par hota, par `behind` tail par hai. To wo alag hain.
- Jab `j = mu`, `behind` entry par khada hai. `ahead` `lam` boards aage hai, jo loop ka ek poora chakkar hai: wo bhi entry. Wo milte hain.

To moves ki ginti theek `mu` hai. Agar `mu = 0`, to `ahead` `s` ke `lam` boards baad hai, jo khud `s` hai, aur loop zero moves karta hai.

> **Note:** Ye wahi trick hai jo "the k-th node from the end" me thi: fixed gap wale do pointers, saath chalte hue. Wahan gap k tha aur rukna null par tha. Yahan gap `lam` hai aur rukna "wo ek hi board par khade hain" par.

Chalo pehle sample ki entry 1 par teeno steps chalate hain: `s = 4`, `nxt[1..6] = 0 5 2 6 3 2`.

```text
Step 1         slow   fast
start            4      4
round 1          6      2     nxt[4] = 6, nxt[6] = 2
round 2          2      3     nxt[2] = 5, nxt[5] = 3
round 3          5      5     nxt[3] = 2, nxt[2] = 5   -> meet at 5

Step 2         cur    lam
start            3      1     cur = nxt[5] = 3
                 2      2
                 5      3     back at 5: lam = 3

Step 3         behind  ahead  mu
start            4       5     ahead = 4 → 6 → 2 → 5 (3 moves)
move 1           6       3     1
move 2           2       2     2   -> equal: mu = 2
```

Jawab `2 3` hai. Sanity check: `mu + lam = 5`, aur parivaar boards 4, 6, 2, 5, 3 dekhta hai: paanch alag boards.

Entry 2 hai `s = 2`, `nxt[1..3] = 2 3 0`. Pehle round se pehle `nxt[2] = 3` aur `nxt[3] = 0`, to `fast` do moves nahi kar sakta: loop nahi. Boards gino: 2, 3, phir 0. Do boards: `2 0`.

Ab galat mod, kyunki har ek asli bug hai jise hamare tests pakadte hain.

**Galat mod 1: "rounds ki ginti hi loop ki lambai hai".** Entry 1 me pointers 3 rounds baad mile aur `lam` 3 hai, to sahi lagta hai. Par `s = 1`, `nxt = [2, 3, 4, 5, 6, 7, 7]` lo: approach me 6 boards hain aur loop me 1. `fast` board 7 par pahunch kar wahin rehta hai. `slow` ko pahunchne me 6 rounds lagte hain. Wo 6 rounds baad milte hain, aur `lam` 1 hai. Rounds asal me kya hain: milna `r` rounds ke baad hota hai jahan `2r − r = r` `lam` ka **multiple** hai, aisa pehla `r` jo kam se kam `mu` ho. To `r = lam` sirf tab jab tail chhoti ho. **Seekh: step 1 loop ki lambai ka ek multiple batata hai, lambai kabhi nahi. Loop ka ek chakkar lagao.**

Chalo us example ko table me dekhte hain, taaki "rounds" aur "loop ki lambai" ka fark saaf dikhe:

```text
round   slow   fast
start     1      1
1         2      3
2         3      5
3         4      7
4         5      7
5         6      7
6         7      7    -> meet after 6 rounds, but the loop 7 → 7 has 1 board
```

`fast` 3 rounds baad loop par pahunchta hai aur phir loop ke akele board par bas intezaar karta hai, kyunki self-loop use har baar 7 par hi wapas bhejta hai. Milna `slow` tay karta hai, jise approach chalne me `mu = 6` rounds lagte hain. To lambe approach par round ki ginti loop nahi, lagbhag **tail** naapti hai.

**Galat mod 2: boards ki jagah arrows ginna.** Bina loop ke trail `4 → 3 → 2 → 1 → exit` ke liye, `while nxt[cur] != 0: cur = nxt[cur]; length += 1` jaisa loop 3 ginta hai, yani moves. Statement boards maangta hai, 4. **Seekh: loop se pehle ikaai tay karo, aur 1 board ka trail test karo, jahan boards = 1 aur arrows = 0.**

**Galat mod 3: lap counter 0 se shuru.** Agar tum `lam = 0; cur = nxt[meet]; while cur != meet: cur = nxt[cur]; lam += 1` likhte ho, to tum pehle ke **baad** ke moves ginte ho, to har loop ek kam aata hai, aur self-loop 0 aata hai. Wo `0` to "koi loop nahi" wale jawab jaisa dikhta hai. **Seekh: apna ginti wala loop sabse pehle sabse chhote case, self-loop, par chalao.**

**Step 3 ka ek aur sahi tareeka.** Tum `mu` us tareeke se bhi nikaal sakte ho jaise pichhle problem ne entry nikaali: `slow` ko wapas `s` par rakho, `fast` ko milne wale board par rehne do, aur dono ko ek-ek board chalao, barabar hone tak moves ginte hue. Wahan ke proof ne dikhaya tha ki wo theek `mu` moves baad entry par milte hain. Dono tareeke `O(n)` hain; gap wale tareeke ko `lam` pata hone ke baad milne wala board bhi nahi chahiye, isliye hum use yahan dikhate hain.

> **Note:** Ek hi number ke do alag sahi tareeke ek tohfa hain: dono ko random tests par chalao aur milao. Jab wo hazaaron cases par sahmat hon, to bug ko dono me ek hi tarah hona padega, jo kam hi hota hai.

Interview me kaunsa likho? Koi bhi, jab tak tum bata sako ki wo kyun chalta hai. Reset wala code me chhota hai. Gap wala ek vaakya me prove karna aasan hai ("ek chakkar ki doori, to wo theek loop par milte hain"), aur ye interviewer ko dikhata hai ki tum k-th-from-the-end problem se rishta dekhte ho. Time ho to dono ka zikr karo aur ek chuno; isse bina minute barbaad kiye range dikhti hai.

> **Note:** In steps ko yaad rakhne ka achha tareeka hai bina dekhe kisi dost ko, ya khud ko, zor se samjhana: "meet, lap, gap". Har step ki wajah apne shabdon me bolna yaad rakhne ke sabse mazboot tareekon me se hai; dobara padhna sabse kamzor me se.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya step 1 `fast` ke dono moves karne se pehle unhe check karta hai? Haan, `nxt[fast]` aur `nxt[nxt[fast]]`.
- Kya no-loop branch **boards** ginti hai, `s` se shuru karke `0` par rukte hue? Haan.
- Kya lap counter **1** se shuru hota hai? Haan, aur self-loop 1 deta hai.
- Kya step 3 se pehle `ahead` ko **theek `lam`** baar chalaya? Haan, `lam` chakkar wale `for` loop se.
- Kya step 3 moves ginta hai, boards nahi? Haan: barabar hone tak ke moves ki ginti `mu` hai, aur 0 moves bhi sahi jawab hai.
- Kya hum har entry ke saare `n` numbers padhte hain? Haan, trail ke bahar ke boards ke bhi.

Is chapter me hamesha ki tarah, list array ki tarah aati hai kyunki judges text padhte hain. Array ka index node hai, aur `nxt[x]` C++ me `x->next` hai ya Java me `x.next`. Agar asli nodes pasand hain, to pehle array se bana lo; teeno steps nahi badalte.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain. Teen phase dekho: do pointers ka board 5 par milna, lap counter ka 3 tak chadhna, aur jodi `behind`, `ahead` ka board 2 par band hona.

[[visual:parikrama-dry-run]]

### Time complexity kya hai?

Step 1 zyada se zyada `mu + lam` rounds leta hai. Step 2 `lam` moves leta hai. Step 3 `ahead` ko rakhne me `lam` moves aur saath me `mu` moves leta hai. No-loop ginti `length` moves leti hai. Har hissa alag boards ki ginti ka zyada se zyada ek chhota multiple hai, to Time complexity har entry par `O(n)` aur kul `O(sum of n)` hai: kuch laakh pointer moves.

Ise brute force se milao: wo bhi `O(n)` time hai, to sirf time par dono barabar hain. Fark sirf memory ka hai, aur yahi wo sauda hai jo ye chapter sikhata hai: marks ke array se bachne ke liye hum trail par kuch extra chakkar chukate hain.

### Space complexity kya hai?

`slow`, `fast`, `cur`, `ahead`, `behind` aur teen counters: `O(1)` extra space. Brute force `first` array ke liye `O(n)` use karta hai.

### Dilchasp observations

- `mu + lam` ka jod trail ke alag boards ki ginti hai, loop ho ya na ho (`lam = 0` matlab "koi nahi").
- Floyd ka milne wala round `r` ye maanta hai: `r` `lam` ka multiple hai, aur `mu ≤ r < mu + lam`. To `r = lam` theek tab jab `mu ≤ lam`; lambi tails `r` ko bada multiple bana deti hain.
- Step 3 "k-th from the end" ki gap technique hai `k = lam` ke saath. Is chapter ke ideas ek doosre ko dobara use karte hain.
- `lam` is par nirbhar nahi ki tum loop par kahan se shuru karte ho: kisi bhi loop board se chakkar wahi ginti deta hai. Isiliye milne wala board, wo jahan bhi ho, step 2 ke liye chalta hai.
- Wahi teen steps kisi bhi aise sequence ko naapte hain jahan har value agli tay karti hai. Agle problems ise numbers aur arrays ke liye use karte hain.

### Aam galtiyan

- Floyd ke rounds ki ginti ko `lam` maan lena.
- Lap counter 0 se shuru karna, jisse self-loop "koi loop nahi" jaisa dikhta hai.
- Bina loop wale trail par boards ki jagah arrows ginna.
- `ahead` ko `lam − 1` ya `lam + 1` baar chalana: tab dono pointers kabhi poore chakkar ki doori par nahi hote, kabhi nahi milte, aur program hamesha chalta rehta hai.
- Pehle move se pehle `slow == fast` check karna, jo har trail par `s` par loop "dhoondh" leta hai.
- `mu lam` ki jagah `lam mu` print karna. Kram jawab ka hissa hai: pehle approach, phir loop.

### Haath se kaise jaanchein

Kisi bhi jawab `mu lam` ke liye `s` se trail ke `mu + lam + 1` boards likho. Aakhri board position `mu` (0 se ginte hue) wale board ke barabar hona chahiye, aur koi pehle ki jodi barabar nahi honi chahiye. Entry 1 par `2 3` ke liye: positions 0..5 hain `4 6 2 5 3 2`; position 5 position 2 ke barabar hai, aur pehle paanch sab alag hain. Ye check lagbhag har galat jawab ko seconds me pakad leta hai.

### Ek input me kai entries

10,000 tak entries ho sakti hain. Hamare tareeke me unke beech kuch reset nahi karna padta, kyunki ye input ke alawa koi array nahi rakhta: har call naye local variables se shuru hoti hai. Iske ulat brute force ko har entry ke liye size `n + 1` ka naya `first` array banana padta hai (ya purana saaf karna); pichhli entry ka ganda array dobara use karna multi-test problems ka classic bug hai. Input bhi tez padho: Python me sab ek saath padh kar split karo; Java me file ke neeche wala `In` reader use karo, `Scanner` nahi.

### Edge cases jo hamare tests check karte hain

Ek board exit ki tarah aur self-loop ki tarah; do boards jo ek doosre ki taraf point karte hain; 1 aur 2 boards ke loops ke saath lambe approaches (jahan round ki ginti `lam` se bahut door hai); aise loops jahan parivaar kabhi nahi pahunchta; even aur odd lambai ke trails jo exit par khatam hote hain; `s` par shuru hone wale loops jinme kai boards point karte hain; 10,000 chhoti entries; `10^5` boards ke trails loop ke saath aur bina, jahan shuruaat se dobara chalna bahut dheema hai.

### Tests aise kyun dikhte hain

Galat idea sirf apne liye bane case par fail hota hai. Lambe approach, chhote loop wale trails "rounds = lam" shortcut ke liye hain, kyunki santulit trails par rounds aksar sanyog se `lam` ke barabar hote hain. Har sample me ek no-loop entry hai, to arrows ginna turant fail hota hai. Self-loops minimal, edge aur boundary groups me hain, kyunki 0 se shuru hone wala lap counter unhe 0 bana deta hai. Aur `10^5`-board wale trails shuruaat se dobara chalne wale idea ke liye hain: wo sahi hai, par arabon moves time limit me nahi samaate.

### Interview follow-ups

- "Loop kahan shuru hota hai?" Wo board lautao jahan `behind` aur `ahead` milte hain; `ring-road-loop-entry` theek yahi poochhta hai, closer ke saath.
- "Sequence list nahi, kisi niyam se bane numbers hain." `nxt[x]` ki jagah `f(x)` ke saath wahi code; dekho `token-machine-repeat`.
- "`1..n` me `n + 1` numbers ka array; bina extra memory ke dohraya hua dhoondho." Har index ko node aur uski value ko arrow maano; dekho `roll-call-repeat-number`.
- "Sirf loop ki lambai, please." Steps 1 aur 2 kaafi hain; step 3 ki zaroorat nahi.
- "Kya sirf ek extra pass me `mu` mil sakta hai?" Haan: step 1 ke baad ek pointer ko `s` par reset karo aur dono ko ek-ek chalao jab tak mil na jaayein, moves ginte hue. Ye step 3 ki jagah le leta hai aur use `lam` nahi chahiye.

**Reflection ek naye idea ko purane se jodta hai: "k-th from the end" ka gap aur "slow aur fast" ki race ek hi tool hain, chuni hui doori wale do pointers, aur loop ki lambai pata ho to tail ki lambai bas ek chakkar ka gap hai.**
