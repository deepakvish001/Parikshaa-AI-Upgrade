## Samasya

**Banner letter cards ki ek chain hai: `h` sabse pehle latakta hai aur `next[i]` card `i` ke baad latakta hai (`0` = koi nahi). Kya zyada se zyada ek card utaarne ke baad banner dono taraf se ek jaisa padha ja sakta hai? `O(1)` extra memory ke saath jawab do aur links waise hi chhodo jaise mile the.**

```text
Input                 Output
3                     YES
5 4                   YES
aanny                 NO
3 5 0 2 1
6 6
aamdam
4 5 0 2 3 1
6 2
hmtiai
5 6 1 0 4 3
```

Letters wali line card `1`, card `2`, aur aage ka letter batati hai, banner ka kram nahi. Chains follow karne par teeno banners `nayan`, `madaam` aur `mithai` padhe jaate hain. Pehla pehle se dono taraf ek jaisa padha jaata hai. Doosra `madam` ban jaata hai jab beech ka ek `a` utarta hai. Teesra theek nahi ho sakta: iske sire `m` aur `i` alag hain, aur na `ithai` na `mitha` dono taraf ek jaisa padha jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Is samasya ke do hisse hain jo alag-alag aasan hain aur saath me nahi. "Kya linked list `O(1)` memory me palindrome hai?" tum fast-and-slow chapter me mil chuke ho. "Kya ek character hata kar string palindrome ban sakti hai?" arrays par ek classic two-pointer sawaal hai. Yahan dono ek saath milte hain, chain par, aur chain ko bina badle chhodna hai.

Chalo statement ko uske **key hisson** me todte hain:

- Banner `h` se **links ki ek chain** hai. Letters wali line card number se indexed hai, position se nahi.
- "Dono taraf ek jaisa padha jaata hai" matlab: baayein se position `p` wale card ka letter daayein se position `p` wale card jaisa hai, har `p` ke liye.
- Hum **zyada se zyada ek** card utaar sakte hain. Zero bhi allowed hai.
- Jawab sirf `YES` ya `NO` hai. Card ka naam batana zaroori nahi.
- **`O(1)` extra memory**: letters ki koi copy nahi. Jaanchte hue hum chain ke hisse ulte kar sakte hain, par lautate samay har link apni jagah wapas hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool canFixWithOne(vector<int>& nxt, const string& ch, int n, int head) {
    // find the first pair, from the outside in, whose letters differ
    // if there is none: true
    // otherwise try leaving out the left card of that pair, then the right card
    // every check reverses half of a window, compares, and reverses it back
}
```

Andar kya jaata hai: links, letters, size aur pehla card. Bahar kya aata hai: `true` ya `false`. Call ke dauraan links badal sakte hain par aakhir me bilkul waise hi hone chahiye jaise shuru me the.

### Input ke baare me sawaal

- Kya banner me ek card ho sakta hai? **Haan.** Wo hamesha dono taraf ek jaisa padha jaata hai.
- Do cards? **Haan.** Hamesha `YES`: ek utaaro aur ek card bachta hai.
- Kya banner pehle se dono taraf ek jaisa padha ja sakta hai? **Haan.** Tab bina kuch utaare `YES`.
- Kaunse letters? **Lowercase `a` se `z`.**
- Kitna bada? **Kul `10^5` cards tak, `10^4` banners tak me.**

### Output ke baare me sawaal

- Kya print karna hai? **`YES` ya `NO`**, har banner ki ek line.
- Kya card ka naam batana hai? **Nahi.**
- Kya do outputs sahi ho sakte hain? **Nahi.**

> **Note:** "Links waise hi chhodo jaise mile the" yahan output se jaancha nahi jaata, par ye kaam ka hissa hai, aur interviewer yahi sunta hai. Jo check apni hi jaanchi list tod de wo kisi bhi asli program me bug hai, kyunki caller abhi bhi wo list use karta hai.

### Kya store karein

Input ek **array pool** hai: card `i` node `i` hai, `nxt[i]` uska arrow hai, `ch[i]` uska letter hai, aur `0` `null` hai. Hum teen chhote functions likhenge:

- `reverseRun(start, k)`: `start` se shuru hone wale `k` cards ulte karo, purane `start` ko unke baad wale card se jodo, aur naya pehla card lautao. Ye pichle chapters ka "pehle `k` ulte karo" loop hai.
- `firstMismatch(start, length)`: `start` se `length` cards ki window dekho, aur pehla offset `t` lautao jiska letter offset `length − 1 − t` ke letter se alag hai, ya `−1` agar window dono taraf ek jaisi padhi jaati hai. Ye peeche wala aadha ulta karta hai, compare karta hai, aur wapas karta hai.
- `canFixWithOne`: ek poora check, phir zyada se zyada do window checks.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
cbbcc   ->  YES   (take off the last c: cbbc)
```

