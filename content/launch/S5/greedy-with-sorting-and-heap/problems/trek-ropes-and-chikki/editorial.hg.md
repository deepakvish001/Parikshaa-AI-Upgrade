## Samasya

**Camp `i` unchai `h[i]` par hai. `d` metre ki har chadhai ko ek rope (`k` hain) ya `d` units energy (`E` hain) chahiye. Neeche jaana muft hai. Us sabse door camp ka index print karo jahan tak Kabir camp 0 se pahunch sakta hai.**

```text
Input              Output
1                  4
7 1 5
4 2 7 6 9 14 12
```

Raaste ki chadhaiyan 5 metre (camp 1 se 2), 3 metre (camp 3 se 4) aur 5 metre (camp 4 se 5) hain. Camp 4 tak pahunchne ke liye Kabir rope ek 5 metre wali chadhai par lagata hai aur 3 units energy deta hai. Camp 5 tak use doosri 5 metre wali chadhai bhi chahiye: ek rope 5 cover karti hai, aur `3 + 5 = 8` dena uske 5 units se zyada hai. To wo camp 4 par ruk jaata hai.

## Samasya samjho

Turant code par mat koodo. Is samasya ki mushkil ye hai ki Kabir ko har chadhai ka bhugtaan **jab wo milti hai** tab karna hai, par bhugtaan ka sahi tareeka un chadhaiyon par nirbhar hai jo usne **abhi dekhi nahi**. Aaj chhoti chadhai par lagi rope kal bahut yaad aa sakti hai. Agar ye samajh lo ki isse kaise bacha jaaye, to code kuch lines ka hai.

> **Note:** Interview me jab do tarah ka resource ("free pass" aur "paisa") ek sequence par kharch karna ho, to poochho: "sequence ke ek **fixed** hisse ke liye kharch ka sabse accha tareeka kya hai?" Aksar us sawaal ka jawab aasaan hota hai, aur asli kaam hissa badhne ke saath us jawab ko taaza rakhna hai.

Chalo statement ko uske **key hisson** me todte hain:

- Camps **kram se**, 0 se, visit hote hain. Na chhodna, na wapas jaana.
- Sirf **chadhai** ki keemat hai; neeche ya barabar ka step muft hai.
- Chadhai ka bhugtaan **ek rope** se (chadhai kitni bhi ho) ya **uski unchai jitni energy** se hota hai.
- Kul `k` ropes aur `E` units energy hai.
- Hum pahunche gaye sabse door camp ka **index** print karte hain, 0 se `n - 1` tak.
- `E` `10^14` tak ho sakta hai: **64-bit**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def farthest_camp(h, ropes, energy):
    # h[i]: the height of camp i
    # ropes: k, the number of ropes; energy: E
    # return: the largest index j such that camps 0..j can all be reached
    ...
```

Body abhi nahi pata. Par ye pata hai ki ye ek trek leta hai aur ek index lautata hai.

### Input ke baare me sawaal

- Kya `k` 0 ho sakta hai? **Haan.** Tab har chadhai energy se chukti hai.
- Kya `E` 0 ho sakta hai? **Haan.** Tab sirf ropes chuka sakti hain.
- Kya `k` chadhaiyon ki ginti se bada ho sakta hai? **Haan.** Tab Kabir aakhir tak pahunchta hai.
- Kya do camps ki unchai same ho sakti hai? **Haan.** Wo step muft hai.
- Unchaiyan kitni badi hain? **0 se `10^6`.** Ek chadhai zyada se zyada `10^6` hai, par chadhaiyan milkar `2^31` se bahut zyada ho jaati hain.

### Jawab ke baare me sawaal

- Agar pehla step hi aisi chadhai hai jo chuk nahi sakti, to kya print hoga? **0**: Kabir camp 0 par rehta hai.
- Agar `n = 1`? **0**: wo pehle se akele camp par hai.
- Kya farak padta hai ki ropes kin chadhaiyon par lagin? **Nahi.** Sirf index.

### Chadhaiyon ke baare me sawaal

- Agar Kabir rope chune, to kya 1 metre ki chadhai ko bhi poori rope chahiye? **Haan.** Rope kisi bhi size ki ek chadhai cover karti hai, to chhoti chadhai par use lagana barbaadi hai.
- Kya chadhai aadhi energy aur aadhi rope se chuk sakti hai? **Nahi.** Ek ya doosra.
- Kya Kabir ko chadhai ke neeche hi tay karna hai? Kahani me haan. Par kyunki hum sirf ropes aur energy gin rahe hain, hum **computation me baad me apna mann badal** sakte hain, jab tak aakhri plan aisa ho jise wo follow kar sakta tha. Yahi aazaadi tez hal ki chaabi hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
heights 0 3 4 5, k = 1, E = 3       climbs: 3, 1, 1     ->  3
```

