## Samasya

**`n` badge numbers diye hain, har ek 1 se `n` tak, jinme kuch numbers repeat hote hain. 1 se `n` tak ka har wo number print karo jo kisi badge par nahi hai, badhte order me, ya `NONE` agar kuch gayab nahi hai.**

```
Input:
8
5 1 8 5 3 1 6 5

Output:
2 4 7
```

Badges par 1, 3, 5, 6 aur 8 dikhte hain. Number 5 kul 3 badges par hai aur number 1 kul 2 par. 1 se 8 tak ke jo numbers kabhi nahi dikhte wo 2, 4 aur 7 hain.

## Samasya samjho

Turant code par mat koodo. Pehle ek chhoti, dhyaan se padhaai, taaki program ke galat hone ke mauke kam hon.

Statement ke key hisse:

- **`n` badges** hain, aur har badge number **1 se `n` tak** hai. Ye range theek `n` size ke array ke indexes ki range hai, 1 se khiski hui. Ise yaad rakho; poore chapter ki trick yahi hai.
- Numbers kitni bhi baar **repeat ho sakte hain**. 3 badges wala number utna hi maujood hai jitna 1 wala.
- Kyunki `n` badges aur `n` mumkin numbers hain, **har repeat kisi doosre number ko bahar dhakelta hai**. Agar 2 extra copies hain, to kam se kam 1 number gayab hai.
- Hum gayab numbers **badhte order me** print karte hain, aur koi na ho to `NONE`.

Hal ka dhaancha, hal jaanne se pehle:

```
read b -> note which numbers 1..n are present -> print the absent ones in order (or NONE)
```

> **Note:** "Har value 1 se `n` tak hai, aur `n` values hain" interview me ek mazboot ishaara hai. Iska matlab har value usi array ke ek cell ka naam le sakti hai. Jab bhi ye do baatein ek saath dikhen, poochho: "kya array apna hisaab-kitaab khud rakh sakta hai?"

### Input ke baare me sawaal

- Kitne badges? **1 se 10^5 tak.**
- Numbers kis range me hain? **1 se `n` tak.** Kabhi 0 nahi, kabhi `n` se upar nahi.
- Kya number repeat ho sakta hai? **Haan,** kitni bhi baar, yahan tak ki saare `n` badges par 1 hi number.
- Kya list sorted hai? **Nahi.** Badges kisi bhi order me aate hain.

### Output ke baare me sawaal

- Kya kuch bhi gayab na ho, aisa ho sakta hai? **Haan.** Tab badges 1 se `n` tak, har ek ek baar, hain, aur hum `NONE` print karte hain.
- Kitne numbers gayab ho sakte hain? **`n - 1` tak,** jab har badge par same number ho.
- Kis order me? **Badhte.** To 1 se `n` tak ka seedha scan print karne ka natural tareeka hai.

Chhote sawaal, par har ek zaroori hai. 1 se `n` ki range hi hume array ko table ki tarah use karne deti hai. "Badhta order" batata hai ki aakhir me numbers par scan karo, badges par nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `5 1 8 5 3 1 6 5` → `2 4 7`.

**Kyun ye example?** Isme 3 badges wala number (5), 2 badges wala number (1), aur range me faile 3 gayab numbers hain. Ye itna chhota hai ki aankh se check ho jaaye.

**Example 2:** `2 3 4 1` → `NONE`.

**Kyun ye example?** Kuch gayab nahi hai. Ye special output check karta hai, aur ye ki program uski jagah khaali line print na kare.

**Example 3:** `4 4 1 1 2` → `3 5`.

**Kyun ye example?** Do numbers theek do baar aate hain. Jaise hum dekhenge, yahi wo case hai jo ek lalchaane wale shortcut ko todta hai jahan number "dekhna" mark ko toggle karta hai.