**Kyun ye example?** Bahar se andar compare karo: `c` ke saath `c` theek hai, phir `b` ke saath `c` alag hai. Do sandigdh hain wo `b` (baayaan) aur wo `c` (daayaan). `b` utaarne par `cbcc` bachta hai, jo fail hota hai. `c` utaarne par `cbbc` bachta hai, jo chalta hai. To hume **dono** taraf try karni hain. Jo greedy niyam hamesha baayaan card girata hai wo yahan `NO` kehta hai.

```text
tabbit  ->  NO
```

**Kyun ye example?** Sirf ek jodi alag hai, `a` ke saath `i`, aur jodi `b` ke saath `b` mel khaati hai. Ye "ek buri jodi, ek card utaaro" jaisa dikhta hai. Par card utaarna uske baad ke saare cards khiska deta hai, to jodiyan badal jaati hain: `tbbit` aur `tabbt` dono fail hote hain. Buri jodiyan ginna unhe theek karne jaisa nahi hai.

```text
madaam  ->  YES   (take off one middle a: madam)
```

**Kyun ye example?** Pehla bemel andar gehre me hai, offset 2 par (`d` ke saamne `a`). Bahar ki jodiyan pehle se mel khaati hain, aur unke beech kuch bhi utaaro, wo mel khaati rehti hain. Haath se chalane ke liye hum pehla sample lenge.

Kuch observations:

- Pehle bemel se **pehle** ki jodiyan pehle se mel khaati hain. Sawaal sirf pehli bemel jodi se andar ki taraf ka hai.
- Pehli bemel jodi `(t, n − 1 − t)` par in do cards me se ek utarna hi chahiye. Agar hum inke theek beech ka koi card utaarte, to jodi wahi rehti, abhi bhi alag.
- Inke **bahar** ka card utaarna (mel khaate bahari hisse me) chal sakta hai, par sirf aise case me jahan wo card `t` ya card `n − 1 − t` utaarne jaisa hi banner deta hai. Ise hum neeche saabit karte hain. To do checks kaafi hain.

### Brute force

**Idea 1: har card try karo.** Banner ke kram me letters ko string `s` me padho. Jaancho ki `s` dono taraf ek jaisi padhi jaati hai. Agar nahi, to har position `k` ke liye jaancho ki position `k` ke bina `s` dono taraf ek jaisi padhi jaati hai.

```python
ok = s == s[::-1] or any((s[:k] + s[k + 1:]) == (s[:k] + s[k + 1:])[::-1] for k in range(n))
```

Ye sahi hai, aur hamara **checker** hai. Par `k` ke `n` vikalp hain, aur har check `n` letters chal sakta hai: `O(n^2)`. `10^5` cards wale `a…a b c d a…a` jaise banner par har check fail hone se pehle beech tak chalta hai, aur jawab `NO` hai, to saare `10^5` checks chalte hain: lagbhag `5 · 10^9` steps. C++ me bhi ye kai second hain. Ye letters copy bhi karta hai, jo statement mana karta hai.

**Idea 2: copy, phir two pointers.** Letters ko string `s` me copy karo, aur `i` ko baayein se aur `j` ko daayein se tab tak chalao jab tak `s[i] = s[j]`. Pehle bemel par `s[i + 1 … j]` aur `s[i … j − 1]` jaancho. Ye `O(n)` time hai, aur ye sahi idea hai. Par ye copy ke liye `O(n)` extra memory leta hai. Chain par hum `j` ko peeche nahi chala sakte, to copy hi wo tareeka hai jisse arrays cheat karte hain. Hume copy ke bina wahi idea chahiye.

