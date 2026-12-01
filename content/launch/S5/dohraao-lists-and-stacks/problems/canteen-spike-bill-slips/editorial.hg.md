## Samasya

**Slips spike ke upar lagti hain aur upar se hi nikalti hain. Kisi bhi badlaav ke baad Omkar upar ki `k` slips ka total pooch sakta hai (kam hon to sab ka). Har sawaal ka jawab `O(1)` time me do.**

```text
Input      Output
8          50
+ 50       70
+ 20       35
+ 30
? 2
-
? 5
+ 15
? 2
```

Pehle sawaal ke waqt upar ki do slips 20 aur 30 hain. 30 nikalne ke baad sirf 50 aur 20 bachti hain, to "5 slips" ka matlab dono: 70. Phir 15 lagti hai, aur upar ki do 20 aur 15 hain: 35.

## Samasya samjho

Ye revision problem hai, to code se pehle auzaaron ke naam lete hain. Kahani me do signals hain.

Pehla signal hai **"upar" aur "upar se nikalna"**. Sabse nayi slip sabse pehle jaati hai. Ye last in, first out hai: ek **stack**.

Doosra signal hai **"upar ki `k` slips ka total"**, jo baar-baar poocha jaata hai, aur `k` poore spike jitna bada ho sakta hai. Padosiyon ke ek block ka total, kai baar poocha gaya, **running totals** (prefix sums) ki taraf ishaara karta hai. Twist ye hai ki hamara block hamesha stack ke **upar** hai, aur stack badalta rehta hai. Running totals ko stack ke saath-saath badhna aur ghatna hoga.

> **Note:** Do auzaar, jo har ek ek line me samjhaaye ja sakte hain, saath me mushkil ho sakte hain. Yahan sawaal ye hai: jab ek slip nikalti hai, to running totals ka kya hota hai? Pehle iska jawab do, phir code chhota hai.

Statement ko uske **mukhya hisson** me todte hain:

- Spike ek **stack** hai: `+ x` push karta hai, `-` pop karta hai.
- **Khaali** spike par `-` **kuch nahi** karta. Ye error nahi hai.
- `? k` **upar** ki `k` slips ka jod poochta hai, sabse nayi wali.
- Agar `k` slips ki ginti se **zyada** hai, to jawab **saari** slips ka jod hai. Khaali spike ke liye `0`.
- Har function **`O(1)`** ka hona chahiye.

Kisi logic se pehle, jo bharna hai uska dhaancha likhte hain:

```cpp
void pushSlip(long long x);      // put x on top
void pullSlip();                 // remove the top, if any
long long topTotal(long long k); // sum of the top min(k, size) slips
// main: read q commands, call the right function, print each answer
```

Andar ka code abhi nahi pata. Par itna pata hai ki teeno ek hi state share karte hain: spike par ki slips, aur jo bhi cheez jaldi jawab dene me madad kare.

### Input ke baare me sawaal

- Kya `-` aane par spike khaali ho sakta hai? **Haan.** Tab kuch nahi hota.
- Kya `k` slips ki ginti se bada ho sakta hai? **Haan.** Tab saari slips jodo.
- Kya `k` 0 ho sakta hai? **Nahi.** `k` kam se kam 1 hai.
- Ek slip kitni badi hai? **`10^9` tak** rupaye.
- Kitne commands? **60000 tak.** Kam se kam ek sawaal hai.

### Output ke baare me sawaal

- Kitni lines? **Har `?` ke liye ek**, kram se.
- Ek jawab kitna bada ho sakta hai? `10^9` ki 60000 slips tak: **`6 · 10^13`**. Ye 32-bit `int` me **nahi** aata, isliye 64 bits chahiye.

