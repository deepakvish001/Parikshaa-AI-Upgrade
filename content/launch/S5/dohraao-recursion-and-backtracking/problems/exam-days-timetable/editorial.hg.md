## Samasya

**`n` test papers me se har ek ko `k` din ke week ka ek din milna chahiye. Har paper ke free dinon ki ek list hai, aur kuch papers ke jode clash karte hain (wo ek din share nahi kar sakte). Theek ek timetable kaam karta hai. Use print karo.**

```text
Input          Output
4 3 4          3 2 1 3
3 1 2 3
1 2
2 1 2
2 1 3
1 2
1 3
2 3
3 4
```

Paper 2 sirf din 2 par ho sakta hai. Paper 3 paper 2 se clash karta hai, to wo din 1 leta hai. Paper 1 dono se clash karta hai, to uske liye din 3 bachta hai. Paper 4 sirf paper 3 se clash karta hai, aur din 3 uska akela doosra free din hai.

## Samasya samjho

Seedhe code par mat koodo. Ye revision ki samasya hai, to isme module ke do ideas mile hain: pruning ke saath backtracking, aur leap of faith jo recursive search ko apni choices undo karne deta hai. Naya hissa wo **kram** hai jisme search apni choices karti hai. Statement in me se kisi ka naam nahi leta.

> **Note:** "Theek ek timetable kaam karta hai" ek mazboot vaada hai. Iska matlab hai hum pehle mile timetable par ruk sakte hain, aur ye batata hai ki setter ne paheli dhyaan se banai hai. Ek jawab ke liye bani paheliyan aksar aise banai jaati hain ki laaparwah search jawab milne se pehle der tak bhatakti hai.

Chalo statement ko uske **key hisson** me todte hain:

- `n` **papers** aur `k` **din** (2 se 4) hain.
- Har paper ko **theek ek** din milta hai.
- Paper sirf apne **free dinon** me se ek le sakta hai.
- **Clash** karne wale do papers ek din share nahi kar sakte. Jo clash nahi karte wo share kar sakte hain.
- **Theek ek** timetable hai. Hum har paper ka din, paper ke kram me, print karte hain.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
vector<int> planDays(const vector<int>& allowed) {
    // allowed[v] = bitmask of the free days of paper v
    // return the day of every paper
}
```

Abhi body nahi pata. Par input (free din aur clashes), output (har paper ka ek din) aur dinon ko rakhne ka tareeka pata hai: **bits** ke roop me, to "paper `u` se din `d` hatao" ek operation hai.

### Input ke baare me sawaal

- Kya paper ka sirf ek free din ho sakta hai? **Haan.** Tab uska din tay hai.
- Kya paper ke saare `k` din free ho sakte hain? **Haan.**
- Kya paper kisi se clash na kare, ho sakta hai? **Haan.** Tab sirf uske free din matter karte hain.
- Kya do papers do baar clash kar sakte hain? **Nahi**, har jodi zyada se zyada ek baar di jaati hai, aur koi paper khud se clash nahi karta.
- Kya clash list kisi kram me hai? **Nahi.** Clash `u v` ko `v u` bhi likha ja sakta hai.

### Numbers ke baare me sawaal

- Har paper ko ek free din dene ke kitne tareeke hain? `k^n` tak: `4^120` lagbhag `1.8 · 10^72` hai. Koi search un sab ko nahi aazma sakti.
- Recursion kitni gehri hai? Har paper ka ek level, to zyada se zyada `121` frames. Ye har language me surakshit hai.

### Output ke baare me sawaal

- `n` dinon ki ek line? **Haan**, pehle paper 1 ka din.
- Kya koi aur sahi jawab ho sakta hai? **Nahi.** Timetable unique hai.

> **Note:** Clash ek **do-taraf** ka niyam hai. Agar paper 3 paper 7 se clash karta hai, to paper 7 paper 3 se clash karta hai. Input padhte waqt clash ko dono papers ki lists me jodo. Ye bhoolna hamare wrong solutions me se ek hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Natural tool pruning chapter wali backtracking hai: papers ko ek-ek karke din do, aur jab clash dikhe, wapas jaakar pehle ki choice badlo. Do sawaal tay karte hain ki ye tez hai ya bekaar:

1. Hume **kab** pata chalta hai ki choice buri hai?
2. Agla **kaunsa** paper tay karein?

Jawab se pehle teen examples dekhte hain.

```text
n = 2, k = 2, paper 1 free {1}, paper 2 free {1, 2}, clash 1-2   ->  1 2
```

**Kyun ye example?** Ye sabse chhota case hai jahan clash matter karta hai. Paper 1 ke paas koi choice nahi, to paper 2 ko din 1 se bachna hai. Jo search clashes ko andekha karti hai wo `1 1` print karti hai.

```text
n = 4, k = 2, all free {1, 2}, paper 1 free {2}, clashes 1-2, 2-3, 3-4   ->  2 1 2 1
```

**Kyun ye example?** Ye do dinon ke saath clashes ka ek **raasta** hai. Paper 1 din 2 par tay hai, aur phir har paper apne pehle wale se tay hota hai. Agar hum pehle paper 4 tay karte aur galat guess karte, to teen papers baad pata chalta. Ye mushkil tests ki ek chhoti tasveer hai.

```text
the second sample: six papers, every paper has two free days   ->  3 3 1 1 2 2
```

**Kyun ye example?** Shuru me koi paper tay nahi hai. Har search ko ek baar **guess** karna padta hai. Pehla guess, paper 1 din 1 par, teen aur papers tak theek lagta hai aur phir paper 4 ko bina din ke chhod deta hai. Ye sabse chhota test hai jahan sach me wapas jaana padta hai.

Kuch observations:

- **Observation 1:** jis paper ke saare free din clash karne wale padosiyon ne le liye, wo kabhi rakha nahi ja sakta. Jaise hi aisa ho, current branch mar chuki hai, chahe us paper ki baari door ho.
- **Observation 2:** jis paper ka sirf **ek** sambhav din bacha hai, wo choice hai hi nahi. Use pehle rakhne me kuch nahi lagta aur wo doosre papers ke din hata sakta hai, jinka phir ek hi din bach sakta hai.
- **Observation 3:** galat guess sasta hai agar turant pata chale, aur bahut mehenga agar der se pata chale, kyunki beech me tay kiya sab kuch beech ki choices ke har mel ke liye dobara hota hai.

### Brute force

Sabse seedha sahi idea: free dinon ka har mel aazmao aur bina clash wala rakho.

```python
for days in product(*free):
    if all(days[u] != days[v] for u, v in edges):
        print(days)
        break