**Kyun ye example?** Ye "jab tak ho sake energy se chukao" ko todta hai. Wo niyam 3 metre wali chadhai poore 3 units se chukata hai, agli 1 metre wali par rope lagata hai, aur aakhri se pehle atak jaata hai: camp 2. Sahi plan rope 3 metre wali par lagata hai aur `1 + 1 = 2` chukata hai: camp 3.

```text
heights 0 1 8 8, k = 1, E = 5       climbs: 1, 7        ->  3
```

**Kyun ye example?** Ye ulta niyam todta hai, "pehle ropes use karo". Wo niyam rope 1 metre wali chadhai par kharch karta hai, aur phir 5 units se 7 nahi chuka paata: camp 1. Sahi plan 1 energy se chukata hai aur 7 par rope lagata hai: camp 3.

```text
heights 9 5 1, k = 0, E = 0                              ->  2
```

**Kyun ye example?** Koi chadhai hi nahi. Na rope na energy, phir bhi Kabir aakhir tak pahunchta hai, kyunki neeche jaana muft hai.

Haath se chalane ke liye hum pehla sample lenge: isme teen chadhaiyan, ek rope, aur ek pal hai jab energy khatam hoti hai.

Kuch observations:

- Agar Kabir camp `j` tak pahunch sakta hai, to usse pehle ke har camp tak bhi. To jawab ek pahunchne laayak prefix ka **aakhri** camp hai, aur hum fail hone tak aage chal sakte hain.
- Ek **fixed** target camp `j` ke liye raaste ki chadhaiyan pata hain. Tab sabse accha plan aasaan hai: `k` ropes `k` **sabse badi** chadhaiyon par lagao aur baaki energy se chukao.
- To camp `j` tak tabhi pahunch sakte hain jab (`j` tak chadhaiyon ka jod) minus (unme se `k` sabse badi ka jod) zyada se zyada `E` ho.

Sabse badi hi kyun? Ek fixed hisse ke liye koi bhi plan lo jahan rope chadhai `a` cover karti hai aur energy chadhai `b` chukati hai, `b > a`. Dono badal do: rope `b` cover kare aur energy `a` chukaye. Kharch hui energy `b - a` kam hoti hai, aur use hui ropes wahi rehti hain. Ye tab tak dohraao jab tak ropes sabse badi chadhaiyon par na baith jaayein. Yahi is samasya ka **exchange argument** hai.

### Brute force

Sabse seedha tareeka har prefix ke liye rope wali chadhaiyan chunne ka har tareeka try karta hai:

```python
for j in range(1, n):
    climbs = [h[i + 1] - h[i] for i in range(j) if h[i + 1] > h[i]]
    # try every set of at most k climbs as the roped ones
    # camp j is reachable if some choice leaves paid <= energy
```

