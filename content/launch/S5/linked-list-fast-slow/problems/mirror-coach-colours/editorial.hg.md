## Samasya

**Train coaches ki ek linked list hai: coach `i` ka colour code `val[i]` hai aur uske peeche ka coach `nxt[i]`, aur aakhri coach ke baad `0`. Sirf kuch variables use karke tay karo ki codes dono kinaron se ek jaise padhe jaate hain ya nahi, aur train ko bilkul waisa hi chhodo jaisa tha. `YES` ya `NO` print karo, phir pehle coach se train ke codes.**

```text
Input              Output
2                  YES
5 3                7 2 9 2 7
2 2 7 7 9          NO
5 4 1 0 2          5 8 6 5
4 2
6 5 5 8
3 4 0 1
```

Train 1 hai `3 → 1 → 5 → 2 → 4`, codes `7 2 9 2 7` ke saath: dono kinaron se ek jaisa. Train 2 hai `2 → 4 → 1 → 3`, codes `5 8 6 5` ke saath: kinare milte hain, par `8` aur `6` nahi. Har doosri line train ko bina badle dikhati hai.

## Samasya samjho

Turant code par mat koodo. Array par "dono kinaron se ek jaisa" check karna do-index wala loop hai. Linked list par ye asli samasya hai, kyunki list sirf aage chalti hai.

> **Note:** Jab koi linked-list samasya aasan array samasya jaisi lage, to poochho ki array version ko aisa kya chahiye jo list nahi de sakti. Yahan array version peeche se chalta hai. Singly linked list me koi "peeche" nahi hota.

Chalo statement ko uske **key hisson** me todte hain:

- Train arrays me rakhi ek **linked list** hai: `val[i]` value hai, `nxt[i]` agla coach, `0` end.
- List coach **`h`** se shuru hoti hai, aur har coach us par ek baar hai. **Numbers shuffled hain**: coach 1 pehla coach nahi hai.
- **Mirror train** aage aur peeche se ek jaisi padhi jaati hai: codes ka palindrome.
- Kaam karte waqt hum links **badal** sakte hain, par train **wapas theek** honi chahiye. Doosri output line yahi check karti hai.
- Hume **`O(1)` extra memory** chahiye: codes ki koi copy nahi.

Koi logic likhne se pehle, chalo functions ka dhaancha likh lete hain:

```cpp
int reverseChain(vector<int>& nxt, int start) {
    // turn start → … → end into end → … → start, return the new first
}

bool isMirror(const vector<int>& val, vector<int>& nxt, int head) {
    // find the middle
    // reverse the second half
    // compare the halves
    // reverse the second half back
}
```

Har line abhi nahi pata, par plan pehle se chaar chhote steps ka hai.

### Input ke baare me sawaal

- Kya train me ek coach ho sakta hai? **Haan.** Ek coach dono taraf se ek jaisa padha jaata hai: `YES`.
- Kya codes dohra sakte hain? **Haan**, bilkul; mirror train ko dohrav chahiye.
- Kya coach `h` hamesha coach 1 hai? **Nahi.** Hamesha `h` se shuru karo.
- Kya train ke bahar coaches hain? **Nahi.** `h` se chain saare `n` coaches chhooti hai.
- Kitna bada? **`n` ka jod `5 · 10^4` tak.**

### Hum kya badal sakte hain, uske sawaal

- Kya hum codes `val` badal sakte hain? **Koi wajah nahi.** Check unhe sirf padhta hai, aur restore step ko sirf link ke badlaav ulatne hain.
- Kya hum links `nxt` badal sakte hain? **Haan, kuch der ke liye**, jab tak function lautne par har link wapas apni jagah ho.
- Kya hum train ki ek doosri, ulti copy bana sakte hain? Ye phir se `O(n)` extra memory hai, codes copy karne jaisa hi. Maqsad un links ko dobara use karna hai jo pehle se hamare paas hain.

### Output ke baare me sawaal