```

Ye sahi hai, aur 8 papers ke liye theek hai. Par melon ki ginti saari free lists ke size ka gunaa hai, `4^120` tak.

Ek samajhdaar pehli koshish hai **paper ke kram me seedhi backtracking**: paper 1 apna pehla free din leta hai jo kisi pehle ke clashing paper ke paas nahi; phir paper 2; aur aage; jab kisi paper ke paas koi din na bache, pichhle paper par wapas jaakar uska agla din aazmao.

```cpp
bool place(int v) {
    if (v == n) return true;
    for (int d = 1; d <= k; d++) {
        if (!free(v, d) || clashesWithEarlier(v, d)) continue;
        dayOf[v] = d;
        if (place(v + 1)) return true;
        dayOf[v] = 0;
    }
    return false;
}
```

Ye prune karta hai, aur kai paheliyan hal karta hai. Par hamara anti test dekho. Usme chaar papers ki 30 **chains** hain, `a - b - c - f`, jahan `f` din 1 par tay hai aur baaki teen ke din `{1, 2}` hain. Numbering pehle saare 30 `a` papers rakhti hai, phir saare `b`, phir saare `c`, aur saare `f` aakhir me. Paper ke kram me har `a` din 1 guess karta hai, jo har chain me galat hai. Har `b` aur `c` bina pareshani apne `a` ke peeche chalta hai. Sirf `f` papers tak pahunchne par search ko pata chalta hai ki chain 1 tooti hai. Wo sabse haal ki choice par wapas jaati hai, jo chain 30 ka `a` hai, aur phir se aazmati hai, baar-baar. Chain 1 ko theek karne ke liye use pehle baaki chains ke saare `2^29` mel aazmane padte hain: lagbhag `5 · 10^8` koshishein, har ek 120 papers tak chalti hui. **Seekh: seedhi backtracking utni hi achhi hai jitna uska kram. Agar sab kuch tay karne wale papers aakhir me aate hain, to har galat guess ki keemat bilkul aakhir me chukani padti hai.**

### Optimal

Do badlaav dono sawaalon ka jawab dete hain.

**Badlaav 1: forward checking (kab).** Har paper ke liye `options[v]` rakho, abhi bhi sambhav din: uske free din minus clashing papers ke le liye gaye din. Jab paper `v` ko din `d` milta hai, har bina din wale clashing paper `u` ke `options[u]` se `d` hatao. Agar koi `options[u]` khaali ho jaaye, to choice **abhi** mari hui hai (Observation 1), `u` ki baari aane par nahi.

**Badlaav 2: most constrained first (kaunsa).** Har step par bina din wala wo paper chuno jiske **sabse kam** options bache hain (barabari par chhota number). Ek option wala paper turant rakha jaata hai (Observation 2). Zero options wala paper turant mil jaata hai. Aur jab guess karna hi pade, hum wahan guess karte hain jahan galat hone ke sabse kam tareeke hain.

```python
def fill(left):
    if left == 0:
        return True
    v = the unplaced paper with the fewest options (smallest number on a tie)
    for d in options[v], in increasing order:
        day[v] = d
        remove d from options[u] for every unplaced u that clashes with v
        if no options[u] became empty and fill(left - 1):
            return True
        give d back to every u it was removed from
        day[v] = 0
    return False