**Idea 3: copy ki jagah recursion.** Chain par peeche chalne ki ek mashhoor trick hai: aakhri card tak recurse karo, aur calls se wapas nikalte hue har card ko ek "front" pointer se compare karo jo har return par ek step aage badhta hai. Isme letters ki copy nahi chahiye, to ye `O(1)` memory jaisa dikhta hai. Hai nahi. Har card ek stack frame hai, to call stack `n` frames rakhta hai: `O(n)` memory, chhupi hui. `10^5` cards ke saath ye kai judges par C++ ki ijaazat se gehra hai aur Java ke default se bahut gehra. Statement ka `O(1)` niyam ise rokta hai, aur stack ki seema waise bhi rok deti.

Ab complexity ki jaanch. Kya hum behtar kar sakte hain?

- Har letter maayne rakh sakta hai, to har card kam se kam ek baar padhna padega: `O(n)` time sabse kam hai.
- Singly linked chain par peeche chalna namumkin hai, par pichle chapter se hum ek hal jaante hain: **peeche wala aadha ulta karo**, phir dono aadhon par saath aage chalo. Iski keemat `O(n)` time aur `O(1)` memory hai. Dobara ulta karne se chain wapas theek ho jaati hai.

To plan hai Idea 2 ka logic, copy ki jagah peeche wale aadhe ke reversal ke saath.

### Optimal

**Step 1: window ko khud se ulta compare karo.** `start` se shuru hone wali `length` cards ki window lo. Maano `half = length / 2` (neeche round kiya). Peeche wala aadha window ke aakhri `half` cards hain; aage wala hissa baaki hai (jab `length` odd ho to ek card lamba, aur beech wale card ko saathi nahi chahiye).

1. `pre` ko aage wale hisse ke aakhri card tak chalao: `start` se `length − half − 1` steps.
2. `back = reverseRun(nxt[pre], half)`. Ab `back` window ka aakhri card hai, aur usse arrows beech ki taraf chalte hain. Peeche wale aadhe ka purana pehla card window ke baad wale card se jud gaya, to window ke bahar kuch nahi khota. Aur `nxt[pre]` abhi bhi us purane pehle card ki taraf point karta hai, kyunki `reverseRun` ne `pre` ko kabhi nahi chhua.
3. `p` ko `start` se aur `q` ko `back` se saath-saath `half` steps chalao. Pehla step jahan `ch[p] ≠ ch[q]` ho, offset `t` deta hai.
4. `reverseRun(back, half)` peeche wala aadha phir se ulta karta hai. Uska pehla card purana pehla card hai, jiski taraf `nxt[pre]` pehle se point karta hai, aur uska aakhri card window ke baad wale card se juda hai. Window bilkul pehle jaisi hai.

```python
def first_mismatch(nxt, ch, start, length):
    half = length // 2
    if half == 0:
        return -1
    pre = start
    for _ in range(length - half - 1):
        pre = nxt[pre]
    back = reverse_run(nxt, nxt[pre], half)
    res = -1
    p, q = start, back
    for t in range(half):
        if ch[p] != ch[q]:
            res = t
            break
        p = nxt[p]
        q = nxt[q]
    reverse_run(nxt, back, half)
    return res
```

`break` aur phir loop ke **baad** restore dekho. Jo version loop ke andar se return karta wo restore chhod deta. Is function ki sabse zaroori line yahi hai.

**Step 2: poora jawab.**

1. `t = firstMismatch(head, n)`. Agar `t = −1`, to banner pehle se dono taraf ek jaisa padha jaata hai: `YES`.
2. `nodeT` tak chalo, offset `t` wala card. Maano `m = n − 2t − 1`.
3. Baayaan card utra: `nxt[nodeT]` (offset `t + 1`) se `m` cards ki window, offset `n − 1 − t` tak.
4. Daayaan card utra: `nodeT` (offset `t`) se `m` cards ki window, offset `n − 2 − t` tak.
5. `YES` agar kisi bhi window me bemel nahi.

Windows me bahar ke cards kyun nahi? Kyunki bahar ki `t` jodiyan pehle se mel khaati hain, aur dono sandigdhon me se koi bhi utre, wo waise hi jodi me rehti hain. Sirf andar jaanchna hai.

**Do checks kaafi kyun hain.** Maano `t` pehli bemel jodi hai, to har `i < t` ke liye `s[i] = s[n − 1 − i]`, aur `s[t] ≠ s[n − 1 − t]`.