Ye sahi hai aur hamara `brute.py` yahi use karta hai, par sets ki ginti `2^n` jaisi badhti hai. Ek samajhdaar slow tareeka upar ka observation use karta hai: har camp ke liye ab tak ki chadhaiyan sort karo, `k` sabse badi hatao, baaki jodo aur `E` se compare karo. Ye bhi sahi hai, par `n` camps me se har ek ke liye `n` tak numbers sort karta hai: lagbhag `n^2 log n` steps. `10^5` camps ke saath ye karib `10^11` steps hain, bahut slow.

Pehle sample par wo slow tareeka ye raha, taaki tum uske nikaale numbers dekh sako:

```text
camp j   climbs so far   k largest   rest   paid   paid <= 5 ?
2        5               5           -      0      yes
4        5 3             5           3      3      yes
5        5 3 5           5           3 5    8      no  -> answer 4
```

Har row shuru se shuru karti hai: wo ab tak ki saari chadhaiyan sort karti hai, jabki sirf ek nayi chadhai aayi. Heap wala tareeka pehle ki rows ka kaam rakhta hai aur sirf wo theek karta hai jo nayi chadhai badalti hai.

Ek sahi "better" tareeka bhi hai: jawab `j` par **binary search**, aur har andaaze ko `j` tak ki chadhaiyan sort karke jaancho. Pahunchna prefix ka gun hai, to binary search chalta hai, aur keemat `O(n log^2 n)` hai. Yahan ye kaafi tez hai. Par ek aur bhi simple tareeka hai jise sirf ek pass chahiye.

```python
lo, hi = 0, n - 1
while lo < hi:
    mid = (lo + hi + 1) // 2
    climbs = sorted(d for d in steps[:mid] if d > 0)
    if sum(climbs[:max(0, len(climbs) - k)]) <= energy:
        lo = mid
    else:
        hi = mid - 1
```

Har andaaze ki keemat `n` tak chadhaiyon ka ek sort hai, aur lagbhag `log n` andaaze hain. Ise jaanna faayde ka hai, kyunki "jawab ek prefix hai, to uske ant par binary search" ek pattern hai jo tum aksar use karoge. Par ye wahi chadhaiyan baar-baar sort karta hai, aur ek pass wala heap isse bachata hai.

### Optimal

Chalo camp-dar-camp chalte hain aur ab tak chale prefix ka sabse accha plan rakhte hain. Sabse accha plan hai "ab tak ki `k` sabse badi chadhaiyon par ropes, baaki ke liye energy". To hume **ab tak dekhi `k` sabse badi chadhaiyan** aur baakiyon ka jod rakhna hai.

Badhti list ki `k` sabse badi values rakhna **`k` size ke min-heap** ka purana kaam hai:

- Har nayi chadhai `d` heap me jaati hai. Abhi ke liye use rope milti hai.
- Agar heap me ab `k + 1` chadhaiyan hain, to ek ko apni rope lautani padegi. Lautane ke liye sabse acchi **sabse chhoti** hai, kyunki use energy se chukana sabse sasta hai. Use pop karo aur energy se ghatao.
- Agar energy 0 se neeche chali jaaye, to abhi wali chadhai nahi ho sakti: Kabir camp `i` par rukta hai.

```python
for i in range(len(h) - 1):
    d = h[i + 1] - h[i]
    if d <= 0:
        continue
    heapq.heappush(roped, d)
    if len(roped) > ropes:
        small = heapq.heappop(roped)
        energy -= small
        if energy < 0:
            return i
return len(h) - 1
```

Ye ek **regret greedy** hai. Kabir chadhai ke neeche tay nahi karta ki use rope milegi ya nahi. Wo use **abhi ke liye** rope deta hai, aur jab ropes khatam hoti hain to ab tak ki sabse chhoti chadhai se ek wapas leta hai, us chadhai ka bhugtaan baad me karke. Kyunki energy aur ropes sirf gine jaate hain, kisi fixed kram me use nahi hote, purani chadhai ka "der se" bhugtaan us samay bhugtaan karne jaisa hi hai.