> **Note:** Ek slip `int` me aa jaati hai. Bahut saari slips ka **jod** nahi aata. Variable ka size hamesha sabse bade total ke hisaab se chuno, sabse bade item ke hisaab se nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
+ 50, + 20, + 30, ? 2, -, ? 5, + 15, ? 2   ->  50, 70, 35
```

**Kyun ye example?** Ye pehla sample hai. Isme teeno commands hain, ek sawaal jo maujood slips se zyada maangta hai (2 slips par `? 5`), aur pull ke baad ek push. Aakhri jawab, 35, tabhi sahi aata hai jab nikli hui 30 hamare rakhe har data se sach me hat chuki ho.

```text
-, ? 3, + 1000000000, + 1000000000, + 1000000000, ? 3   ->  0, 3000000000
```

**Kyun ye example?** Ye doosra sample hai. Khaali spike par pull kuch nahi karta, aur khaali spike par sawaal 0 deta hai. Phir `10^9` ki teen slips 3000000000 banati hain, jo sabse bade `int` 2147483647 se zyada hai.

```text
+ 10, + 20, -, + 5, ? 2, -, ? 2   ->  15, 10
```

**Kyun ye example?** 20 ki slip nikalti hai aur uski jagah 5 ki nayi slip aati hai. Agar hamara helper data abhi bhi 20 ko yaad rakhta hai, to pehla jawab 15 ki jagah 30 ya 35 aata hai. Aur agle pull ke baad sirf 10 bachti hai.

Kuch observations:

- Sawaal hamesha spike ke **upar** ko hi dekhta hai. Neeche ki slips tabhi maayne rakhti hain jab `k` unhe chhoota hai.
- Pull theek **sabse nayi** slip hatata hai. Uske neeche kuch nahi badalta.
- To **neeche ki `i` slips** ke liye jo bhi hum nikaalein, wo tab tak sach rehta hai jab tak wo `i` slips spike par hain. Pull unhe kabhi nahi chhoota.

Wo aakhri observation chaabi hai. Dekhte hain ye kahan le jaata hai.

### Brute force

Seedha idea: slips ko ek list (hamara stack) me rakho, aur har sawaal par upar se neeche chalte hue `k` slips jodo.

```python
total = 0
for i in range(len(slips) - 1, max(-1, len(slips) - 1 - k), -1):
    total += slips[i]
```

Ye sahi hai, aur testing ke liye hamara judge hai. Par ek sawaal `O(n)` le sakta hai, jahan `n` spike ki oonchai hai. 30000 slips aur 30000 sawaal jo har baar sab maangte hain, matlab lagbhag `9 · 10^8` jod. Statement har command ke liye `O(1)` maangta hai, to kuch behtar chahiye.

### Optimal

Slips ke bagal me ek doosra stack rakhte hain: **neeche se running totals**.

- `pre[0] = 0`.
- `pre[i]` = neeche ki `i` slips ka total.

To `pre` me hamesha `slips` se **ek cell zyada** hota hai. Ab upar ki `k` slips dekho. Agar spike par `s` slips hain, to upar ki `k` slips jagah `s − k, …, s − 1` par hain (neeche 0 se ginte hue). Unka total hai sab kuch minus neeche ki `s − k` slips:

`top k = pre[s] − pre[s − k]`

Ye ek subtraction hai: `O(1)`.

Ab spike badalne par `pre` ko sahi kaise rakhein?

- **Push `x`.** Neeche ki `(s + 1)` slips ka naya total purane total plus `x` hai. To `pre[s] + x` ko `pre` par push karo. Ek step.
- **Pull.** Neeche ki `s − 1` slips wahi slips hain jo pehle thi, to `pre[0]` se `pre[s − 1]` tak sab abhi bhi sahi hain. Sirf `pre[s]` ek aisi slip ki baat karta hai jo ja chuki hai. To `pre` ka aakhri cell **pop** karo. Ek step.

Upar wala observation yahi kaam kar raha hai: pull sirf sabse naya total hatata hai, aur har purana total sach rehta hai. Running totals bas ek doosra stack hain jo pehle ke saath kadam milakar chalta hai.

- **Sawaal `k`.** Agar `k > s`, to slips kaafi nahi hain, isliye `take = min(k, s)` lo. Jawab `pre[s] − pre[s − take]` hai. Jab spike khaali hai, `s = 0`, `take = 0`, aur jawab `pre[0] − pre[0] = 0`. Koi special case nahi chahiye.

```python
def push_slip(x):
    slips.append(x)
    pre.append(pre[-1] + x)