```

Leap of faith se ispar bharosa karo. **Vaada:** jab ab tak din paaye papers dono niyam maante hain, aur `options` har bina din wale paper ke abhi sambhav din theek-theek rakhta hai, to `fill(left)` ya to timetable poora karke `true` lautata hai, ya `false` lautata hai aur `day` aur `options` ko bilkul waisa chhodta hai jaisa mila. Base case `left == 0` ka matlab har paper ko din mil gaya: ho gaya. Warna chuna gaya paper `v` current ko aage badhane wale har timetable me apne options me se ek lega hi; loop un sab ko aazmata hai, clashing papers se `d` hata kar `options` ko sahi rakhta hai, aur andar ki call par bharosa karta hai. Agar andar ki call fail ho, hataye din wapas diye jaate hain, to agli koshish usi state se shuru hoti hai. `v` ka har sambhav din aazmaya jaata hai, to agar koi completion hai, wo mil jaata hai.

Kram ye nahi badalta ki **kaunsa** timetable milta hai (sirf ek hai); ye badalta hai ki kitni jaldi.

Chains wale test par search 30 tay papers `f` (har ek ka ek option) se shuru hoti hai. Har ek apne `c` se din 1 hatata hai, to har `c` ka ek option bachta hai; `c` rakhne se uske `b` ka ek option bachta hai; aur aage. Poori paheli `120` placements me, ek bhi galat guess ke bina, hal ho jaati hai.

#### Index 0 se haath se chalao

Pehla sample chalate hain. Papers 1 se 4 ke free din `{1, 2, 3}`, `{2}`, `{1, 2}`, `{1, 3}` hain, aur clashes `1-2`, `1-3`, `2-3` aur `3-4` hain.

```text
fill(4): options 1:{1,2,3} 2:{2} 3:{1,2} 4:{1,3}
  pick paper 2 (1 option), place day 2
    remove 2 from paper 1 -> {1,3}, from paper 3 -> {1}
  fill(3): pick paper 3 (1 option), place day 1
    remove 1 from paper 1 -> {3}, from paper 4 -> {3}
    fill(2): pick paper 1 (1 option, smaller number than 4), place day 3
      paper 1 clashes with 2 and 3 only, both placed: nothing to remove
      fill(1): pick paper 4 (1 option), place day 3
        fill(0): every paper has a day: true
```

Timetable `3 2 1 3` hai. Har pick ka theek ek option tha, to kabhi guess ki zaroorat nahi padi. Ye aam hai: zyadatar achhi bani paheliyan tay papers rakh kar aur unka asar phailne dekar hal ho jaati hain.

#### Doosre sample par haath se chalao

Ab wo case jise guess chahiye. Papers 1 se 6 ke free din `{1,3}`, `{1,3}`, `{1,3}`, `{1,2}`, `{2,3}`, `{1,2}` hain, aur clashes `1-3`, `1-4`, `1-6`, `2-3`, `2-4`, `2-5`, `3-5`, `3-6` aur `4-5` hain.

```text
pick paper 1 (2 options, all papers have 2): place day 1
  paper 3 -> {3}, paper 4 -> {2}, paper 6 -> {2}
  pick paper 3 (1 option): place day 3
    paper 2 -> {1}, paper 5 -> {2}
    pick paper 2 (1 option): place day 1
      paper 4 has no 1, paper 5 has no 1: nothing changes
      pick paper 4 (1 option): place day 2
        paper 5 loses 2 -> {} : dead
      undo paper 4, no other day: return false
    undo paper 2: return false
  undo paper 3: return false