- Pehli line: **`YES` ya `NO`**.
- Doosri line: **saare `n` codes train ke kram me**, `h` se. Agar train restore karna bhool gaye, to ye line chhoti ya galat aati hai.
- Kya even lambai mirror ho sakti hai? **Haan**: `9 9` aur `1 2 2 1` mirrors hain. Tab koi ek beech wala coach nahi hota.

"Peeche" theek-theek kyun nahi hai? Array me position `len − 1 − i` ek ghatav door hai. Linked list me kisi coach tak pahunchne ka ek hi tareeka hai engine se shuru karke `nxt` links ek-ek karke follow karna. Har coach apne peeche wala coach jaanta hai aur kuch nahi; koi coach apne aage wala coach nahi jaanta. To "is coach se pehle wala coach" ek poore walk ki keemat leta hai. Is samasya ka har achha tareeka us keemat ko baar-baar chukane se bachne ka tareeka hai.

Ab time ka budget. `5 · 10^4` coaches: `O(n)` turant hai. Har jodi ke liye engine se chalne wala tareeka ek lambi train par lagbhag `n^2 / 2 ≈ 1.25 · 10^9` steps hai: bahut dheema.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
codes in train order: 42                     answer: YES
```

**Kyun ye example?** Ek coach. "Beech" akela coach hai, doosra aadha khaali hai, aur kuch compare nahi hota. Jo code maanta hai ki doosre aadhe me kam se kam ek coach hai, wo yahan crash hota hai ya bakwaas print karta hai.

```text
codes in train order: 1 2 3 4 2 1            answer: NO
```

**Kyun ye example?** Even lambai, aur sirf **beech ke do coaches** alag hain. Bahar ki jodiyan `1-1` aur `2-2` milti hain. Jo tareeka beech ki jodi chhodta hai wo `YES` kehta hai.

```text
codes in train order: 7 2 9 2 7              answer: YES
```

**Kyun ye example?** Odd lambai. Beech ke coach (`9`) ka koi jodidaar nahi aur use kisi se compare nahi karna. Isi ko hum haath se chalayenge.

Kuch observations:

- **Observation 1.** Mirror check position `i` ko position `len − 1 − i` se compare karta hai, pehle aadhe ke `i` ke liye. Odd train ke beech wale coach ka koi jodidaar nahi.
- **Observation 2.** Agar hum doosre aadhe par **ulta** chal paate, to check ek loop hota: ek pointer aage se, ek peeche se, saath kadam.
- **Observation 3.** Hum doosre aadhe ko ulta chalne layak **bana sakte hain**: uske links ulte kar do. Chain ulti karne me sirf teen variables lagte hain. Aur kyunki do baar ulta karne se original wapas aata hai, hum end me use undo kar sakte hain.

Ye raha pehle sample ki train 1 jaise coaches asal me jude hain, aur wahi train neeche wale plan ke step 2 ke baad:

```text
before:   [3:7] → [1:2] → [5:9] → [2:2] → [4:7] → 0
           head            slow

after reversing the part after slow:
          [3:7] → [1:2] → [5:9] → [2:2] → 0
                                    ↑
          [4:7] ────────────────────┘          (4 → 2 → 0)
           second
```

Har dabba `[coach number : code]` hai. Ulta karne ke baad do chains hain: ek engine se, ek guard van se, aur dono coach 2 par khatam hoti hain. Dono par saath chalna sahi jodiyan compare karta hai.

### Brute force

Codes ko train ke kram me ek array me copy karo, phir use uske ulte se milao:

```python
codes = []
cur = head
while cur != 0:
    codes.append(val[cur])
    cur = nxt[cur]