def pull_slip():
    if not slips:
        return
    slips.pop()
    pre.pop()

def top_total(k):
    s = len(slips)
    take = min(k, s)
    return pre[s] - pre[s - take]
```

Ab pehla sample haath se chalate hain, khaali spike se shuru karke. Har command ke baad `slips` aur `pre` likhte hain (neeche baayi taraf):

```text
command  slips          pre               answer
+ 50     [50]           [0, 50]
+ 20     [50, 20]       [0, 50, 70]
+ 30     [50, 20, 30]   [0, 50, 70, 100]
? 2                                       s = 3, take = 2: pre[3] - pre[1] = 100 - 50 = 50
-        [50, 20]       [0, 50, 70]
? 5                                       s = 2, take = 2: pre[2] - pre[0] = 70 - 0 = 70
+ 15     [50, 20, 15]   [0, 50, 70, 85]
? 2                                       s = 3, take = 2: pre[3] - pre[1] = 85 - 50 = 35
```

Pull ko dekho: `pre` ne bas apna aakhri cell, 100, kho diya. Cell 70 pehle se tha aur abhi bhi sahi tha. Aur jab 15 lagi, to naya aakhri cell `70 + 15 = 85` hai, sahi base par bana.

Aur doosra sample, jo khaali spike se shuru hota hai:

```text
command          slips                                   pre                                                answer
-                []                                      [0]
? 3                                                                                                         s = 0, take = 0: pre[0] - pre[0] = 0
+ 1000000000     [1000000000]                            [0, 1000000000]
+ 1000000000     [1000000000, 1000000000]                [0, 1000000000, 2000000000]
+ 1000000000     [1000000000, 1000000000, 1000000000]    [0, 1000000000, 2000000000, 3000000000]
? 3                                                                                                         s = 3, take = 3: pre[3] - pre[0] = 3000000000
```

Pehle pull ko kuch nahi milta aur wo kuch nahi badalta. Pehle sawaal me `take = 0` hai, to wo ek cell ko khud se ghatata hai aur bina kisi `if` ke 0 paata hai. `pre` ka aakhri cell 3000000000 hai, jise sirf 64-bit number rakh sakta hai.

Stack kyun, queue kyun nahi? Lesson wala order check karo: pehle kaun jaata hai? **Sabse nayi** slip, kyunki wo keel par sabse upar hai. Queue sabse purani slip nikaalta, pehle sample me 50, aur baad ka har jawab badal jaata. Aur totals **neeche** se kyun, upar se kyun nahi? Upar se total, jaise "upar ki 3 slips", har nayi slip lagne par badalta hai. Neeche se total, "neeche ki 3 slips", tab tak nahi badalta jab tak un 3 me se koi slip na nikle, aur ye tabhi hota hai jab wo upar wali slip ho. To neeche se totals hi wo hain jinhe stack surakshit rakhta hai.

Java aur C me pop karne ki bhi zaroorat nahi. Hum arrays aur ek `size` counter rakhte hain. Pull `size--` karta hai. `size` ke neeche ke cells abhi bhi sahi hain, aur agla push purane cell par bas likh deta hai. Ye wahi stack hai, array me rakha hua.

> **Note:** Do running totals ka **antar** unke beech ke block ka total deta hai. Yahan block hamesha stack ka upar wala hissa hai, isliye hum `pre[s]` se ghatate hain, jo sab kuch ka total hai.

Ab galat mod. Har ek wo galti hai jo learners sach me karte hain.

**Galat mod 1: sab ke liye ek hi running total.** Koi saari slips ka ek variable `sum` rakhta hai. Push jodta hai, pull ghatata hai: theek. Par upar ki `k` slips ke sawaal ko spike ke sirf ek hisse ka jod chahiye, aur ek number wo nahi de sakta. **Seekh: ek total "sab" ka jawab deta hai. "Upar ki `k`" ko har oonchai ke liye ek total chahiye.**

**Galat mod 2: upar ki `k` ki jagah neeche ki `k`.** Koi `pre[k]` jawab deta hai. Ye **sabse purani** `k` slips ka total hai. Pehle sample me ye `? 2` ke liye 50 ki jagah 70 (50 + 20) print karta hai. **Seekh: stack me "upar" array ka aakhri sira hai. Formula likhne se pehle array ke bagal me likh do ki upar kaunsa sira hai.**

**Galat mod 3: `min(k, s)` nahi.** Koi `pre[s] − pre[s − k]` likhta hai aur bhool jaata hai ki `k`, `s` se bada ho sakta hai. C++ aur Java me index negative hota hai: crash ya exception. Python me negative index chupchaap list ke **aakhir** se padhta hai, aur program bina kisi error ke galat number print karta hai. Pehle sample me `s = 2` ke saath `? 5` `pre[-3]` padhta hai, jo kismat se `pre[0] = 0` hai, par bade tests par kismat saath chhod deti hai. **Seekh: statement ka har "agar `k` se kam" code me ek `min` hai.**

**Galat mod 4: subtraction me off by one.** Koi `pre[s] − pre[s − k + 1]` likhta hai. Ye sirf `k − 1` slips jodta hai. Pehle sample ke `? 2` ke liye ye `100 − 70 = 30` deta hai, sirf upar wali slip. **Seekh: `pre[i]` `i` slips ko dhakta hai, to `pre[a] − pre[b]` `a − b` slips ko dhakta hai. Check karo ki `a − b` `take` ke barabar hai.**

**Galat mod 5: totals `int` me.** Java me `int` running totals 2147483647 paar karke ghoom jaate hain. Do ghoome hue totals ka antar tab bhi sahi rehta hai jab **jawab** chhota ho, isliye chhote tests paas ho jaate hain. Par jab jawab khud 2147483647 se zyada ho, jaise doosre sample me, to ye negative number print karta hai. **Seekh: jab `10^9` ki 60000 values tak jodo, to `long` lo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `pre` `[0]` se shuru hota hai, `slips` se ek cell zyada? Haan.
- Kya khaali spike par pull kuch nahi karta? Haan, hum pehle check karte hain.
- Kya pull `pre` ko bhi pop karta hai (ya `size` ghatata hai)? Haan.
- Kya `take = min(k, s)` hai? Haan.
- Kya jawab `pre[s] − pre[s − take]` hai? Haan, `take` slips.
- Kya totals 64-bit hain? Haan: C++ aur C me `long long`, Java me `long`. JavaScript numbers `2^53` se neeche exact hain, aur `6 · 10^13` usse bahut neeche hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Pehle sample par code ko step by step dekhte hain. Dekho kaise `pre` har push ke saath badhta hai, pull ke saath ek cell khota hai, aur har jawab ek subtraction hai.

[[visual:canteen-spike-dry-run]]

### Time complexity kya hai?

Push har stack me ek cell jodta hai. Pull har ek se ek cell hatata hai. Sawaal ek `min` aur ek subtraction karta hai. Har command `O(1)` hai, to saare `q` commands ki Time complexity `O(q)` hai. Brute force worst case me `O(q · n)` hai.

### Space complexity kya hai?

Do stacks, har ek me zyada se zyada `q + 1` cells: `O(q)`. Sach kahein to `slips` ki zaroorat bhi nahi, kyunki slips ek-ek karke kabhi nahi poochi jaatin: akela `pre` kaafi hai. Python reference me `slips` sirf isliye rakha hai taaki dry run follow karna aasaan ho.

### Dilchasp observations

- Running totals **totals ka stack** hain. Pull hamesha sirf sabse naya total hatata hai, isliye purane totals ko kabhi theek nahi karna padta. Isi wajah se yahan prefix sums chalte hain: agar slips beech se nikal saktin, to unke upar ka har total badal jaata.
- Upar ki `k` slips ka jawab sab ka total minus neeche ke hisse ka total hai. Stack par "upar" ke sawaal "neeche" ke totals ban jaate hain, jo kabhi nahi badalte.
- Java me wrap-around wala overflow chaalaak hai. `pre[s]` aur `pre[s − take]` dono ek hi maatra me ghoomte hain, isliye unka antar tab bhi sahi hai jab sahi jawab `int` me aata ho. Sirf bade jawab wale tests ise pakadte hain.
- Yahi trick har us operation ke liye chalti hai jise subtraction se undo kar sako. Maximum ko ghataaya nahi ja sakta, isliye "upar ki `k` slips me sabse badi" ko alag auzaar chahiye, jaise stack par ek sparse table.

### Khud kaise test karein

Brute force ko judge banao aur bahut saare chhote random cases par compare karo: 30 tak commands, 100 tak ki slips, bahut saare pulls ke saath aur `k` aksar spike se bada. Khaali spike par pulls, pull ke baad push, aur ek bada case jahan slips `10^9` ke paas hon taaki totals `2^31` paar karein, ye cases jodo.

### Aam galtiyan

- Neeche ki `k` slips, `pre[k]`, se jawab dena.
- `min(k, s)` bhoolna, jisse `s − k` negative ho jaata hai.
- `pre[s − k + 1]` ghatana, ek slip kam.
- Pull par `pre` pop karna bhoolna, jisse baad ke jawab nikli hui slip ko bhi ginte hain.
- Khaali spike par pop karke stack tod dena.
- Totals ko 32-bit `int` me rakhna.

### Hamare tests kaun se edge cases check karte hain

Khaali spike par sawaal (jawab 0); khaali spike par pulls; `k` slips ki ginti ke barabar aur `k` usse bahut bada; pull ke baad alag value ka push; lagaatar kai baar `k = 1`; `2^31` se thode upar ke jawab; aur 60000 commands jahan ek lambe spike par bahut sawaal aate hain.

### Interview follow-ups

- "Neeche se slip number `a` se `b` tak ka total bhi batao." Ye `pre[b] − pre[a − 1]` hai, wahi table.
- "Slip kahin se bhi nikal sakti hai, sirf upar se nahi." Tab pull uske upar ka har total badal deta hai, aur tumhe ek aisa tree chahiye jo sums update kare, jaise Fenwick tree.
- "Upar ki `k` slips me sabse badi bhi print karo." Maximum ghataaya nahi ja sakta. Ek jawab: har oonchai ke liye maxima ki ek jump table rakho, aur har push par sirf nayi row banao.
- "Omkar upar ki `k` slips ka average poochta hai." Usi jawab ko `take` se bhaag do, aur interviewer se tay karo ki khaali spike par kya print karna hai, jahan `take` 0 hai aur bhaag fail ho jaayega.
- "Do spikes hain, aur ek slip ek ke upar se doosre ke upar ja sakti hai." Har spike ke liye ek `pre` stack rakho. Move ek par pull aur doosre par push hai, to dono stacks `O(1)` me sahi rehte hain.
- "Aakhri command undo karo, chahe wo kuch bhi ho." Commands ka bhi ek stack rakho: push ko undo karna ek pull hai, aur pull ko undo karna wahi slip wapas push karta hai.

**Seekh: jab ek stack se uske upar ke `k` items ke baare me baar-baar poocha jaaye, to neeche se running totals ka ek doosra stack rakho. Pop kabhi purana total nahi badalta, isliye dono stacks saath chalte hain aur har sawaal ek subtraction hai.**