undo paper 1 day 1, give day 1 back to papers 3, 4, 6
place paper 1 on day 3
  paper 3 -> {1}
  pick paper 3: day 1, paper 2 -> {3}, paper 6 -> {2}
  pick paper 2: day 3, paper 5 -> {2}
  pick paper 5: day 2, paper 4 -> {1}
  pick paper 4: day 1
  pick paper 6: day 2
  every paper has a day
```

Timetable `3 3 1 1 2 2` hai. Ek galat guess ki keemat chaar placements aur chaar undos thi, kyunki forward checking ne use tabhi maar diya jab paper 5 ke din khatam hue. Ye bhi dekho ki undo ne papers 3, 4 aur 6 ko din 1 kaise wapas diya: uske bina doosri koshish ek tooti state se shuru hoti.

#### Galat raaste jo dekhne layak hain

**Galat raasta 1: seedha paper ka kram.** Sahi, chhota, aur kai inputs par tez, to poora laga lagta hai. Hamare chain tests use pehli chain theek karne se pehle lagbhag `2^29` mel aazmane par majboor karte hain. **Seekh: search me kram koi chhoti baat nahi. Tay cheezein pehle tay karo.**

**Galat raasta 2: kabhi undo na karna.** "Sabse bandhe paper ko chuno aur use uska pehla option do" ek achha **anumaan niyam** hai, aur forward checking ke saath ye pehla sample aur zyadatar random tests bina kisi guess ke hal karta hai. To backtracking hatane ka lalach aata hai. Doosre sample par ye paper 1 ko din 1 par rakhta hai, ek bina din wale paper tak pahunchta hai, aur jaane ki koi jagah nahi: ye `0` wala timetable print karta hai. **Seekh: heuristic search ka kram tay karta hai; wo search ki jagah nahi leta.**

**Galat raasta 3: ek taraf store kiya clash.** `u v` padh kar sirf `v` ko `u` ki list me jodna kaafi lagta hai, kyunki "clash record ho gaya". Par jab `v` ko `u` se pehle din milta hai, forward check `v` ki list par chalta hai, jisme `u` nahi hai. To `u` din rakhe rehta hai, aur baad me use le leta hai. Do clashing papers ek din share karte hain. Hamare zyadatar tests ise pakadte hain, pehla sample bhi. **Seekh: do-taraf ke niyam ke liye dono dishayen store karo.**

**Galat raasta 4: din wapas dena bhoolna.** Agar undo step `d` ko padosiyon ke options me wapas nahi daalta, to paper ki doosri koshish jitne hone chahiye usse kam options ke saath shuru hoti hai. Tab search akele timetable ko chook sakti hai. **Seekh: recursive call se pehle kiya har badlaav usi frame me call ke baad undo hona chahiye.**

#### Chain test, chhota karke banaya

Yahan chain test sirf do chains, aath papers ke saath hai, taaki hum dono searches ko haath se follow kar sakein. Papers 1 aur 2 free sire `a` hain, papers 3 aur 4 `b`, papers 5 aur 6 `c`, aur papers 7 aur 8 tay `f`:

```text
chain 1:  paper 1 - paper 3 - paper 5 - paper 7 (fixed day 1)
chain 2:  paper 2 - paper 4 - paper 6 - paper 8 (fixed day 1)
papers 1 to 6 are free on {1, 2}
```

Akela timetable `2 2 1 1 2 2 1 1` hai: har `c` ko din 1 se bachna hai, to wo 2 leta hai; har `b` 1 leta hai; har `a` 2 leta hai.

**Paper ka kram.** Paper 1 din 1 aazmata hai, paper 2 din 1 aazmata hai, papers 3 aur 4 din 2 ke saath peeche chalte hain, papers 5 aur 6 din 1 ke saath, aur paper 7 (din 1 par tay) paper 5 se clash karta hai. Search wapas jaati hai: paper 6, paper 5, paper 4, paper 3 ke paas koi aur choice nahi, to paper 2 din 2 par badalta hai, aur paper 2 ke neeche sab dobara hota hai. Paper 7 phir fail hota hai, kyunki chain 1 abhi bhi galat hai. Ab jaakar paper 1 badalta hai. Do chains ke saath ye kuch darjan steps hain; 30 chains ke saath yahi pattern 29 baar aur double hota hai.

**Most constrained first.** Papers 7 aur 8 ka ek-ek option hai aur wo pehle rakhe jaate hain. Paper 7 rakhne se paper 5 se din 1 hatta hai, to paper 5 ka ek option bachta hai; wo agla rakha jaata hai aur paper 3 ko ek option ke saath chhodta hai; aur aage. Aath placements, koi undo nahi.

#### Asli tests par dono searches ka kharcha

Anti tests par, 30 chains ke saath, seedhe kram ko chain 1 theek karne se pehle baad ki chains ki lagbhag `2^29 ≈ 5.4 · 10^8` marammat chahiye, aur har marammat darjanon papers par chalti hai: kisi bhi time limit se bahut aage. Hamara C++ version teeno chain tests par limit ke andar khatam nahi hota, aur do random 120-paper tests par bhi time out hota hai, jo isi tarah ke chhote jaal chhupate hain. Most constrained search chains aur bade random tests par 120 papers bina undo ke rakhti hai. Uska sabse vyast test doosre sample ke block ki bees copies hai: har block me ek galat guess, kul 80 undos, phir bhi sirf kuch sau steps.

#### Most constrained first itna achha kyun chalta hai

Search ko ek tree socho. Root khaali timetable hai; har level ek paper rakhta hai; har node ke utne bachche hain jitne chune gaye paper ke options. Tree ka size lagbhag har level ki branching ka **gunaa** hai. Agar hum ek option wala paper rakhte hain, to wo level bilkul nahi bantta. Agar do options wala rakhte hain, to do me bantta hai. Hamesha sabse kam options wala paper chun kar hum har step par gunaa jitna ho sake chhota rakhte hain. Forward checking un numbers ko **taaza** rakhta hai jinhe ye dekhta hai: har placement ke baad options ghatte hain, aur naye tay papers dikhte hain.

Ek doosra asar bhi hai. Zero options wala paper sabse zyada bandha hai, to niyam mari hui branches turant dhoondhta hai, us paper ka number aane par nahi. Isiliye chains bina guess ke hal hoti hain: tay papers pehle aate hain, har ek ek aur paper ko tay karta hai, aur ye tay hona har chain me neeche tak chalta hai.

> **Note:** Niyam har case me samasya ko aasaan nahi banata. Clashes wale papers ko din dena graph colouring samasya hai, aur saare inputs ke liye koi tez tareeka nahi pata. Most constrained first ek heuristic hai: ye hamari jaisi, ek jawab ke liye bani paheliyon par behtareen hai, aur statement ka vaada hi hume is par bharosa karne deta hai.

#### Humne timetable unique kaise pakka kiya

Generator pehle ek chhupa timetable banata hai. Wo sirf un papers ke beech clashes jodta hai jinke usme alag din hain, aur har paper ke free dinon me uska chhupa din hota hai, to chhupa timetable hamesha sahi hai. Phir wo wahi search chalata hai, **do** timetables maangte hue. Agar doosra maujood hai, to wo ek niyam jodta hai jise chhupa timetable maanta hai aur doosra todta hai: un do papers ke beech clash jo doosre timetable me din share karte hain par chhupe me nahi, warna jahan dono alag hain us paper ka ek free din kam. Ye tab tak dohraata hai jab tak search sirf ek na dhoondhe. Validator har test par yahi jaanch chalata hai.

#### Kitni gehri, kitni tez, kitni memory?

Recursion har paper ka ek frame hai: zyada se zyada `121` frames. Paper chunna saare `n` papers scan karta hai, `O(n)`, aur forward check paper ki clash list par chalta hai. Hamare tests par search zyada se zyada kuch sau placements karti hai, to Python bhi second ke kuch sauvein hisse me khatam ho jaata hai. Memory options, din aur clash lists hai: `O(n + m)`, plus har frame me rakhi badle padosiyon ki list.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya har clash **dono** papers ki lists me joda gaya? Haan.
- Kya `options[v]` ek bitmask hai jo free dinon se shuru hota hai? Haan.
- Kya har step **sabse kam** options wala bina din ka paper chunta hai, barabari par chhota number? Haan.
- Kya din `d` rakhna `d` ko sirf **bina din wale** clashing papers se hatata hai, aur yaad rakhta hai kaun badle? Haan.
- Kya branch tabhi rukti hai jab koi option set khaali ho? Haan.
- Fail hui call ke baad, kya hataye din wapas diye jaate hain aur paper ka din 0 hota hai? Haan.

Python, C++ aur Java references `left`, `v`, `choices` aur `d` ko naam wale variables me rakhte hain, taaki dry run har pick, har placement aur har undo dikha sake.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: dead end kab pakadna hai, aur agla kaunsa paper tay karna hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Har pick ka ek option hai, to search paper 2, phir paper 3, phir papers 1 aur 4 rakhti hai, aur kabhi kuch undo nahi karti.

[[visual:timetable-dry-run]]

### Time complexity kya hai?

Sabse bure case me sahi colouring ki koi bhi search exponential hai: `k^n` mel tak. Forward checking aur most constrained first ke saath har placement `O(n + deg)` ka hai, aur hamare tests par placements ki ginti `n` ke kareeb hai. To in paheliyon par Time complexity lagbhag `O(n · (n + m))` hai, chain tests par paper ke kram ke `2^30` aur usse zyada ke muqable.

### Space complexity kya hai?

Clash lists aur options ke liye `O(n + m)`, plus `O(n)` frames, har ek apne badle padosiyon ki list rakhta hua (kul milakar zyada se zyada `O(m)`).

### Dilchasp observations

- Alag **kram** ke saath wahi search ek arab steps se sau tak aa jaati hai. Ordering heuristics backtracking ke sabse taakatwar tools me se hain.
- Forward checking door ki failure ko turant wali bana deta hai. Har placement par thoda kaam lagta hai aur poore subtrees bachte hain.
- Search ko papers number ke kram me kabhi nahi chahiye. Wo unhe us kram me padhti hai jo heuristic ko pasand ho, aur sirf output number ke kram me, `day` array se, print hota hai.
- Bitmask "din `d` hatao" ko ek `xor`, aur "kitne options" ko ek bit count bana deta hai.
- Pruning chapter ka mini sudoku isi tarah ki paheli hai: har khaali cell ek paper hai, digits din hain, aur row, column aur box ke niyam clashes hain. Sabse kam sambhav digits wala cell chunna wahi heuristic hai.

### Aam galtiyan

- Har clash ko sirf ek paper ki list me store karna.
- Fail hui koshish ke baad hataye din wapas na dena.
- Backtracking hata dena kyunki heuristic "aam taur par chal jaata hai".
- Papers ko number ke kram me chunna, jo sahi hai par bahut dheema ho sakta hai.
- Clashes sirf chhote number wale papers se jaanchna, paper-kram wali search ki aadat jo kram badalte hi toot jaati hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek paper; bina clash ke papers; clashes ka ek triangle; aakhri paper se tay hone wala raasta; ek star jiske centre ko aakhri free din milta hai; doosre sample ka block bees baar dohraya (har ek me ek guess chahiye); 30 chains jinke tay papers aakhir me aate hain, 2, 3 aur 4 dinon ke saath; 120 papers aur 440 clashes tak ki random paheliyan; aur ek week jahan saare chaar din aise papers use karte hain jo sab aapas me clash karte hain.

### Interview follow-ups

- "Sirf ek nahi, saare timetables gino." Pehle par mat ruko; har poore timetable par 1 jodo. Wahi pruning phir bhi madad karti hai, par ginti bahut badi ho sakti hai.
- "Kuch papers ek hi din hone chahiye." Search se pehle aise papers ko ek me milao: wo free din (intersection) aur clashes (union) share karte hain.
- "Barabari par sabse zyada clashes wala paper chuno." Ye degree heuristic hai. Ye un graphs par madad karta hai jahan option ginti me kai barabariyan hon.
- "Week lamba hai, jaise 30 din, aur zyadatar papers zyadatar din free hain." Tab most constrained first phir bhi chalta hai, par sirf forward checking zyada tay nahi kar paata, aur mazboot propagation madad karti hai: jaise, agar ek group jisme sab alag hone chahiye, usme koi din sirf ek paper ke options me ho, to wo paper use hi lega. Sudoku solvers yahi idea use karte hain.
- "Timetable shayad na ho; tab -1 print karo." Jab koi timetable nahi hota, search top par pehle se `false` lautati hai, to us case me -1 print karo. Tab uniqueness ka vaada sahi hone ke liye nahi, sirf speed ke liye chahiye.
- "Wo din pehle aazmao jo padosiyon ke liye sabse zyada options chhode." Ye least-constraining-value heuristic hai: ye dinon ka kram tay karta hai, jabki most constrained first papers ka.

**Reflection: is samasya ne module ke do tools jode. Pruning ke saath backtracking search deti hai, leap of faith uske undo ko imaandaar rakhta hai, aur forward checking ke saath sabse bandhe paper ko pehle chunna ek aisi search ko jo `2^30` steps le sakti thi, seedha akele timetable tak le jaata hai.**