Sabse seedha sahi idea ek **seen table** hai: ek boolean array `seen[1..n]`, har badge `v` ke liye `seen[v] = true` set karo, phir har wo `x` print karo jiska `seen[x]` false hai. Ye O(n) time aur O(n) extra memory hai, aur yahan har test pass karta hai. Interview me ye accha pehla jawab hai. Jo follow-up aana tay hai wo hai: **"Kya extra array ke bina kar sakte ho?"** Yahi ye chapter sikhata hai.

Naye array ke bina "seen" marks kahan rakhein? Khud badge array me. Number `v` cell `v - 1` ka maalik ho sakta hai. Cell me pehle se ek badge number hai, jise hume abhi bhi padhna hai, to use mark karna hai **andar ke number ko mitaaye bina**. Trick: **cell ko negative bana do**. Number ka size wahi rehta hai, to `abs(a[v - 1])` ab bhi asli badge deta hai, aur sign kehta hai "`v` dikha".

Chalo Example 1 par index 0 se shuru karke ise haath se karte hain. Array `a = [5, 1, 8, 5, 3, 1, 6, 5]` hai.

- `i = 0`: `a[0] = 5`, to `v = 5`. Cell 4 me 3 hai, positive: use -3 banao. `a = [5, 1, 8, 5, -3, 1, 6, 5]`.
- `i = 1`: `v = 1`. Cell 0 me 5 hai: use -5 banao. `a = [-5, 1, 8, 5, -3, 1, 6, 5]`.
- `i = 2`: `v = 8`. Cell 7 me 5 hai: use -5 banao. `a = [-5, 1, 8, 5, -3, 1, 6, -5]`.
- `i = 3`: `v = 5`. Cell 4 pehle se -3 hai: 5 pehle dikh chuka. Chhod do.
- `i = 4`: `a[4]` ab -3 hai. Yahan ka badge 3 hai, to `v = abs(-3) = 3`. Cell 2 me 8 hai: use -8 banao.
- `i = 5`: `v = 1`. Cell 0 pehle se negative hai. Chhod do.
- `i = 6`: `v = 6`. Cell 5 me 1 hai: use -1 banao. `a = [-5, 1, -8, 5, -3, -1, 6, -5]`.
- `i = 7`: `a[7]` -5 hai, to `v = 5`. Cell 4 negative hai. Chhod do.

Ab cells scan karo. Index 1 me 1, index 3 me 5 aur index 6 me 6 hai: ye positive hain. To numbers 2, 4 aur 7 kabhi nahi dikhe. Hum `2 4 7` print karte hain, jaisa expected tha.

`i = 4` ko dekho. Jo cell humne padha use ek pehle wale badge ne mark kiya tha. Agar hum `a[4]` seedhe use karte, to `v` -3 hota, aur `a[v - 1]` `a[-4]` hota, array ke bahar. **`abs` optional nahi hai.**

Observations:

- **Har value ek cell ka naam leti hai.** 1 se `n` tak ki value `v` index `v - 1` par map hoti hai, to array har value ke liye 1 mark rakh sakta hai.
- **Sign ek muft bit hai.** Saare numbers positive hain, to sign khaali pada hai. "Seen" wahan rakh sakte hain aur number ab bhi `abs` se padh sakte hain.
- **Mark karo, toggle nahi.** Mark ko kehna hai "kam se kam ek baar dikha", to wo sirf positive se negative jaata hai.
- **Indexes ko order me scan karna** badhta output muft me deta hai; koi sort nahi.
- **Jawab ko kam se kam O(n) chahiye,** kyunki jo ek badge chhoda wo kisi number ki akeli copy ho sakta hai.

### Brute force

Sabse seedha idea har number ke liye poochhta hai, "kya ye kisi badge par hai?", list scan karke.

```
for x = 1 to n:
    found = false
    for i = 1 to n:
        if b[i] == x: found = true, stop
    if not found: print x
if nothing printed: print NONE
```

