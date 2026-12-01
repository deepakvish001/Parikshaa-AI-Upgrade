## Samasya

**Do bahut lambe numbers digit parchiyon ki chains me rakhe hain, sabse bada digit pehle. Unhe integer me badle bina digit digit jodo, aur jod ko ek nayi chain ki tarah do, phir se sabse bada digit pehle.**

```text
Input                 Output
2                     1032
3 2                   10
7 9 8
0 3 1
2 2
5 4
0 1
1 1
5
0
1 1
5
0
```

Pehla total parchi 2 (digit 9) se shuru hota hai, parchi 3 (digit 8) par jaata hai aur parchi 1 (digit 7) par khatam hota hai: ye `987` hai. Doosra parchi 2 (digit 4), phir parchi 1 (digit 5) hai: `45`. Jod `1032` hai. Doosra joda `5 + 5 = 10` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me yahan pehla sawaal hai "Numbers ko seedha convert kyun na karein?" Imaandaar jawab: numbers me `10^5` tak digits hain, kisi bhi built-in integer ki kshamta se bahut zyada, aur kaam ka maksad chains par kaam karna hai. Kuch languages me big integers hote hain, par interviewer list wala tareeka chahta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har total **parchiyon ki ek chain** hai, har parchi par ek digit.
- Chain **sabse bade** digit se shuru hoti hai aur units digit par khatam.
- Hum waise jodte hain jaise kagaz par: **units digit se**, **carry** ke saath.
- Do totals ki **lambai alag** ho sakti hai.
- Jod lambe total se **ek digit lamba** ho sakta hai (`999 + 1 = 1000`).
- Jod **chain** ki tarah aana chahiye, sabse bada digit pehle.
- Totals me **`10^5` digits** ho sakte hain, to aage se "peeche se agle digit" tak baar baar chalna bahut dheema hai. Ye zaroori hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int addLists(vector<int>& val, vector<int>& nxt, int headA, int headB, int freeSlot) {
    // make the slips of the sum in the slots freeSlot, freeSlot + 1, ...
    // return the first slip of the sum (most significant digit)
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (digits, links, do pehli parchiyan, pehla khaali slot) aur bahar kya aata hai (jod ki pehli parchi).

### Input ke baare me sawaal

- Kya totals ki lambai alag ho sakti hai? **Haan.** Ek me `10^5 − 1` digits aur doosre me ek digit ho sakta hai.
- Kya total `0` ho sakta hai? **Haan.** Tab wo `0` wali ek parchi hai.
- Kya warna total `0` se shuru ho sakta hai? **Nahi.** Aage ke zero nahi hote.
- Kya parchiyan kram me numbered hain? **Nahi.** Kram chain tay karti hai, parchi numbers nahi.
- Kitna bada? **`10^4` jode tak, kul `10^5` digits.**

### Output ke baare me sawaal

- Kya print karna hai? **Jod ke digits**, bina space ke.
- Kya jod `0` se shuru ho sakta hai? **Sirf tab jab wo khud `0` ho.** Bina aage ke zero wale do totals kabhi aage ke zero wala jod nahi dete.
- Kya do jawab sahi ho sakte hain? **Nahi.** Jod ek number hai.

> **Note:** Har jawab ek test hai: alag lambai, `0` wala total, aage se nikalta carry (`999 + 1`), total ke andar zero (`1200`), aur jod `0 + 0 = 0`. Inme se har ek ne asli solutions tode hain.

### Kya store karein

Input har total ko ek **array pool** ki tarah deta hai: parchi `i` node `i` hai, `d[i]` uska digit aur `next[i]` uska arrow, `0` `null` ki tarah. Hum dono totals ko ek pool me rakhte hain: pehla total slots `1 … n` leta hai aur doosra slots `n + 1 … n + m` (hum uske parchi numbers aur links me `n` jodte hain). Uske baad ke slots khaali hain, aur jod ki parchiyan wahin banti hain. Asli nodes ke saath har parchi ek `Node` hai jisme ek digit aur ek `next` pointer hai, aur jod ki parchiyan naye nodes hain.

Jod ko zyada se zyada `max(n, m) + 1` parchiyan chahiye, plus uske aage ek **dummy** parchi, to pool me `n + m + max(n, m) + 2` parchiyon ki jagah hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
987 + 45     ->  1032
```

**Kyun ye example?** Lambai alag hai, aur teen jagah carry hai. Kagaz par hum units digits `7` aur `5` ko line me rakhte hain, pehle digits `9` aur `4` ko nahi. Haath se chalane ke liye hum yahi lenge.

```text
999 + 1      ->  1000
```

**Kyun ye example?** Carry har digit se guzarta hai aur ek **naya** aage ka digit banata hai. Jo loop dono totals khatam hone par rukta hai wo ise kho deta hai.

```text
1200 + 34    ->  1234
```

**Kyun ye example?** `1200` ke andar ke zero asli parchiyon par asli digits hain. Jo solution zero chhod deta hai, ya `0` ko "koi parchi nahi" samajhta hai, wo ise galat karta hai.

Kuch observations:

- Kagaz par jod **daayein se baayein** chalta hai: units, dahaai, saikda. Hamari chains **baayein se daayein** chalti hain.
- Singly linked chain me hum sirf aage chal sakte hain. Units digit tak pahunchne ke liye poori chain par chalna padta hai.
- Agar chains **units pehle** hoti, to jodna aasaan hota: dono chains par saath chalo, har step ek jagah, carry ke saath. Ye pichhle chapter ki "least significant pehle wale numbers jodo" samasya hai.
- To: dono chains **ulti** karo, jodo, aur nateeje ko wapas ulta karo.

### Brute force

"Koi conversion nahi" niyam ko maanne wala sabse seedha idea har digit ko aage se chal kar laana hai. Jagah `0` (units) ke liye aakhri parchi tak chalo; jagah `1` (dahaai) ke liye doosri aakhri tak; aur aise hi. Jod ka har naya digit jod ki chain ke **aage** jaata hai, to jod bina kisi ulte ke sabse bada digit pehle aata hai.

```cpp
for (int pos = 0; pos < max(lenA, lenB) || carry != 0; pos++) {
    int s = carry + digitFromEnd(val, nxt, headA, lenA, pos) + digitFromEnd(val, nxt, headB, lenB, pos);
    int node = freeSlot++;
    val[node] = s % 10;
    nxt[node] = head;
    head = node;
    carry = s / 10;
}
```

Ye sahi hai. Par `digitFromEnd` har baar `len − 1 − pos` steps chalta hai. Saari jagahon par ye pehle total ke liye lagbhag `n^2 / 2` steps aur doosre ke liye `m^2 / 2` hai. `n = m = 5 · 10^4` par ye `2.5 · 10^9` steps hain: bahut dheema.

Chalo `987 + 45` par iske steps gino, keemat mehsoos karne ke liye. Jagah `0` ke liye ye pehle total me 2 steps chalta hai (`7` wali parchi tak) aur doosre me 1 step (`5` tak). Jagah `1` ke liye 1 step aur 0 steps. Jagah `2` ke liye pehle total me 0 steps, aur doosre me wahan koi digit nahi. Jagah `3` sirf carry use karti hai. Kul 4 steps: kuch bhi nahi. Par ginti ek tribhuj ki tarah badhti hai: `n` digits ke total ke liye ye `0 + 1 + … + (n − 1) = n (n − 1) / 2` steps hai. `n = 10` ke liye 45; `n = 1000` ke liye lagbhag paanch lakh; `n = 10^5` ke liye lagbhag `5 · 10^9`. Samasya ek walk nahi, wahi walk baar baar karna hai.

Ek brute force aisa bhi hai jo tez hai par niyam todta hai: har chain ko string me utaaro aur Python ke big integers use karo (`int(a) + int(b)`). Ye hamara **checker** hai, aur interview me iska zikr theek hai, par ye list wala tareeka nahi, aur C++ ya Java me sahaare ke liye koi built-in big integer nahi.

Ye raha complexity check. Kya isse behtar ho sakta hai?

- Hume har digit kam se kam ek baar padhna hai: `O(n + m)`.
- Brute force sirf isliye dheema hai kyunki wo **peeche nahi chal sakta**. Agar hum arrows ek baar ghuma dein, kul `O(n + m)`, to har "peeche se agla digit" ek step door hai.

### Optimal

Plan ke teen steps hain.

**Step 1: dono totals ulte karo.** Is chapter ke teen-pointer loop se `987` (`9 → 8 → 7`) `7 → 8 → 9` ban jaata hai, aur `45` `5 → 4`. Ab har chain apne units digit se shuru hoti hai.

```text
before:  A: 9 -> 8 -> 7 -> 0        B: 4 -> 5 -> 0
after:   A: 7 -> 8 -> 9 -> 0        B: 5 -> 4 -> 0
            a                          b
```

**Step 2: jagah jagah jodo.** `a` aur `b` par saath chalo. Har jagah `s = carry + (digit at a, or 0 if a is 0) + (digit at b, or 0 if b is 0)`, yani khatam ho chuke total ka digit shunya gina jaata hai. Naya digit `s % 10` hai aur naya carry `s // 10`. Har naya digit jod ki chain ke **ant** me ek nayi parchi par jaata hai. Shuru me ek dummy parchi ka matlab hai ki "ant" hamesha hota hai, pehle digit se pehle bhi.

Loop **tab tak chalta hai jab tak `a`, `b` ya carry `0` nahi**. Teesra hissa loop ko ek aur round zinda rakhta hai jab totals carry bachakar khatam hote hain.

Dummy kyun? Uske bina jod ka pehla digit khaas hai: abhi koi `tail` nahi, to code ko `if head_sum == 0: head_sum = node else: nxt[tail] = node` chahiye. Aage dummy parchi ho to `tail` dummy se shuru hota hai aur har digit, pehla bhi, "`tail` ke baad rakha" jaata hai. Aakhir me asli jod `nxt[dummy]` se shuru hota hai. Dummy ek slot leta hai, aur uska digit kabhi padha nahi jaata.

Jod ko kitni parchiyan chahiye ho sakti hain? Agar lambe total me `L` digits hain, to wo `10^L` se kam hai, aur chhota bhi, to jod `2 · 10^L` se kam hai, jisme zyada se zyada `L + 1` digits hain. To loop zyada se zyada `L + 1` rounds chalta hai, aur pool ko jod ke liye `L + 1` parchiyan plus dummy ke liye ek chahiye. `n + m + max(n, m) + 3` yahin se aata hai: slot `0` ("koi nahi" ka nishaan), totals ki `n + m` parchiyan, jod ki `max(n, m) + 1` parchiyan, aur dummy.

**Step 3: jod ulta karo.** Humne jod units pehle banaya, `2 → 3 → 0 → 1`. Ek aur ulta `1 → 0 → 3 → 2` deta hai, sabse bada digit pehle.

```python
def add_lists(val, nxt, head_a, head_b, free):
    a = reverse_chain(nxt, head_a)
    b = reverse_chain(nxt, head_b)
    dummy = free
    free += 1
    nxt[dummy] = 0
    tail = dummy
    carry = 0
    while a != 0 or b != 0 or carry != 0:
        s = carry
        if a != 0:
            s += val[a]
            a = nxt[a]
        if b != 0:
            s += val[b]
            b = nxt[b]
        node = free
        free += 1
        val[node] = s % 10
        nxt[node] = 0
        carry = s // 10
        nxt[tail] = node
        tail = node
    head_sum = reverse_chain(nxt, nxt[dummy])
    return head_sum
```

Helper `reverse_chain` usual loop hai: `after = nxt[cur]; nxt[cur] = prev; prev = cur; cur = after`, aur ye `prev` lautata hai.

Chalo sample 1 ka pehla joda haath se chalate hain. Pehla total slots 1 se 3 leta hai: `val[1..3] = 7 9 8`, `nxt[1..3] = 0 3 1`, head 2. Doosra slots 4 aur 5 leta hai: `val[4] = 5`, `val[5] = 4`, `nxt[4] = 0`, `nxt[5] = 4`, head `2 + 3 = 5`. Pehla khaali slot 6 hai.

Step 1. `2 → 3 → 1` ko ulta karna `nxt[2] = 0`, `nxt[3] = 2`, `nxt[1] = 3` set karta hai, aur `a = 1` (digit 7) lautata hai. `5 → 4` ko ulta karna `nxt[5] = 0`, `nxt[4] = 5` set karta hai, aur `b = 4` (digit 5) lautata hai.

Step 2. Dummy slot 6 hai, to `tail = 6` aur agla khaali slot 7.

```text
round  a (digit)  b (digit)  carry in  s   new slip  digit  carry out
1      1 (7)      4 (5)      0         12  7         2      1
2      3 (8)      5 (4)      1         13  8         3      1
3      2 (9)      0 (-)      1         10  9         0      1
4      0 (-)      0 (-)      1         1   10        1      0
```

Round 3 ke baad dono totals khatam ho chuke hain, par carry `1` hai, to round 4 chalta hai aur digit `1` wali parchi banata hai. Phir teeno `0` hain aur loop rukta hai. Jod ki chain `7 → 8 → 9 → 10` hai, digits `2 3 0 1` ke saath.

Step 3. Use ulta karne par `10 → 9 → 8 → 7` milta hai, digits `1 0 3 2`. Hum `1032` print karte hain. Match karta hai.

Doosra joda, `5 + 5`: dono chains me ek parchi hai, to ulte kuch nahi badalte. Round 1 `s = 10`, digit `0`, carry `1` deta hai. Round 2 `s = 1`, digit `1`, carry `0` deta hai. Jod ki chain `0 → 1` ulti hokar `1 → 0` hai, aur hum `10` print karte hain.

Ab sample 2. `1200 + 34` me ulti chains `0 → 0 → 2 → 1` aur `4 → 3` hain. Jagahein `0 + 4 = 4`, `0 + 3 = 3`, `2`, `1` deti hain, bina carry ke, to jod `4 3 2 1` ulta karke `1234` hai. Zero asli digits the aur baaki sab ki tarah shaamil hue. `0 + 0` me ek round digit `0` aur carry `0` deta hai, to jod akeli parchi `0` hai. `999 + 1` me jagahein `10`, `10`, `10` deti hain (har baar digit `0`, carry `1`) aur phir akela carry digit `1` banata hai: `0 0 0 1` ulta karke `1000` hai.

Ye raha `999 + 1` ek table me, kyunki yahi case sabse zyada solutions todta hai. Ulte ke baad chains `9 → 9 → 9` aur `1` hain.

```text
round  digit of A  digit of B  carry in  s   digit  carry out
1      9           1           0         10  0      1
2      9           0 (ended)   1         10  0      1
3      9           0 (ended)   1         10  0      1
4      0 (ended)   0 (ended)   1         1   1      0
```

Round 4 sirf `carry != 0` ki wajah se chalta hai: dono totals khatam ho chuke hain. Jod ki chain `0 0 0 1` hai, aur ulta use `1 0 0 0` bana deta hai.

> **Note:** Loop ki shart ke teen hisse kisi wajah se hain. `a != 0 or b != 0` alag lambai sambhalta hai: jab ek total khatam hota hai, uska digit `0` gina jaata hai jabki doosra chalta rehta hai. `carry != 0` extra aage ka digit sambhalta hai. Koi bhi hissa hatao aur koi test fail hoga.

Ye hamesha sahi kyun hai? Ulte ke baad, parchi `a` pehle total ki jagah `p` ka digit rakhti hai (ya `a` `0` hai agar us total me `p + 1` se kam digits hain), aur `b` ke liye bhi wahi. Round `p` (0 se ginte hue) se pehle ye vaakya sach hai: **dummy ke peeche jod ki chain asli jod ki jagahon `0 … p − 1` ke digits rakhti hai, units pehle, aur `carry` wo hai jo jagah `p − 1` aage bhejti hai (0 ya 1).** Round `p` jagah `p` ke do digits aur carry jodta hai, `s % 10` likhta hai, jo schoolbook jod me jagah `p` ka theek digit hai, aur `s // 10` aage bhejta hai. Kyunki `s ≤ 9 + 9 + 1 = 19`, carry hamesha `0` ya `1` hai. Jab loop rukta hai, dono totals khatam hain aur carry `0` hai, to jod ki koi jagah chhooti nahi. Aakhri ulta sirf parchiyon ka kram badalta hai, unke digits nahi.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: aakhri carry khona.** `while a != 0 or b != 0` wala loop jaise hi dono totals khatam hote hain ruk jaata hai. `999 + 1` ke liye ye `0 0 0` likhta hai aur aakhri `1` kabhi nahi, to `000` print karta hai. Ye aage se carry ke bina har test pass karta hai, jo zyaadatar random tests hain. **Seekh: aakhri digit ke baad poochho "kya abhi bhi kuch carry ho raha hai?"; kagaz par tum wo `1` bina soche likh dete.**

**Galat raasta 2: aage se jodna.** Dono chains ko unki pehli parchiyon se chal kar jodte jaana lubhata hai, kyunki chains yahi kram deti hain. `987 + 45` ke liye ye `9` ko `4` ke saath aur `8` ko `5` ke saath line me rakhta hai, jaise doosra total `450` ho, aur carry phir daayein, chhote digits ki taraf behta hai. Nateeja `348` hai, bekaar. Ye sirf tab chalta hai jab dono totals ki lambai barabar ho aur kisi jagah carry na bane. **Seekh: numbers ko unke units digit se line me rakho, kabhi pehle digit se nahi.**

**Galat raasta 3: aakhri ulta bhoolna.** Jod ki chain units pehle banti hai. Bina ulta kiye `nxt[dummy]` lautana `1032` ki jagah `2301` print karta hai. Ek digit ke jod phir bhi sahi aate hain, jo chhote tests par bug chhupa deta hai. **Seekh: har step par har chain ka kram likho ("units pehle" ya "sabse bada pehle"), aur jo lautate ho uska kram check karo.**

**Galat raasta 4: har jagah ke liye aage se chalna.** Ye upar wala brute force hai. Ye sahi hai aur chhote tests pass karta hai, jo ise khatarnaak banata hai: `5 · 10^4` digits par ye arbon steps leta hai. **Seekh: jab tum singly linked chain par "peeche se agle" tak pahunchne ke liye baar baar chalte ho, to arrows ek baar ghuma do.**

**Galat raasta 5: jod aage jod kar banana, phir ulta bhi karna.** Har naya digit jod ke **aage** rakhna accha idea hai: tab jod sabse bada digit pehle aata hai aur aakhri ulta nahi chahiye. Par kuch solutions aage jodte **aur** aakhir me ulta bhi karte hain, to jod ulta print hota hai. **Seekh: do me se ek tareeka chuno (peeche jodo aur ulta karo, ya aage jodo) aur sirf wahi karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya dono totals ulte hue, aur kya hum lautaye hue heads rakhte hain? Haan.
- Kya total khatam hone par gayab digit `0` gina jaata hai? Haan.
- Kya loop ki shart `a != 0 or b != 0 or carry != 0` hai? Haan.
- Kya naya digit `s % 10` aur naya carry `s // 10` hai? Haan.
- Kya har nayi parchi ko `nxt = 0` milta hai aur wo `tail` ke peeche jaati hai, aage dummy ke saath? Haan.
- Kya hum jod ek baar ulta karke wahi head lautate hain? Haan.
- Kya pool kaafi bada hai: slot `0` gin kar `n + m + max(n, m) + 3` slots? Haan.

Padhne wala code doosre total ko pool me pehle ke baad rakhta hai: doosre total ki parchi `j` slot `n + j` banti hai, aur har non-zero link ko `+ n` milta hai. "Pool" ko bas itna hi chahiye.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: jod ke har digit ke liye ek frame, aur aakhri ulte ke liye ek.

[[visual:ledger-dry-run]]

### Time complexity kya hai?

Do totals ko ulta karna `n + m` steps leta hai. Jodne wala loop `max(n, m)` ya `max(n, m) + 1` rounds chalta hai, har ek `O(1)`. Jod ko ulta karna zyada se zyada `max(n, m) + 1` steps leta hai. Print jod par ek baar chalta hai. To Time complexity har jode ke liye `O(n + m)` hai, aur poore input ke liye `O(total digits)`, zyada se zyada `10^5`. Brute force `O(n^2 + m^2)` tha.

### Space complexity kya hai?

Jod ko khud `max(n, m) + 1` parchiyan chahiye; wo output hai, aur use taal nahi sakte. Uske alawa hum kuch variables (`a`, `b`, `carry`, `s`, `tail`, `node`) aur ek dummy parchi use karte hain: `O(1)` extra space. Ulte in place kaam karte hain.

### Dilchasp observations

- Input ke dono totals aakhir me **ulte** reh jaate hain. Agar bulane wale ko unki abhi bhi zaroorat hai, to unhe wapas ulta karo: do aur `O(n)` pass. Is samasya me kisi ko unki phir zaroorat nahi, par asli code me tum poochhoge.
- Har digit aage jodna (nayi parchi aage, `nxt[node] = head; head = node`) jod ko bina aakhri ulte ke sabse bada digit pehle deta hai. Dono tareeke `O(n + m)` hain; peeche jodna aur ulta karna reversal ek baar aur dikhata hai, aage jodna ek pass bachata hai.
- Carry kabhi `1` se zyada nahi hota, kyunki `9 + 9 + 1 = 19`. Teen totals ke liye ye `2` ho sakta tha.
- Jod kabhi `0` se shuru nahi hota jab tak wo `0` na ho. Agar loop sirf carry wale round par khatam hota hai, to wo digit `1` hai. Warna aakhri round ne lambe total ka aage wala digit use kiya, jo `0` nahi (aage ke zero nahi hote), to us jagah ka jod kam se kam `1` hai, aur agar usne carry banaya, to extra round `1` likhta hai. Dono tarah aage ka digit `0` nahi, to hume kabhi zero hataane nahi padte, ghatane se alag.
- Chhota total khatam hone ke baad ke rounds wahan hain jahan carry "lehrata" hai. `1 + 99999` me extra round tak paanchon jagahein `10` hain, to input ka ek digit output ka har digit badal sakta hai.
- Zero ko koi khaas dhyan nahi chahiye. `0` wali parchi baaki sab ki tarah ek digit hai; akela "kuch nahi" link `0` hai.
- Digits ka ek **stack** bhi chalta hai: aage chalte hue har total ka har digit push karo, phir units se jodne ke liye pop karo. Ye `O(n + m)` time hai par `O(n + m)` extra memory, jo in place ulta karna bachata hai.
- Asli nodes ke saath loop `s = carry + (a ? a->d : 0) + (b ? b->d : 0); tail->next = new Node(s % 10); tail = tail->next; carry = s / 10;` padhta hai.

### Aam galtiyan

- Dono totals khatam hone par loop rokna, aur aakhri carry khona.
- Bina ulta kiye pehli parchiyon se jodna.
- Jod ulta karna bhoolna, ya aage jod kar bane jod ko ulta karna.
- Ulta bulana aur lautaya head chhod dena.
- Chhote total ke digit ko `0` ginne ke bajaye uske ant ke aage padhna.
- Big integer me convert karna, jo kaam mana karta hai aur C++ aur Java seedhe nahi kar sakte.
- Extra aage ke digit ke liye pool chhota banana.

### Brute force se milaan

Python ke big integers stress test ke liye ekdum sahi checker hain: har chain ko string me utaaro, `int` se jodo, milao. 1 se 8 tak random lambai ke chhote totals lo, bahut saare 9s ke saath, aur kabhi kabhi `0` wala total bhi. Khoye carry wale bug ko aage se carry chahiye, aage se jodne wale bug ko alag lambai ya koi bhi carry, aur chhoote ulte ko do ya zyada digits ka jod, to pakka karo ki teeno aksar hon. Speed ke liye `5 · 10^4` digits wale do totals ka ek joda, aur chhote total ke saath `10^5 − 10` digits wala ek joda jodo.

### Hamare tests kaun se edge cases check karte hain

`1 + 1`; `0 + 7`; `9 + 9`; `1 + 99999` (chhota total pehle, carry lambe ke aage tak jaata hai); `5000 + 5000 = 10000`; `10 + 90 = 100`; `123 + 0`; `909 + 91 = 1000`; ek input me chaar chhote jode; `0 + 0`; `1200 + 34`; chhote totals ke `10^4` jode; lagbhag `10^5` nines ka total plus ek chhota total; aur `5 · 10^4` digits ke totals ke jode.

### Interview follow-ups

- "Input lists mat badlo." Ulta karne ki jagah do stacks use karo, ya ulta karo, jodo, aur inputs ko wapas ulta karo.
- "Jodne ki jagah ghatao." Ulta karo, borrow ke saath jagah jagah ghatao, wapas ulta karo, aur phir nateeje ke aage se zero hatao, jo list aasaan bana deti hai.
- "Bina ulta kiye aur bina extra memory ke jodo." Pehle chhoti list ko man me pad karo, lambi list par `|n − m|` steps aage chal kar, phir aage se recursively jodo taaki carry call stack se upar wapas aaye. Depth `max(n, m)` hai, kai languages me `10^5` ke liye bahut gehri.
- "Ek digit se guna karo." Wahi loop `s = carry + digit · k` ke saath, jahan carry ab `k − 1` tak ho sakta hai (`k = 9` ke liye: `9 · 9 + 8 = 89`, carry `8`).

**Seekh: singly linked chain tumhe sirf ek taraf chalne deti hai, to jab kaam door wale sire se shuru hona ho, arrows ek baar ghumao, aasaan disha me kaam karo, aur aakhir me nateeje ko ghuma do.**