Chalo us aakhri vaakya ko pakka karte hain, kyunki ye har regret greedy ka dil hai. Aakhir me heap ek plan batata hai: in chadhaiyon par ropes lagin, baaki sab par energy. Kya Kabir asli zindagi me, har chadhai ke neeche tay karte hue, wo plan follow kar sakta tha? Haan: use plan pehle se pata hai (kahani me ise trail map ke saath pichhli raat bana plan samjho). Wo zyada se zyada `k` ropes use karta hai, kyunki aakhir me heap me `k` se zyada chadhaiyan nahi hoti, aur wo theek chukaya gaya jod kharch karta hai, jo zyada se zyada `E` hai, kyunki hum `E` paar hote hi ruk gaye. Computation ne plan kis kram me dhoondha, ye maayne nahi rakhta; sirf plan rakhta hai.

Heap hamesha sahi kyun hai? Har chadhai ke baad heap me theek `min(k, climbs so far)` sabse badi chadhaiyan hain, aur `energy` hai `E` minus baaki sab chadhaiyon ka jod. Jab nayi chadhai aati hai, to nayi list ki `k` sabse badi hain purani list ki `k` sabse badi plus nayi chadhai, minus un `k + 1` me sabse chhoti. Push aur pop theek yahi karte hain. To `energy` hamesha `E` minus prefix ka sabse sasta bill hai, aur `energy < 0` ka matlab hai ki koi bhi plan wo prefix nahi kar sakta.

Ek chhota example invariant ko kaam karte dikhata hai. Maan lo `k = 2` aur chadhaiyan 4, 9, 2, 7 kram me aati hain.

```text
climb  heap after push   pop   heap after   paid so far
4      4                 -     4            0
9      4 9               -     4 9          0
2      2 4 9             2     4 9          2
7      4 7 9             4     7 9          6
```

Har row ke baad heap me ab tak ki do sabse badi chadhaiyan hain, aur "paid so far" baakiyon ka jod hai: 4, 9, 2, 7 ke baad do sabse badi 9 aur 7 hain, aur `4 + 2 = 6` chukaya gaya. Dekho ki 4 metre wali chadhai ne do rows tak rope rakhi aur phir 7 aane par chhod di. Yahi undo hai.

Chalo pehle sample par haath se chalate hain, unchaiyan `4 2 7 6 9 14 12`, `k = 1`, `E = 5`.

```text
step       climb  heap (roped)  pops  energy  note
0 -> 1     -      -             -     5       going down: free
1 -> 2     5      5             -     5       the rope goes on 5
2 -> 3     -      5             -     5       going down: free
3 -> 4     3      3 5           3     2       2 climbs, 1 rope: pay the smaller, 3
4 -> 5     5      5 5           5     -3      pay 5: energy below 0, stop
```

Kabir camp 4 se camp 5 ki chadhai se pehle rukta hai, to jawab camp 4 hai. Step `3 -> 4` dekho: rope nahi hili. Wo 5 par rahi, aur nayi 3 metre wali chadhai chukai gayi. Heap ne ye faisla khud kiya, kyunki nayi chadhai dono me chhoti thi.

Ab doosra sample, chaaron treks.

```text
trek 1: heights 1 2 3 4 5, k = 0, E = 10
        climbs 1, 1, 1, 1: each is pushed and popped at once (no ropes)
        energy 9, 8, 7, 6: never below 0      ->  camp 4

trek 2: heights 0 3 4 5, k = 1, E = 3
        climb 3: heap 3
        climb 1: heap 1 3, pop 1, energy 2
        climb 1: heap 1 3, pop 1, energy 1    ->  camp 3

trek 3: heights 0 1 8 8, k = 1, E = 5
        climb 1: heap 1
        climb 7: heap 1 7, pop 1, energy 4
        level step: free                      ->  camp 3

trek 4: heights 9 5 1, k = 0, E = 0
        no climbs                             ->  camp 2
```

Trek 3 me rope pehle 1 metre wali chadhai par gayi, aur 7 metre wali aane par us par chali gayi. Yahi "regret" hai: pehle ka faisla bina keemat wapas liya gaya.