answer = (codes == codes[::-1])
```

Ye `O(n)` time hai, links ko kabhi nahi chhoota, aur sahi hai. Ye `codes` ke liye `O(n)` extra memory leta hai. Hamari limits me ye har test pass karta hai. To aur kyun seekhein? Kyunki "list ko `O(1)` space me palindrome check karo" ek standard interview sawaal hai, aur iska jawab is chapter ke teen hunar ek saath sikhata hai: middle node, do hisson par pointer walk, aur list ko wapas theek karna.

Agar copy bhi mana karein aur links badalna bhi? Tab position `len − 1 − i` padhne ke liye har baar engine se chalna padega. Pehle aadhe ke har `i` ke liye lagbhag `len` moves, to kul lagbhag `len^2 / 2`. `5 · 10^4` coaches ki mirror train par (jahan loop kabhi jaldi nahi rukta) ye ek arab se zyada moves hain: **TLE**.

### Optimal

Hum plan ke peeche chalte hain, ek-ek step.

**Step 1: pehle aadhe ka end dhoondho.** Ye lesson ka middle-node tareeka hai, ek soch-samajh kar kiye chunav ke saath. `slow` aur `fast` `head` se shuru hote hain. Jab tak `fast` do moves kar sake (`nxt[fast] != 0` aur `nxt[nxt[fast]] != 0`), `slow` ko 1 aur `fast` ko 2 chalao.

`slow` kis coach par rukta hai? Chalo dono parities check karte hain:

```text
odd, 5 coaches:   c1 c2 c3 c4 c5
  start  slow=c1 fast=c1
  round  slow=c2 fast=c3
  round  slow=c3 fast=c5    nxt[c5] = 0: stop      slow = c3, the middle

even, 4 coaches:  c1 c2 c3 c4
  start  slow=c1 fast=c1
  round  slow=c2 fast=c3    nxt[nxt[c3]] = 0: stop  slow = c2, the FIRST middle
```

To is condition ke saath `slow` **pehle aadhe ke aakhri coach** par rukta hai: odd lambai me beech wala, even lambai me do beech walon me se pehla. Dono cases me doosra aadha `nxt[slow]` se shuru hota hai, aur wo pehle aadhe se kabhi lamba nahi hota.

> **Note:** Loop condition tay karti hai ki tumhe kaunsa middle milega. `while fast and fast.next` (yahan: `fast != 0 and nxt[fast] != 0`) even lambai par **doosre** middle par rukta hai. Dono "beech" hain; kisi kaam ke liye sirf ek sahi hai. Yahan hume pehle aadhe ka end chahiye.

**Step 2: doosra aadha ulta karo.** Ye raha chhota sa reverse loop. Agla chapter ise gehraai se padhta hai; abhi hume bas itna chahiye. `cur` se chain par chalo, usse pehle wala coach `prev` me rakho, aur har link ghuma do:

```python
def reverse_chain(nxt, start):
    prev = 0
    cur = start
    while cur != 0:
        after = nxt[cur]   # remember where to go next
        nxt[cur] = prev    # turn this coach's link around
        prev = cur         # step forward
        cur = after
    return prev            # the old last coach is the new first
```

Teen variables hain `prev`, `cur` aur `after`. Chaar lines ka kram maayne rakhta hai: overwrite karne se **pehle** `nxt[cur]` ko `after` me bachana padega, warna baaki chain kho jaayegi.

Chalo ise chain `2 → 4` (coach 2 phir coach 4, phir `0`) par trace karte hain:

```text
          prev  cur  after   change