- Agar hum position `k` ka card utaarein jahan `t < k < n − 1 − t`, to positions `t` aur `n − 1 − t` naye banner me abhi bhi aamne-saamne hain, aur abhi bhi alag. To ye kabhi nahi chalta.
- Agar hum position `k < t` ka card utaarein aur nateeja dono taraf ek jaisa padha jaaye, to `k` se `t − 1` tak har `i` ke liye naya banner `s[i + 1]` ko `s[n − 1 − i]` se jodta hai, to `s[i + 1] = s[n − 1 − i]`. Aur `s[i] = s[n − 1 − i]` kyunki wo bahari jodiyan mel khaati thin. To un sab `i` ke liye `s[i] = s[i + 1]`: `k` se `t` tak ke saare cards par ek hi letter hai. Tab card `k` ya card `t` utaarna **wahi** banner chhodta hai. To agar `k` chalta hai, `t` chalta hai.
- Yahi tark, ulta karke, `k > n − 1 − t` ko sambhalta hai.

To agar koi bhi ek card chalta hai, to card `t` ya card `n − 1 − t` chalta hai. Un do windows ko jaanchna poora hai.

Chalo sample 1 haath se chalate hain. Doosra banner `madaam` hai. Iski chain `6 → 1 → 4 → 2 → 5 → 3` hai, letters `m a d a a m` ke saath.

`firstMismatch(6, 6)`: `half = 3`, aur `pre` `6 − 3 − 1 = 2` steps chalta hai: `6 → 1 → 4`. To `pre = 4` (`d`). Peeche wala aadha `nxt[4] = 2` se shuru hota hai aur `2 → 5 → 3` (`a a m`) hai. `reverseRun` ke baad ye `3 → 5 → 2` hai, aur `back = 3`.

```text
step  p (front)  q (back)   letters   same?
0     6          3          m  m      yes
1     1          5          a  a      yes
2     4          2          d  a      no  -> t = 2
```

Phir `reverseRun(3, 3)` peeche wala aadha phir ghumata hai: `2 → 5 → 3`, jahan `3` `0` se juda hai, aur `nxt[4]` abhi bhi `2`. Chain wapas aa gayi.

Ab `t = 2`. `nodeT` 6 se 2 steps door hai: card 4. `m = 6 − 4 − 1 = 1`. Dono windows me ek card hai, aur ek-card window hamesha dono taraf ek jaisi padhi jaati hai, to `okLeft = okRight = true`. `YES`.

Teesra banner `mithai` hai, chain `2 → 6 → 3 → 1 → 5 → 4`. Poora check turant `m` ko `i` ke saamne paata hai: `t = 0`. To `nodeT = 2`, aur `m = 6 − 0 − 1 = 5`.

- Baayaan card utra: card 6 se window `ithai`. `half = 2`; `i` ko `i` se compare (same), `t` ko `a` se (alag). Palindrome nahi.
- Daayaan card utra: card 2 se window `mitha`. `m` ko `a` se compare: turant alag.

Dono fail: `NO`. Pehla banner, `nayan`, poore check me koi bemel nahi rakhta, to ek call ke baad `YES` hai.

Ab sample 2 ka `cbbcc`, wo case jise daayaan taraf chahiye. Poora check `t = 1` deta hai (`b` ke saamne `c`). `m = 5 − 2 − 1 = 2`. Baayaan card utra: window `bc` (offsets 2 aur 3): alag, to nahi. Daayaan card utra: window `bb` (offsets 1 aur 2): same, to haan. `YES`, aur sirf isliye ki humne dono try kiye.

Aur sample 2 ka `tabbit`, wo case jo jodi ginti ko bewakoof banata hai. Poora check `t` ko `t` ke saamne paata hai (same), phir `a` ko `i` ke saamne (alag): `t = 1`, aur `m = 6 − 2 − 1 = 3`. Baayaan card utra: window `bbi`, jahan `b` `i` se milta hai: nahi. Daayaan card utra: window `abb`, jahan `a` `b` se milta hai: nahi. `NO`. Beech ki jodi `b` ke saath `b` poore check me mel khaati thi, par kisi bhi removal ke baad beech ke cards khisak jaate hain, aur wo ab aamne-saamne nahi rehte.