Ek **galat mod** dekhne laayak hai: "jab tak kaafi ho energy se chukao, aur rope tabhi lagao jab energy na chuka sake". Ye kanjoos aur samajhdaar lagta hai: ropes kam hain, bachao. `0 3 4 5` par `k = 1`, `E = 3` ke saath ye 3 metre wali chadhai chukata hai aur energy khatam, pehli 1 metre wali par rope lagata hai, aur doosri se pehle atak jaata hai: 3 ki jagah camp 2. **Seekh: jo resource koi bhi rakam chuka sakta hai (rope) wo sabse bade billon par jaana chahiye, aur pehla bill milne ke din tum sabse bade bill nahi jaan sakte.**

Ulta galat mod, "pehle ropes, phir energy", `0 1 8 8` par `k = 1`, `E = 5` ke saath fail hota hai: rope 1 metre wali chadhai par jaati hai, aur 5 units 7 nahi chuka sakte. 3 ki jagah camp 1. Dono fixed niyam bahut jaldi tay karte hain. Heap der se tay karta hai, undo karke.

Teesri galti types me hai. Kharch hui energy `E = 10^14` khatam hone se bahut pehle `2^31` paar kar sakti hai. Agar kharch hui energy 32-bit `int` me jodo, to wo ghoom kar negative ho jaati hai aur Kabir hamesha chalta lagta hai.

Ek aur lalchane wala idea: "chadhai par rope lagao agar wo ab tak ki average chadhai jitni ya badi ho, warna chukao". Ye chalaak lagta hai, par average aane wali chadhaiyon ke baare me kuch nahi batata. `0 1 8 8` par pehli chadhai, 1, ab tak ki akeli chadhai hai, to wo average ke barabar hai, aur rope us par jaati hai; 7 nayi average 4 se upar hai aur use bhi rope chahiye, par koi nahi bachi, aur 5 units 7 nahi chuka sakte. Jo bhi niyam har chadhai ke neeche, mann badalne ke tareeke ke bina, tay karta hai, use baad me aane wali badi chadhai bevakoof bana sakti hai.

Humne heap wale tareeke ko hazaaron chhote random treks par brute force se jaancha (9 camps tak, unchai 10 tak, 3 ropes tak, energy 15 tak). Har trek par dono milte hain. Upar ka har galat niyam kuch darjan treks me hi alag ho jaata hai, aur waise hi is editorial ke chhote counter-examples mile.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya heap **min-heap** hai, taaki sabse chhoti rope wali chadhai top par ho? Haan.
- Kya hum `d <= 0` wale steps chhodte hain? Haan: wo muft hain aur unhe rope nahi leni chahiye.
- Kya hum sirf tab pop karte hain jab heap me **`k` se zyada** chadhaiyan hon? Haan. `k = 0` ke saath har chadhai turant pop hoti hai.
- Kya hum `i` lautate hain, fail chadhai se **pehle** wala camp? Haan.
- Kya energy 64-bit number hai? Haan, `long long` / `long`.

[[code-tabs]]

C version apna min-heap khud likhta hai, kyunki C me priority queue nahi hai, aur JavaScript version ek chhoti heap class use karta hai. JavaScript me energy `2^53` se neeche rehti hai, to simple `Number` exact hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har chadhai rope wali chadhaiyon ke heap me push hoti hai; jab chadhaiyan ropes se zyada hon, sabse chhoti energy se chukti hai; aur jab energy 0 se neeche jaaye, chalna rukta hai.

[[visual:trek-dry-run]]

Frames me heap wali row dekho. Usme kabhi `k + 1` se zyada chadhaiyan nahi hoti, aur wo bhi sirf ek pal ke liye: push ke turant baad, pop se pehle. Energy sirf pay frame par badalti hai, aur chalna us pehle frame par khatam hota hai jahan wo 0 se neeche ho.

### Time complexity kya hai?