start       0    2
step 1      2    4     4     nxt[2] = 0
step 2      4    0     0     nxt[4] = 2
return 4: the chain is now 4 → 2 → 0
```

**Step 3: compare karo.** `p` ko `head` par aur `q` ko ulte aadhe ke naye pehle coach par rakho. Jab tak `q != 0`, `val[p]` aur `val[q]` compare karo, phir dono ko chalao. Hum `q` par loop karte hain kyunki ulta aadha **chhota** (ya barabar) hai: jab wo khatam hota hai, har jodi check ho chuki hoti hai, aur odd train me `p` theek beech wale coach par rukta hai, jise jodidaar nahi chahiye.

**Step 4: restore.** Doosra aadha phir ulta karo, aur use `slow` ke baad jodo: `nxt[slow] = reverse_chain(nxt, second)`. Do baar ulta karne se original kram milta hai, aur doosre ulte ka naya pehla coach doosre aadhe ka purana pehla coach hai, theek wahi jo shuru me `nxt[slow]` tha.

Check ke dauran `slow` kahin samajhdaar jagah point kyun karta hai? Step 2 ke baad `nxt[slow]` me ab bhi doosre aadhe ka purana pehla coach hai. Wo coach ab ulte aadhe ka **aakhri** hai, aur uska `nxt` `0` hai. To `head` se chala pehla aadha `head … slow` hai, phir wo ek coach, phir `0`. Step 3 me hum `p` se `slow` ke aage kabhi nahi chalte (hum `q` par rukte hain), to ye ajeeb haalat nuksaan nahi karti, aur step 4 use theek kar deta hai.

Chalo pehle sample ki train 1 par chaaro steps haath se chalate hain: `h = 3`, `val[1..5] = 2 2 7 7 9`, `nxt[1..5] = 5 4 1 0 2`. Train hai `3 → 1 → 5 → 2 → 4`, codes `7 2 9 2 7` ke saath.

```text
Step 1     slow  fast   check
start        3     3
round 1      1     5    nxt[3] = 1, nxt[1] = 5
round 2      5     4    nxt[5] = 2, nxt[2] = 4
stop                    nxt[4] = 0          slow = 5 (code 9, the middle)

Step 2     reverse the chain from nxt[5] = 2:  2 → 4  becomes  4 → 2
           second = 4, nxt[4] = 2, nxt[2] = 0

Step 3     p (code)   q (code)
           3 (7)      4 (7)    same
           1 (2)      2 (2)    same
           5          0        q is 0: stop, every pair matched -> YES

Step 4     reverse 4 → 2 back to 2 → 4, set nxt[5] = 2
           the train is 3 → 1 → 5 → 2 → 4 again: prints 7 2 9 2 7
```

Train 2: `h = 2`, train ke kram me codes `5 8 6 5` (coaches `2 → 4 → 1 → 3`). Step 1 `slow` ko coach 4 (pehla middle) par rokta hai. Step 2 `1 → 3` ko `3 → 1` me ulta karta hai. Step 3 coach 2 ko coach 3 se compare karta hai (`5` aur `5`: same), phir coach 4 ko coach 1 se (`8` aur `6`: alag). Jawab `NO` hai. Step 4 phir bhi chalta hai aur train restore karta hai.

Ab ek jaal wala even case, doosre sample ki train 3: train ke kram me codes `1 2 3 4 2 1` (coaches `6 → 5 → 4 → 3 → 2 → 1`).

```text
Step 1     slow  fast
start        6     6
round 1      5     4
round 2      4     2     nxt[2] = 1, nxt[1] = 0: stop      slow = 4 (code 3)

Step 2     reverse 3 → 2 → 1  into  1 → 2 → 3,  second = 1

Step 3     p (code)   q (code)
           6 (1)      1 (1)    same
           5 (2)      2 (2)    same
           4 (3)      3 (4)    different -> NO