> **Note:** `firstMismatch` ki har call lautane se pehle apni window wapas theek karti hai. Isiliye doosri aur teesri call chain par bharosa kar sakti hain. Agar pehli call peeche wala aadha ulta chhod deti, to doosri call ulte arrows me chal padti aur galat cards compare karti.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: sirf baayaan card girana.** Pehle bemel par ek learner baayaan card chhod kar try karta hai aur wahin ruk jaata hai. Ye `madaam` aur `mithai` pass karta hai. Ye `cbbcc` par fail hota hai, jahan sirf daayaan card chalta hai. **Seekh: bemel jodi ke do sandigdh hote hain. Jab tak tum saabit na kar sako ki ek kaafi hai, dono try karo.**

**Galat mod 2: buri jodiyan ginna.** Ek learner saari jodiyan `(i, n − 1 − i)` compare karta hai aur `YES` kehta hai jab zyada se zyada ek alag ho. `tabbit` par theek ek jodi alag hai, phir bhi koi ek card ise theek nahi karta: `NO`. `axbcba` par do jodiyan alag hain, phir bhi `x` utaarne par `abcba` milta hai: `YES`. Ginti dono taraf fail hoti hai, kyunki card utaarna har baad wale card ko **khiska** deta hai aur andar ki saari jodiyan badal deta hai. **Seekh: jab removal positions khiskaye, to naye kram ke baare me socho, purani jodiyon ke baare me nahi.**

**Galat mod 3: restore bhoolna.** Learner peeche wala aadha ulta karta hai, compare karta hai, aur lautata hai. Pehle check ka jawab sahi hai. Par chain ab beech me tooti hai, aur baad ke window checks ulte links me chal padte hain. `axbcba` par ye `NO` kehta hai. Jab jawab sanyog se sahi ho tab bhi caller ko kharab list wapas milti hai. **Seekh: agar tum koi structure udhaar lo, to use waisa hi wapas do jaisa mila tha, function se bahar ke har raaste par, jaldi wale raaston samet.**

**Galat mod 4: har card try karna.** C++ me Idea 1, letters string me copy karke. Ye sahi hai, par `O(n^2)`. `a…a b c d a…a` aakar ke `10^5` cards wale hamare test par `10^5` me se har check beech tak chalta hai: **TLE**. **Seekh: jab brute force `n` vikalp try kare aur har ek `O(n)` me jaanche, to wajah dhoondho ki sirf kuch vikalp kyun maayne rakhte hain. Yahan pehla bemel theek do chhodta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `reverseRun` apne purane pehle card ko run ke baad wale card se jodta hai? Haan.
- Kya `firstMismatch` `pre` ko theek `length − half − 1` steps chalata hai? Haan.
- Kya ye har raaste par restore karta hai, bemel milne par bhi? Haan: `break`, phir restore, phir return.
- Kya ek card ki window (`half = 0`) turant `−1` lautati hai? Haan.
- Kya `m = n − 2t − 1` hai, aur kya do windows `nxt[nodeT]` aur `nodeT` se shuru hoti hain? Haan.
- Kya hum `YES` kehte hain jab poora check koi bemel nahi paata? Haan.
- Kya letters string card number se indexed hai, index `0` par ek dummy character ke saath? Haan.

[[code-tabs]]

Teeno functions chhote hain. Dhyaan restore aur is saboot me gaya ki do windows kaafi hain.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain. Har banner poora check dikhata hai; bemel wale do banners phir baayein wali window aur daayein wali window dikhate hain.

[[visual:banner-dry-run]]

### Time complexity kya hai?

`k` cards par `reverseRun` `O(k)` hai. `length` cards ki window par ek `firstMismatch` `pre` tak lagbhag `length / 2` cards chalta hai, `length / 2` cards ulte karta hai, `length / 2` tak jodiyan compare karta hai, aur unhe wapas ulta karta hai: `O(length)`. Hum ise zyada se zyada teen baar bulate hain, zyada se zyada `n` cards ki windows par, aur `nodeT` tak zyada se zyada `t` steps chalte hain. To Time complexity har banner ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `10^5`. Brute force `O(n^2)` tha, ek lambe banner par lagbhag `5 · 10^9`.

### Space complexity kya hai?

Naamon ki ek tay ginti: `O(1)` extra space. Letters ki koi copy nahi, koi stack nahi, koi recursion nahi. Copy-aur-two-pointers wale idea ne copy ke liye `O(n)` liya.

### Dilchasp observations