Har chadhai ek baar push aur zyada se zyada ek baar pop hoti hai, har baar `O(log k)`. To Time complexity har trek ke liye `O(n log k)` hai, zyada se zyada `O(n log n)`, aur file par `O(N log N)` jahan `N ≤ 10^5`.

### Space complexity kya hai?

Heap me zyada se zyada `k + 1` chadhaiyan: `O(k)`, zyada se zyada `O(n)`.

### Dilchasp observations

- Har step ke baad heap me `k` se zyada chadhaiyan nahi hoti, to kam ropes ke saath wo chhota rehta hai aur loop lagbhag linear hai.
- Jawab sirf raaste ki chadhaiyon ke **multiset** par nirbhar hai, prefix ke andar unke kram par nahi. Kram sirf isliye maayne rakhta hai kyunki prefix ek-ek chadhai badhta hai.
- Agar `k` chadhaiyon ki ginti jitna ya zyada hai, to kuch pop nahi hota aur Kabir hamesha aakhir tak pahunchta hai, `E = 0` ke saath bhi.
- Yahan regret muft hai kyunki energy aur ropes sirf **counters** hain. Jin samasyaon me der se chukana samay par chukane se mehenga hai, wahan is trick ko zyada dhyan chahiye.
- Wahi heap chalte-chalte ek doosre sawaal ka jawab deta hai: har step ke baad `energy` wo sabse zyada energy hai jo Kabir ke paas us camp par bach sakti thi, saare plans me.
- Ye lesson ki repair shop jaisa hi aakaar hai: har item abhi ke liye lo, aur jab budget toote, to wo item undo karo jise undo karna sabse sasta hai. Wahan budget samay tha aur undo sabse lambi repair hatata tha; yahan budget ropes hain aur undo sabse chhoti rope wali chadhai hatata hai.

### "Sabse chhoti undo karo" kyun, "sabse nayi" kyun nahi

Jab heap bahut bhara ho, to rope **nayi** chadhai se wapas lene ka lalach hota hai, kyunki abhi usi ke baare me tay kar rahe hain. Par nayi chadhai ab tak ki sabse badi ho sakti hai. Pehle sample me step `4 -> 5` par nayi chadhai 5 hai aur heap me pehle se ek 5 hai; koi bhi chukai ja sakti hai, aur farak nahi padta. Par doosre sample ke trek 3 me nayi chadhai 7 hai aur rope wali 1 hai. Naye aane wale se rope lena matlab 5 units se 7 chukana: atak gaye. Sabse chhoti, purani 1 metre wali chadhai se lena sirf 1 ka padta hai. **Undo karne wala item heap ka sabse sasta hai, sabse naya nahi.**

### Haath se ek jaldi ki sanity check

Kisi bhi output par bharosa karne se pehle use prefix ke bill se jaancho: kisi camp tak ki saari chadhaiyon ka jod, minus unme se `k` sabse badi. Camp tak tabhi pahunch sakte hain jab uska bill zyada se zyada `E` ho, aur camps aage badhne par bill kabhi kam nahi hota, to jawab wo aakhri camp hai jiska bill fit hota hai. Bina kisi rope ke, bill bas chadhaiyon ka jod hai. Pehle sample me camp 5 tak ki chadhaiyan 5, 3 aur 5 hain; sabse badi hatao, bill 8 hai, 5 se zyada, to jawab zyada se zyada 4 hai. Camp 4 ka bill 3 hai, to jawab theek 4 hai. Interview me code se pehle ye do numbers zor se bolna dikhane ka sasta tareeka hai ki tum samasya samajhte ho.

### Do edge cases shabdon me

Jab `k` chadhaiyon ki ginti jitna ya zyada ho, heap kabhi `k` se aage nahi badhta, kuch pop nahi hota, aur energy chhui nahi jaati. Loop aakhir tak chalta hai aur `n - 1` lautata hai, `E = 0` ke saath bhi. Jab `k = 0`, heap ek pal ek chadhai rakhta hai aur turant lauta deta hai: loop bas har chadhai energy se ghatata hai, jo bina ropes ke theek sahi hai. Kisi case ko special code nahi chahiye, aur ye accha sanket hai ki invariant sahi hai.