Step 4     reverse 1 → 2 → 3 back and set nxt[4] = 3
```

Teesri jodi beech ki jodi hai, coach 4 aur coach 3, aur sirf wahi alag hai. Hamara loop us tak pahunchta hai kyunki `slow` **pehle** middle par ruka, to doosra aadha `3, 2, 1` hai: teen coaches, pehle aadhe jitne hi.

**Do baar ulta karne se wahi train kyun milti hai?** Reverse loop chain ke andar har arrow `x → y` ko `y → x` bana deta hai, aur purane pehle coach ko `0` ki taraf point karwa deta hai. Dobara karne se har `y → x` wapas `x → y` banta hai, aur purana aakhri coach (ab pehla) phir `0` ki taraf point karta hai, jaisa shuru me tha. To chain bilkul pehle jaisi hai, aur function uska purana pehla coach lautata hai, jise hum `slow` ke baad jodte hain. Train me aur kuch nahi chhua gaya: step 2 ne sirf doosre aadhe ke andar ke links badle.

> **Note:** **Har** raaste par restore karo. Jo function step 4 se pehle jaldi `NO` lauta deta hai, wo peeche tooti train chhodta hai. Hamare code me loop sirf `ok = False` set karke break karta hai, to step 4 hamesha chalta hai.

Ab galat mod. Har ek asli code ka bug hai, aur har ek hamare tests pakadte hain.

**Galat mod 1: restore bhool jaana.** Jawab wali line sahi hai, par doosri line tooti train par chalti hai: `head … slow`, phir ek coach, phir `0`. Train 1 par ye `7 2 9 2 7` ki jagah `7 2 9 2` print karta hai: aakhri coach kho gaya. Interview me ye bug chupchaap hota hai: function "chalta" hai, aur baad me koi aur code toot jaata hai. **Seekh: jab koi data structure udhaar lo, to jaisa mila tha waisa lautao, aur test karo ki lautaya.**

**Galat mod 2: doosra middle.** Loop `while fast != 0 and nxt[fast] != 0` ke saath, even train par `slow` **doosre** middle par rukta hai, aur `nxt[slow]` ko ulta karne se pehla middle doosre ke saath bina jodi ke reh jaata hai. Doosre sample ki train 3 (`1 2 3 4 2 1`) par beech ki jodi `3` aur `4` kabhi compare nahi hoti, aur code `YES` kehta hai. **Seekh: even lambai par jaano ki tumhara loop kaunsa middle deta hai, aur 4-coach wala case bana kar dekho.**

**Galat mod 3: galat pointer par loop.** `while q != 0` ki jagah `while p != 0` likhna. Check ke dauran `head` se walk ulte aadhe se **lamba** hai: wo ab bhi doosre aadhe ke purane pehle coach (ab ulte aadhe ki tail) tak pahunchta hai, aur odd train me beech wale coach tak bhi. Jab `q` pehle se `0` hai, loop ek extra coach ko `val[0]` se compare karta hai, jo asli code nahi, aur har mirror train ko `NO` kehta hai. **Seekh: chhoti taraf par loop chalao, aur jaano ki wo kaunsi taraf hai.**

> **Note:** Neeche ka code padhne se pehle `reverse_chain` ko chaar line ke varnan se khud likhne ki koshish karo, phir teen coaches ki chain par trace karo. Yaad se code likhna, chahe bura hi sahi, aur phir use theek karna, sahi version do baar padhne se zyada sikhata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya middle loop ki condition `nxt[fast] != 0 and nxt[nxt[fast]] != 0` hai, taaki `slow` pehla aadha khatam kare? Haan.
- Kya `reverseChain` badalne se pehle `nxt[cur]` bachata hai? Haan, `after` me.
- Kya khaali doosre aadhe (1-coach train) ke liye `reverseChain(nxt, 0)` chalta hai? Haan: loop nahi chalta, aur ye `0` lautata hai.
- Kya compare loop **while `q != 0`** chalta hai? Haan.
- Kya doosra aadha wapas ulta hokar `nxt[slow] = …` se har raaste par juda hai, `NO` wale par bhi? Haan.
- Kya output walk `isMirror` lautne ke **baad**, `h` se hota hai? Haan, to wo train ki asli haalat dikhata hai.

Is chapter me hamesha ki tarah, list arrays me aati hai kyunki judges text padhte hain: `nxt[x]` C++ me `x->next` hai aur Java me `x.next`. `nxt[cur] = prev` badalna theek ek node ka `next` pointer badalna hai. Asli nodes ke saath code line by line wahi hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain. Dekho `slow` beech par rukta hai, dono kinaron se jodiyan check hoti hain, aur har train ka aakhri frame, jahan doosra aadha wapas lagaya jaata hai.

[[visual:mirror-dry-run]]

### Time complexity kya hai?

Step 1 `n / 2` rounds hai. Step 2 doosre aadhe par ek baar chalta hai, step 3 zyada se zyada ek baar, step 4 ek baar aur. Aakhri print poori train par chalta hai. Har step `O(n)` hai, to Time complexity har train par `O(n)` aur kul `O(sum of n)` hai.

Chalo `n` coaches ki train ke liye aur theek gino: step 1 lagbhag `n / 2` rounds karta hai, steps 2 aur 4 har ek `n / 2` coaches chhoote hain, step 3 zyada se zyada `n / 2` jodiyan, aur print `n` coaches. Kul lagbhag `3n` pointer moves, poore input ke liye kuch laakh. Copy wala brute force lagbhag `2n` moves karta hai, to asal me dono barabar tez hain; fark sirf memory ka hai.

### Space complexity kya hai?

`slow`, `fast`, `p`, `q`, `ok`, aur reverse loop ke teen variables: `O(1)` extra space. Hum links badalte zaroor hain, par sirf kuch der ke liye, aur sirf diye gaye `nxt` array ko dobara use karke.

### Dilchasp observations

- Ye tareeka "badlo, phir restore karo" hai. Ye `O(1)` space sirf isliye hai kyunki links badalne me kuch kharcha nahi; agar list read-only hoti, to `O(n)` copy chahiye hoti.
- Kai threads wale program me check ke dauran list padhne wala doosra thread tooti list dekhega. Isiliye kuch teams shared code me ye trick mana karti hain aur `O(n)` copy maan leti hain. Dono jaanna, aur kab kaunsa sahi hai, yahi asli hunar hai.
- Middle loop lesson jaisa hi hai; yahan sirf middle ka chunav maayne rakhta hai.
- `q` par loop dono parities me chalta hai: odd train me ulte aadhe me `head` se `slow` tak ke walk se ek coach kam hai, aur even train me pehle aadhe jitne hi; dono tarah wo kabhi lamba nahi hota.
- Step 2 ke baad list thodi der ke liye karvat leta hua **Y** hai: do chains (`head … slow` aur ulta aadha) jo dono doosre aadhe ke purane pehle coach par khatam hoti hain. Ye `branch-lines-junction` wali hi Y shakal hai, jo ise sochne ka achha tareeka hai.

### Recursion ka kya?

Ek mashhoor recursive trick hai: list ke end tak recurse karo, aur wapas aate waqt har coach ko head se aage badhte pointer se compare karo. Ye koi link nahi badalti, aur chhoti hai. Par har coach ek stack frame hai, to `5 · 10^4` coaches ki train ko `5 · 10^4` frames chahiye. Ye `O(n)` chhupi memory hai, jo maqsad hi khatam kar deti hai, aur Python me ya default stack wale Java me stack overflow se crash ho sakti hai. Bade `n` wali list samasya ke liye seedha loop zyada surakshit chunav hai.

### Aam galtiyan

- Restore bhoolna, ya restore se pehle jaldi lautna.
- `while fast and fast.next` se doosra middle chunna.
- `q` ki jagah `p` par loop karna.
- Reverse loop me `nxt[cur]` ko bachane se pehle overwrite karna, jo chain kaat deta hai.
- Coach `h` ki jagah coach 1 se shuru karna.
- Codes ki jagah coach numbers compare karna. (Yahan, junction problem ke ulat, hume **values** chahiye.)
- Doosri line train ki **padhi hui** haalat se print karna, **abhi** ki haalat se nahi. Isse chhoota restore dikhne ki jagah chhup jaata hai.

### Haath se jaldi jaanch

Kisi bhi chhoti train ke liye codes train ke kram me likho aur ulte padho; paribhasha se wahi jawab hai. Phir train ko dobara waise likho jaisi tumhare function ke baad dikhni chahiye: wo wahi line honi chahiye. Agar tumhari doosri print line `n` codes se chhoti hai, to tumhara restore step gayab hai ya galat coach par chalta hai; agar lambai sahi hai par kram alag, to tumhara restore ulte aadhe ko galat coach ke baad jodta hai.

### Kaunsa middle, kab?

Middle loop kai problems me aata hai, aur sahi middle kaam par nirbhar hai:

```text
job                                        loop condition                   slow stops on
end of the first half (this problem)       fast.next and fast.next.next     first middle
"return the middle node" (second middle)   fast and fast.next               second middle
split into halves, first half not shorter  fast.next and fast.next.next     first middle
```

Odd lambai par dono conditions ek hi coach deti hain. Sirf even lambai unhe alag karti hai, isiliye har middle-node problem ke test plan me even lambai ki lists honi chahiye.

### Ek input me kai trains

10,000 tak trains ho sakti hain. Hamara tareeka trains ke beech koi state nahi rakhta: har call kuch nahi banati, aur ek train ke arrays naye padhe jaate hain. Bas output par dhyan do: use ek string me (ya Java me `StringBuilder` me) banao aur ek baar print karo, kyunki 10,000 jodi lines ek-ek call se print karna kuch languages me dheema ho sakta hai.

### Apna version kaise test karo

Ek checker likho jo codes ki list se random train banaye, tumhara function chalaye, phir train par chal kar use original list se milaye. Pehle lambai 1, 2, 3 aur 4 haath se test karo: ye "koi doosra aadha nahi", "ek jodi", "bina jodidaar ka beech" aur "do beech" cover karte hain. Phir `1..2` jaisi chhoti range ke codes try karo, jahan mirrors aam hain aur near-mirrors (ek coach badla hua) bhi aam hain.

### Edge cases jo hamare tests check karte hain

Ek-coach trains; do coaches, barabar aur alag; teen coaches; trains jahan sirf bahar ki jodi alag hai; trains jahan sirf beech ke do coaches alag hain (even lambai); beech ke paas ka ek coach jo alag hai (odd lambai); har code barabar; even aur odd lambai ki lambi mirror trains; seema par codes 1 aur 1000; aur hazaaron chhoti trains, jahan pichhli train ka koi bacha hissa dikh jaata.

### Tests aise kyun dikhte hain

Har test poori train dobara print karta hai, to jo solution restore nahi karta wo lagbhag har test par fail hota hai. "Sirf beech ki jodi alag" wali trains doosre-middle bug ke liye hain, jo baaki har jodi sahi compare karta hai. Har group me mirror trains hain, kyunki "`p` par loop" wala bug un sabko `NO` kehta hai. Aur lambi mirror trains engine-se-chalne wale idea se ek arab se zyada moves karwati hain, kyunki mirror train comparison ko kabhi jaldi nahi rokti.

### Interview follow-ups

- "Kya list badle bina kar sakte ho?" Singly linked list par `O(n)` time aur `O(1)` space me kisi saral tareeke se nahi; `O(n)` copy use karo, ya recursion, jo bhi `O(n)` stack leta hai.
- "Agar list doubly linked ho to?" Tab do pointers se dono kinaron se chalo, reversal ki zaroorat nahi.
- "Middle dhoondho aur list ko hamesha ke liye do aadhon me baanto." Wahi step 1, phir `nxt[slow] = 0` set karo.
- "Train ko pehla, aakhri, doosra, second-last, … ke kram me lagao." Wahi pehle do steps (middle, doosra aadha ulta), aur phir compare karne ki jagah dono aadhon ko gooth do.
- "Do lists kahan milti hain?" Pointers ki ek alag jodi jinhe taal me laana padta hai; dekho `branch-lines-junction`.

**Reflection ek naye idea ko purane se jodta hai: jo slow aur fast pointers `ring-road-loop-entry` me loops pakadte hain aur `parikrama-path-lengths` me unhe naapte hain, yahan bas beech dhoondhte hain, aur ek chhota reverse loop ek-taraf wali list ko dono kinaron se padhne layak bana deta hai, bas baad me use wapas ghumana na bhoolo.**