Ye saaf taur par sahi hai, aur pehle se badhte order me print karta hai. Ye kitna slow hai? Maujood number scan ko jaldi rok deta hai, par **gayab** number saare `n` badges scan karta hai. Jab har badge par same number ho, `n - 1` numbers gayab hain, aur har ek `n` checks leta hai: `n = 10^5` ke liye lagbhag `n^2 = 10^10` checks. C++ me bhi ye kai seconds hain, aur limit 1 second hai. Hamare tests me theek yahi case hai.

> **Note:** Early exit wali search ki keemat is par tikti hai ki kya dhoondha ja raha hai. Yahan slow case "lagbhag sab gayab hai" hai, "sab maujood hai" nahi. Brute force ka andaaza lagao to us input ke baare me socho jo inner loop ko aakhir tak chalata hai.

### Optimal

Sign marking, jaise haath wale run me:

```
for i = 0 to n - 1:
    v = abs(a[i])
    if a[v - 1] > 0:
        a[v - 1] = -a[v - 1]
for i = 0 to n - 1:
    if a[i] > 0: print i + 1
if nothing printed: print NONE
```

**Ye sahi kyun hai?** Pehle loop ke baad, cell `v - 1` theek tab negative hai jab koi badge `v` dikhata hai. Agar koi badge `v` dikhata hai, to wo badge pehle loop me padha jaata hai (uski asli value us waqt uske cell me jo bhi ho uska `abs` hai), aur cell mark ho jaata hai. Agar koi badge `v` nahi dikhata, to koi kadam cell `v - 1` me kabhi nahi likhta, kyunki har likhaai kisi dikhi value ke cell me jaati hai. Har cell ke andar ke badge number ka size kabhi nahi badalta, sirf sign, to `abs` se har padhaai sach wala badge deti hai. To doosra loop theek wahi numbers print karta hai jo nahi dikhe, aur index ke badhte order me, jo number ka badhta order hai.

Ab lalchaane wale galat raaste.

Pehla hai sign ko **toggle** karna: har baar dikhne par `a[v - 1] = -a[v - 1]`, bina `if` ke. Ye 1 line chhota hai aur jab har number ek baar aaye to sahi jawab deta hai. **Lekin ye galat jawab deta hai!** Example 3, `4 4 1 1 2`, par 4 ka cell do baar flip hokar phir positive ho jaata hai, aur 1 ka bhi. Program `1 3 4 5` print karta hai. Seekh: **"seen" mark idempotent hona chahiye**. Use do baar karna ek baar karne jaisa hi hona chahiye. Ise `a[v - 1] = -abs(a[v - 1])` likho, ya pehle `> 0` check karo.

Doosra galat raasta hai **padhte waqt `abs` bhoolna**. Humne `i = 4` par dekha: koi cell pehle wale badge ki wajah se negative ho sakta hai, aur use number ki tarah use karna negative index deta hai. Java me ye `ArrayIndexOutOfBoundsException` phenkta hai. C++ me ye array se pehle ki memory padhta hai, jo undefined behaviour hai: crash ho sakta hai ya chupchaap kachra de sakta hai. Python me ye aur bura hai: `a[-4]` aakhir se ginne wala valid index hai, to program chalta hai aur bina kisi error ke galat jawab print karta hai.

Teesra galat raasta khud brute force hai, jo chhote input par theek hai aur bade input par bahut slow.

> **Note:** In-place marking input badalta hai. Agar caller ko baad me array chahiye, to aakhir me 1 aur pass se use wapas theek karo: `a[i] = abs(a[i])`. Interview me ye zor se bolo. Ye dikhata hai ki tum jaante ho "O(1) extra space" ki keemat input badal kar chukaayi gayi.

Isi idea ka ek **offset** version bhi hai. Sign ki jagah cell `v - 1` me `n` jodo: `a[(a[i] - 1) % n] += n`. Asli number ab bhi `(a[i] - 1) % n + 1` hai, aur jo cell zyada se zyada `n` raha wo kabhi nahi dikha. Ye chalta hai, par bahut repeats ke saath ek cell `n + n · n` tak badh sakta hai, `n = 10^5` ke liye lagbhag 10^10, jo `int` me overflow karta hai. Sign version kabhi number ka size nahi badalta, to usme aisa koi khatra nahi.