### Aam galtiyan

- Pehle energy se chukana aur ropes sirf aakhri raaste ke roop me: `0 3 4 5`, `k = 1`, `E = 3` 3 ki jagah 2 deta hai.
- Pehli chadhaiyon par ropes lagana: `0 1 8 8`, `k = 1`, `E = 5` 3 ki jagah 1 deta hai.
- Min-heap ki jagah max-heap: wo **sabse badi** rope wali chadhai energy se chukayega.
- Neeche ke step ko chadhai ginna (negative `d` heap me push karna).
- Atakne par `i` ki jagah `i + 1` lautana: Kabir ne wo chadhai nahi ki.
- Energy, ya kharch hui energy, 32-bit `int` me rakhna.
- Har camp par saari chadhaiyan dobara sort karna: sahi, par bade tests par lagbhag `10^11` steps.

### Tests har galti ko kaise pakadte hain

Ek badi chadhai ke baad bahut saari chhoti chadhaiyon wale treks "pehle energy" niyam ko saza dete hain. Bahut saari chhoti chadhaiyon ke baad badi wale treks "pehle ropes" ko saza dete hain. Aari jaisa trek (unchaiyan 0, `10^6`, 0, `10^6`, ...) `E = 3·10^9` ke saath kharch hui energy ko `2^31` paar karata hai, jo 32-bit counter pakadta hai. Aur `10^5` camps aur bahut bade `E` wale aari jaise treks kabhi jaldi nahi rukte, to har camp par dobara sort karne wala hal samay se bahar ho jaata hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1`; koi chadhai hi nahi; `k = 0`; `E = 0`; `k` chadhaiyon ki ginti se bada; pehli chadhai jo chuk nahi sakti (jawab 0); barabar unchaiyan; `10^6` metre ki chadhaiyan; aur `10^5` camps wale sabse bade treks.

### Interview follow-ups

- "Energy `E` ke saath aakhri camp tak pahunchne ke liye sabse kam ropes dhoondho." Upar wale check ke saath `k` par binary search, ya ek pass: saari chadhaiyan max-heap me rakho aur sabse badi ko ropes do jab tak baaki `E` me fit na ho jaayein.
- "Ropes ki lambai hai: rope `r` zyada se zyada `L[r]` metre ki chadhai cover karti hai." Ab ropes ek jaisi nahi, aur simple heap kaafi nahi; ye ropes aur chadhaiyon ke beech matching ki samasya ban jaati hai.
- "Kabir kuch camps par extra chikki bars bhi khareed sakta hai." Dhyan do: ab der se chukana muft nahi. Camp 7 par khareedi energy camp 3 ki chadhai nahi chuka sakti, par undo theek yahi karega. Interview me kaho ki undo ne maana tha ki resources simple counters hain, aur ye follow-up us maanyata ko todta hai.
- "Batao kin chadhaiyon par ropes lagin." Aakhir me heap me pahunche prefix ke sabse acche plan ki theek rope wali chadhaiyan hain.
- "Kai sawaalon ka jawab do: `q` energy values me se har ek ke liye Kabir kitna door ja sakta hai?" Heap pass ek baar bina seema ki energy ke chalao aur har camp ke liye wahan pahunchne ka sabse sasta bill note karo. Raaste me bill kabhi kam nahi hote, to har sawaal us list par ek binary search hai: `O(n log n + q log n)`.

**Reflection: jab bhavishya dekhne se pehle chunaav karna pade, to abhi ke liye chuno aur chunaav heap me rakho; jab budget khatam ho, sabse sasta undo karo, aur heap guarantee deta hai ki jo bacha hai wo ab tak dekhi har cheez ka sabse accha plan hai.**