- Odd window ke beech wale card ko kabhi saathi nahi chahiye. Isiliye aage wala hissa extra card leta hai aur sirf `length / 2` cards ulte hote hain.
- Restore karna wahi function hai jo ulta karna. Reversal khud apna undo hai, aur yahi "ulta karo, use karo, wapas ulta karo" ko surakshit banata hai.
- Saboot me `k` se `t` tak ke saare cards par ek hi letter tha. Theek yahi `madaam` ki sthiti hai: beech ke dono `a` cards `madam` dete hain. Do alag removals, ek nateeja.
- Aage wala aadha nahi, peeche wala aadha kyun ulta karein? Dono chal sakte hain, par aage wala aadha ulta karna window ke pehle card ko thodi der ke liye beech me le jaata, aur window se pehle wale card ko bhi patch karna padta. Peeche wala aadha ulta karna `start` aur `pre` ko tay rakhta hai, to restore ko koi extra stitch nahi chahiye.
- Letters kabhi likhe nahi jaate. Sirf arrows badalte hain, aur sirf ek pal ke liye, to check tab bhi surakshit hai jab doosra code khaas cards ke pointers pakde ho, jab tak wo check ke dauraan chain par na chale.
- Sirf pehla bemel maayne rakhta hai. Uske baad do windows sab tay karti hain, to poora check pehle fark par ruk sakta hai.
- Do windows lagbhag poori tarah overlap karti hain: wo sirf apne pehle aur aakhri card me alag hain. Ek zyada chaalaak check unke beech kaam baant sakta tha, par `O(n)` pehle se sabse accha mumkin hai.
- Agar statement **do** cards utaarne deta, to wahi idea har window ke andar phir shaakha banata, aur windows ki ginti badhti. Zyada se zyada `k` cards utaarne par windows `2^k` ki tarah badhti hain.

### Aam galtiyan

- Pehle bemel par sirf baayaan card, ya sirf daayaan card, try karna.
- Naya banner jaanchne ki jagah bemel jodiyan ginna.
- Compare loop ke andar se lautana aur restore chhod dena.
- `length / 2` cards ulte karna par odd windows par `pre` ko galat steps chalana, jisse beech wala card khud se compare hota hai ya chhoot jaata hai.
- Chain follow karne ki jagah `ch` ko input ke kram me use karna: letters wali line card number se indexed hai.
- Window ek card hat kar shuru karna. Baayein wali window offset `t + 1` se shuru hoti hai, daayein wali offset `t` se, aur dono me `n − 2t − 1` cards hain.

### Brute force ke saath testing

Har-card-try wala brute force stress test ka swabhavik saathi hai. `a` aur `b` jaise chhote alphabets use karo, taaki bemel aur kareeb-palindrome aam hon. Zyaadatar banners ek palindrome se banao jisme random jagahon par ek ya do extra cards daale gaye hon, taaki `YES` aur `NO` dono aksar aayein, aur extra card kabhi pehle bemel ke baayein aur kabhi daayein gire. Ye ek-taraf wala bug pakadta hai. Sirf random banners lagbhag hamesha `NO` hote hain, jo use chhupa deta hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek card, do alag aur do barabar cards, teen cards jo theek nahi ho sakte aur teen jo ho sakte hain, das barabar letters, aisa banner jahan sirf baayaan card chalta hai, aisa jahan do jodiyan alag hain par ek card theek karta hai, pehle se dono taraf ek jaise even aur odd banners, beech ki jodi me bemel, kisi bhi taraf andar gehra extra card, aise banners jinhe do cards utaarne padein, `10^5` cards ka `a…a b c d a…a` banner, `10^4` chhote banners, aur do letters par lambe kareeb-palindromes.

### Interview follow-ups

- "Kaunsa card utarna chahiye?" `t` ya `n − 1 − t` lautao, jiski window chali; agar banner pehle se dono taraf ek jaisa padha jaata hai, to "koi nahi" kaho.
- "Array par karo." Do indices `i`, `j` andar ki taraf chalte hue; pehle bemel par `s[i + 1 … j]` aur `s[i … j − 1]` jaancho. Wahi saboot, koi reversal nahi chahiye.
- "Agar doubly linked list di jaaye to?" Tab tum tail se peeche chal sakte ho, aur reversal ki bilkul zaroorat nahi.

**Reflection: bahar se andar ka bemel theek do sandigdh chhodta hai, to dono windows jaancho, aur singly linked chain par aadha ulta karke, dono aadhon par saath chal kar, aur wapas ulta karke compare karo, taaki list waise hi khatam ho jaise shuru hui thi.**