Interview me ye sab kaise rakhoge? Pehle seen table do, 1 sentence me: O(n) time, O(n) extra memory, saaf taur par sahi. Phir sauda pesh karo: "Agar memory maayne rakhti hai aur main input badal sakta hoon, to marks array ke apne signs me rakh sakta hoon, aur extra memory O(1) par aa jaati hai." Apni 2 shartein zor se bolo: **saari values positive hain**, to sign muft hai, aur **har value 1 se `n` tak hai**, to har value ka apna cell hai. Agar koi bhi shart toote, trick toot jaati hai, aur ye kehna dikhata hai ki tum samajhte ho ye kyun chalti hai, sirf yaad nahi kiya.

**C++: `abs` ke saath sign marking, sirf positive hone par mark.**

```cpp
for (int i = 0; i < n; i++) {
    int v = abs(a[i]);
    if (a[v - 1] > 0) a[v - 1] = -a[v - 1];
}
string out;
for (int i = 0; i < n; i++) {
    if (a[i] > 0) {
        if (!out.empty()) out += ' ';
        out += to_string(i + 1);
    }
}
if (out.empty()) out = "NONE";
cout << out << "\n";
```

Jawab ek string me banane se `NONE` aur spaces 1 jagah sambhal jaate hain.

**Java: wahi, `Math.abs` ke saath.**

```java
for (int i = 0; i < n; i++) {
    int v = Math.abs(a[i]);
    if (a[v - 1] > 0) a[v - 1] = -a[v - 1];
}
StringBuilder out = new StringBuilder();
for (int i = 0; i < n; i++) {
    if (a[i] > 0) {
        if (out.length() > 0) out.append(' ');
        out.append(i + 1);
    }
}
if (out.length() == 0) out.append("NONE");
System.out.println(out);
```

Saari values zyada se zyada 10^5 hain, to `int` kaafi hai, aur `-a[v - 1]` kabhi overflow nahi hota.

## Code likho

Agar haath wala run saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya badge ki har padhaai `abs(a[i])` hai, kabhi seedha `a[i]` nahi?
- Kya value `v` ka cell index `v - 1` hai?
- Kya cell sirf negative banaya jaata hai, kabhi wapas flip nahi?
- Kya doosra loop `i + 1`, yaani number, print karta hai, `i`, yaani index, nahi?
- Kya kuch gayab na hone par `NONE` print hota hai, khaali line nahi?
- Kya output 1 string me banta hai, kyunki `n - 1` tak numbers print ho sakte hain?

[[code-tabs]]

Saare 5 programs har dikhi value ko uska cell negative karke mark karte hain, har badge `abs` se padhte hain, aur phir wo numbers print karte hain jinke cells positive rahe, ya `NONE`. Java input `In` reader se padhta hai, kyunki 10^5 numbers ke liye `Scanner` slow hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur cells ka sign badalte dekhte hain.

[[visual:badge-mark-dry-run]]

5 alag numbers dikhte hain, to 5 cells negative hote hain. 5 aur 1 ke repeats apne cells pehle se negative paate hain aur kuch nahi badalte. Jo 3 cells positive rehte hain wo gayab numbers 2, 4 aur 7 ka naam lete hain.

**Time complexity:** O(n). 1 pass mark karta hai, 1 pass ikattha karta hai, har kadam O(1). `n = 10^5` ke liye ye 2 · 10^5 kadam hain, brute force ke lagbhag 10^10 ke saamne jab lagbhag sab gayab ho.

**Space complexity:** Output ke alawa O(1) extra. Marks input array ke sign me rehte hain. Tests ise `n` size ke alag boolean array wale version se alag nahi kar sakte, to wo version bhi pass hota hai; seedha version dene ke baad interviewer in-place wala hi dekhna chahta hai.

Dilchasp observations:

- **1 se `n` ki values bhes badle indexes hain.** Isi se array apna record khud rakh pata hai.
- **Ek khaali bit jaankari dho sakta hai.** Saari values positive hain, to sign muft storage hai.
- **Marks idempotent hone chahiye.** Do baar "seen" bhi "seen" hi hai; toggle ise todta hai.
- **Marking padhne ka tareeka badalti hai.** Jab kuch cells negative ho jaate hain, to har baad wali padhaai ko `abs` chahiye.
- **Indexes par scan jawab ko muft me sort karta hai.** Index ka order hi number ka order hai.

Humne kaise test kiya:

- Brute force ne, set ke saath, har chhota test check kiya.
- Jin tests me numbers theek 2 ya 4 baar aate hain wo sign toggle pakadte hain.
- Repeat wala lagbhag har test kisi baad wale badge se negative cell padhwaata hai, jo gayab `abs` pakadta hai.
- Jin tests me 10^5 badges sab par 1 hi number hai, wo har-number-scan wale brute force se lagbhag 10^10 checks karwate hain, aur sabse lamba jawab print karwate hain.
- Permutations `NONE` output check karte hain.
- Jin tests me sirf pehla ya sirf aakhri number gayab hai wo index range ke sire check karte hain.

Aam galtiyan:

- Sirf negative banane ki jagah sign toggle karna.
- Kuch cells mark hone ke baad `a[i]` bina `abs` ke padhna.
- Number `i + 1` ki jagah index `i` print karna.
- `NONE` ki jagah khaali line print karna.
- Bahut repeats ke saath `int` me offset `+ n` trick use karna, jo overflow karta hai.
- Har number ke liye saare badges scan karna, jo O(n^2) hai.

Is chapter ke related problems: `cyclic-sort-roll-calls` (wahi "value index ka naam leti hai" idea, har value ko swaps se rakhne ke liye), `all-twice-badges` (wahi sign marking, par doosri baar dikhe numbers batana), aur `first-missing-positive-shelf` (sabse chhota gayab positive jab values kuch bhi ho sakti hain, jisme pehle safaai ka kadam chahiye).

Interview follow-ups:

- **Kya input ko bina badle chhod sakte ho?** Aakhir me `a[i] = abs(a[i])` se use wapas theek karo. Ya agar extra memory allowed hai to alag boolean array use karo.
- **Kya signs ki jagah swaps se kar sakte ho?** Haan. Cyclic sort har value ko index `v - 1` par rakhta hai jab us cell me pehle se `v` na ho. Baad me, har index `i` jahan `a[i] != i + 1` hai ek gayab number `i + 1` dikhata hai.
- **Agar values 0 ho sakti to?** 0 ka sign koi jaankari nahi rakhta. Values ko 1 se khiskaao, ya offset version use karo.
- **Agar badges ek stream hain jise store nahi kar sakte to?** Tab `n` size ka bitset chahiye: `n` bits, `n = 10^5` ke liye lagbhag 12.5 KB.
- **Agar theek 1 number gayab ho aur theek 1 repeat ho to?** Sum aur squares ke sum par ek formula dono ko O(1) extra space me dhoondh leta hai, array ko chhooye bina.

**Revision card:** har `i` ke liye: `v = abs(a[i])`; agar `a[v - 1] > 0`, use negate karo. Phir har `i` jahan `a[i] > 0` ka matlab `i + 1` gayab hai, pehle se badhte order me; warna `NONE`. O(n), O(1) extra. Jaal: toggle karna, `abs` bhoolna.

**Jab values cells ka naam leti hain, to har cell ka sign ek muft "seen" bit hai: sirf positive se negative mark karo, `abs` se padho, aur jo cells positive rehte hain wo gayab ka naam lete hain.**
