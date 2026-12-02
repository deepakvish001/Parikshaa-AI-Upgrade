## Samasya

**`n` students ek fixed niyam se comics dete hain: har shaam room `i` wala student apne haath ki comic room `p[i]` ko deta hai, jahan `p` `1..n` ka ek kram hai. Har student ke liye print karo ki kitni shaamon baad uski apni comic waapas uske paas hai. `t` test cases hain.**

```
Input:
2
5
2 3 1 5 4
1
1

Output:
3 3 3 2 2
1
```

Pehle case me student 1 ki comic room 2 jaati hai, phir room 3, phir waapas room 1: 3 shaamein. Students 4 aur 5 bas swap karte hain, to unki comics 2 shaamon baad ghar par hain. Doosre case me ikalauta student apni comic rakhta hai, to jawab 1 hai.

## Samasya samjho

Ye ladder problem hai, to statement me tareeke ka koi ishaara nahi. Pehle niyam ko bahut dhyaan se padhte hain aur ek comic ko follow karte hain.

Student `i` wo comic deta hai **jo uske haath me hai**, room `p[i]` ko. Shaam 1 par uske haath me apni comic hai, to shaam 1 ke baad uski comic room `p[i]` me hai. Shaam 2 par room `p[i]` wala student use aage deta hai, room `p[p[i]]` ko. To **ek comic bas teer `i → p[i]` follow karti hai**, har shaam ek teer. Student `i` ka jawab un teeron ki ginti hai jo uski comic room `i` me waapas aane tak leti hai.

Statement ye bhi kehta hai: har shaam har student ko theek 1 comic milti hai, kyunki `p` me 1 se `n` tak har number ek baar hai. Aisi list ek **permutation** hai. Ye line statement ki sabse zaroori line hai, aur hum dekhenge kyun.

Wo details jo output tay karti hain:

- **`p[i] = i` ka matlab student apni comic rakh leta hai.** Shaam 1 ke baad bhi wo uske paas hai, to uska jawab 1 hai, 0 nahi.
- **Hum har student ka 1 number print karte hain**, room ke kram me, har test case ki 1 line par.
- **`t` test cases hain**, aur saare `n` ka jod zyada se zyada 10^5 hai. Har test case ek naya hostel hai: kuch bhi aage nahi jaata.

Hal ka dhaancha, hal jaanne se pehle:

```
read t -> for each case: read p -> for each student: count arrows until home -> print the n counts
```

### Input ke baare me sawaal

- Kul kitne students? **`n` ka jod zyada se zyada 10^5 hai,** to kul input chhota hai, par 1 case me saare 10^5 students ho sakte hain.
- Kya 2 students ek hi room ko de sakte hain? **Nahi.** `p` ek permutation hai, to har room ko theek 1 comic milti hai.
- Kya student khud ko de sakta hai? **Haan,** jab `p[i] = i`.

### Output ke baare me sawaal

- Kya har comic ghar aati hai? **Haan, hamesha.** Hum neeche prove karenge; ye permutation ke niyam se aata hai.
- Ek jawab kitna bada ho sakta hai? **`n` tak,** jab saare students 1 bada round banaate hain. Ye aaram se `int` me samaata hai.
- Kya kai output sahi ho sakte hain? **Nahi.** Har jawab ek fixed number hai.

> **Note:** Jab statement kehta hai "har element theek ek baar aata hai" ya "har kisi ko theek ek milta hai", to wo bata raha hai ki structure ek permutation hai. Permutation ke liye `i → p[i]` follow karna hamesha `i` par waapas aata hai. Yahi fact poori problem hai.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `p = 2 3 1 5 4` → `3 3 3 2 2`.

**Kyun ye example?** Isme alag lengths ke 2 rounds hain, 3 aur 2. Ye dikhata hai ki same round ke students ka jawab same hai.

**Example 2:** `p = 1 2 3 4` aur `p = 2 1 4 3` → `1 1 1 1` aur `2 2 2 2`.

**Kyun ye example?** Pehle case me saare students apni comic rakhte hain: jawab 1 hai, 0 nahi. Doosra case saare swaps hai. Saath me ye ye bhi check karte hain ki 2 test cases mix na hon.

**Example 3:** `p = 4 6 2 1 5 3` → `2 3 3 2 1 3`.

**Kyun ye example?** Rounds room ke kram me ulajhe hue hain: room 1 room 4 ke saath ek round par hai, aur room 2 rooms 6 aur 3 ke saath. Ye dikhata hai ki round padosi rooms ka block nahi hota.

Example 1 par index 0 se shuru karte hain, par rooms 1 se 5 me sochte hain, aur har comic follow karte hain:

- Student 1: `1 → 2 → 3 → 1`. 3 teer, to 3 shaamein.
- Student 2: `2 → 3 → 1 → 2`. 3 shaamein.
- Student 3: `3 → 1 → 2 → 3`. 3 shaamein.
- Student 4: `4 → 5 → 4`. 2 shaamein.
- Student 5: `5 → 4 → 5`. 2 shaamein.

Students 1, 2 aur 3 ko dekho. Wo rooms ke **ek hi circle** par chalte hain, `1 → 2 → 3 → 1`, bas alag points se shuru karke. Zaahir hai unhe shaamon ki same ginti chahiye: circle ki length. In circles ko permutation ke **cycles** kehte hain.

`i` se chali walk `i` par hi waapas kyun aani chahiye, aur kisi aise loop me kyun nahi phasti jisme `i` na ho? Maan lo `i` se walk `i → a → b → c → b` gayi, ek loop jo `i` ko chhod deta hai. Tab room `b` ko `a` aur `c` dono se comics milti. Par har room ko theek 1 comic milti hai. To walk par pehla repeat hone wala room sirf `i` khud ho sakta hai. Yahi permutation ka niyam use hota hai.

Statement ka wo clue jo tool ki taraf ishaara karta hai, ye hai "**har student ko theek 1 comic milti hai**": array ek permutation hai, walk `i → p[i]` use cycles me tod deti hai, aur har cycle ek baar chal sakti hai agar hum khatam kiye gaye rooms ko **mark** karein. Array ke andar hi visited positions ko mark karna chapter "In-place array tricks: the index as a hash, marks, three colours and majority vote" ki technique hai.

Observations:

- **Ek comic `i → p[i]` follow karti hai, har shaam 1 teer.**
- **Students cycles me bant jaate hain,** aur length `L` ki cycle ke har student ka jawab `L` hai.
- **Har student theek 1 cycle ka hai.**
- **Agar hume ek student ki cycle pata hai, to us par ke sabke jawab pata hain.**

### Brute force

Seedha tareeka har comic ko akele follow karta hai.

```
for i = 1 to n:
    holder = p[i], days = 1
    while holder != i:
        holder = p[holder]
        days = days + 1
    print days
```

Ye saaf taur par sahi hai; ye khud kahani hai. Kitna slow hai? Student `i` `L` steps chalta hai, jahan `L` uski cycle ki length hai. Length `L` ki cycle me `L` students hain, to kul `L · L` steps lagte hain. Sabse bura case 1 badi cycle hai jisme saare `n` students hain: `n^2` steps. `n = 10^5` par ye **10^10 steps** hain, aur har step memory me kisi random jagah ki chhalaang hai, jo slow hai. C++ ko bhi 1 second ki limit se kahin zyada chahiye. Hamara `brute.py` yahi idea hai, chhote tests par use hota hai, aur iska C++ version hamare 1-cycle tests par time out hota hai.

### Optimal

Haath wale run se bekaar kaam saaf hai: humne circle `1 → 2 → 3 → 1` ko 3 baar chala, uske har student ke liye ek baar. Use **ek baar** chalo, uski length gino, aur uske saare students ka jawab ek saath likho.

Kaunse students ho chuke, ye jaanne ke liye hume ek mark chahiye. Alag array ki bhi zaroorat nahi: answer array khud kaam karta hai. Sabke liye `ans[i] = 0` se shuru karo. Kyunki har asli jawab kam se kam 1 hai, `ans[i] == 0` ka matlab "abhi nahi hua".

```
ans[1..n] = 0
for i = 1 to n:
    if ans[i] == 0:
        length = 0, j = i
        repeat: j = p[j], length = length + 1   until j == i
        j = i
        while ans[j] == 0: ans[j] = length, j = p[j]
```

Pehla andar wala loop cycle naapta hai. Doosra use phir se chalta hai aur cycle ke har room me length likhta hai. Jab wo phir `i` par pahunchta hai, `ans[i]` ab 0 nahi hai, to wo ruk jaata hai.

Example 1, `p = 2 3 1 5 4`, par chalte hain:

- `i = 1`: `ans[1] = 0`, to nayi cycle. Walk: `j = 2` (length 1), `j = 3` (length 2), `j = 1` (length 3). Waapas 1 par. Rooms 1, 2, 3 me 3 likho.
- `i = 2`: `ans[2] = 3`, pehle ho chuka. Chhodo.
- `i = 3`: `ans[3] = 3`. Chhodo.
- `i = 4`: nayi cycle. Walk: `j = 5` (length 1), `j = 4` (length 2). Rooms 4 aur 5 me 2 likho.
- `i = 5`: chhodo.

Hum `3 3 3 2 2` print karte hain. Har room ko naapne wali walk ne ek baar aur likhne wali walk ne ek baar dekha.

Example 3, `p = 4 6 2 1 5 3`, doosre check ke roop me:

- `i = 1`: walk `4, 1`, length 2. Rooms 1 aur 4 ko 2 milta hai.
- `i = 2`: walk `6, 3, 2`, length 3. Rooms 2, 6 aur 3 ko 3 milta hai.
- `i = 3, 4`: ho chuke. `i = 5`: walk `5`, length 1. Room 5 ko 1 milta hai. `i = 6`: ho chuka.

Hum `2 3 3 2 1 3` print karte hain. Dhyaan do ki `p[5] = 5` wale student ko 1 milta hai: naapne wala loop 1 step karta hai (`j = p[5] = 5`) aur phir dekhta hai ki wo ghar par hai. Isiliye ye "pehle step, phir check" loop hai, "pehle check, phir step" nahi.

**Ye sahi kyun hai?** Har student theek 1 cycle par hai. Pehli baar jab bahari loop kisi cycle ke unmarked student tak pahunchta hai, wo poori cycle naapta hai aur uski length us par ke har student me likhta hai, jo un sabka sahi jawab hai. Uske baad wo saare students marked hain, to cycle phir kabhi nahi chalti. Bahari loop har student tak pahunchta hai, to har student ko jawab milta hai.

Ab lalchaane wale galat mod.

Pehla hai jo hum ginte hain usme off-by-one. Ye ginna natural hai ki "comic ghar aane se pehle kitne doosre students ke paas jaati hai": `1 → 2 → 3 → 1` ke liye ye 2 hai (students 2 aur 3). **Par ye galat jawab deta hai!** Comic ko 3 shaamein chahiye: aakhri hand-off, room 3 se waapas room 1, bhi ek shaam hai. Aur `p[i] = i` ke liye ye ginti 0 hai, jabki comic shaam 1 ke baad waapas hai. Seekh: **teer** gino, beech ke rooms nahi. `L` rooms ki cycle me `L` teer hote hain.

Doosra `t` test cases ke baare me hai. Kaam bachaane ke liye koi size 10^5 ka 1 global answer array rakhta hai aur use kabhi clear nahi karta. Example 1 ke pehle test case me rooms 1 se 5 ko jawab milte hain. Doosre test case me room 1 me abhi bhi purana 3 hai, to wo "ho chuka" dikhta hai, aur program 1 ki jagah 3 print karta hai. Seekh: marks ek test case ke hote hain. Har case ke liye naya array banao, ya use karne se pehle pehli `n` entries clear karo. Ye bug aasaani se chhoot jaata hai, kyunki `t = 1` wala har sample pass hota hai.

> **Note:** Kai test cases ke saath, apne hal ke likhe har array aur counter ki list banao, aur har ek ke liye pucho: "Kya ye is case ke liye fresh hai?" Speed ke liye global arrays theek hain, par sirf tab jab tum use kiya hua hissa reset karo.

**C++: naapne ke liye 1 walk, likhne ke liye 1 walk.**

```cpp
vector<int> ans(n + 1, 0);
for (int i = 1; i <= n; i++) {
    if (ans[i] == 0) {
        int length = 0, j = i;
        do { j = p[j]; length++; } while (j != i);
        j = i;
        while (ans[j] == 0) { ans[j] = length; j = p[j]; }
    }
}
```

Vector `ans` test-case loop ke andar banta hai, to har case ke liye fresh hai. 1-based rooms use karo (`n + 1` size ka `p`) taaki `p[j]` seedha room number ho.

**Java: yahi.**

```java
int[] ans = new int[n + 1];
for (int i = 1; i <= n; i++) {
    if (ans[i] == 0) {
        int length = 0, j = i;
        do { j = p[j]; length++; } while (j != i);
        j = i;
        while (ans[j] == 0) { ans[j] = length; j = p[j]; }
    }
}
```

Java me naya `int[]` poora 0 hota hai, jo theek "nahi hua" wala mark hai. Output ko `StringBuilder` me jodo aur end me ek baar print karo; 10^5 tak numbers ko ek-ek karke `System.out.println` se print karna slow hoga.

## Code likho

Agar cycle wala idea saaf hai, to code chhota hai. Pehle sanity checks:

- Kya answer array (mark) har test case ke liye fresh hai?
- Kya naapne wala loop `j == i` check karne se pehle ek step leta hai, taaki `p[i] = i` 1 de?
- Kya likhne wala loop marked room milne par rukta hai?
- Kya array me rooms 1-based hain, ya tum har jagah `p[i] - 1` convert karte ho?
- Kya output har test case ki 1 line hai, `n` numbers spaces se alag?

[[code-tabs]]

Saare 5 programs jawab cycle-dar-cycle banaate hain, answer array ko visited mark ki tarah use karke, phir har test case apni line par print karte hain. C global arrays use karta hai aur `p` padhte waqt pehle `n` jawab clear karta hai; baaki languages har case ke liye naye arrays banaati hain. Python, Java aur JavaScript poora output pehle banaate hain aur ek baar print karte hain.

## Jaancho aur seekho

Example 1 par code chalaate hain aur dekhte hain ki har cycle ek hi baar kaise chalti hai.

[[visual:comic-dry-run]]

Room 1 se walk rooms 2, 3 aur 1 dekhti hai aur length 3 ki cycle paati hai; room 4 se walk rooms 5 aur 4 dekhti hai aur length 2 paati hai. Doosre test case me 1 room hai jiski cycle length 1 ki hai.

**Time complexity:** har test case ke liye O(n), kul O(n ka jod). Har room par ek naapne wali walk ek baar aur ek likhne wali walk ek baar kadam rakhti hai, aur bahari loop har room ko ek baar dekhta hai. 10^5 rooms ke liye ye lagbhag 3 · 10^5 steps hain, 1 badi cycle par brute force ke 10^10 ke saamne.

**Space complexity:** `p` aur answer array ke liye O(n). Answer array hi mark hai, to extra array nahi chahiye.

Dilchasp observations:

- **"Har kisi ko theek ek milta hai" ka matlab permutation hai,** aur permutation cycles ka ek set hai.
- **Cycle ke saare members jawab share karte hain,** to kaam har cycle ka hai, har member ka nahi.
- **Answer array visited mark ban sakta hai**, kyunki har asli jawab kam se kam 1 hai. Yahi in-place marking trick hai.
- **Fixed points (`p[i] = i`) length 1 ki cycles hain**, aur off-by-one bugs wahin dikhte hain.

Humne kaise test kiya:

- Brute force ne, har comic follow karke, har chhota test check kiya.
- 10^5 students ki 1 badi cycle follow-each version se 10^10 steps karwaati hai.
- Saare fixed points aur saare swaps wale cases "doosron ko gino" bug pakadte hain (1 aur 2 ki jagah jawab 0 aur 1).
- Kai test cases wale cases, aur ek cycle ke baad ek chhota identity case, clear na kiye gaye marks pakadte hain.
- Dono directions ki cycles aur rooms me faili cycles walking code check karti hain.

Aam galtiyan (tool S4 ke chapter "In-place array tricks: the index as a hash, marks, three colours and majority vote" se hai):

- Har student ko akele follow karna: 1 badi cycle par O(n^2).
- Shaamon ki jagah beech ke students ginna (1 kam).
- Test cases ke beech marks clear na karna.
- "Pehle check, phir step" loop jo `p[i] = i` par turant khatam hokar 0 batata hai.
- 0-based aur 1-based rooms mix karna: `p` ko 0-based array me padhna aur phir `p[j]` ko bina 1 ghataaye index ki tarah use karna, jo 1 room aage kood jaata hai aur end se aage ja sakta hai.

Is chapter ke related problems: `equal-ends-donation-boxes` (array ke dono siron se 2 pointers), `three-tents-close` (ek left end jo right end ke peeche chalta hai), aur `calm-tomato-runs` (dino ke pairs par fixed length ki window).

Interview follow-ups:

- **Kitni shaamon baad har comic ek hi saath ghar par hai?** Ye saari cycle lengths ka least common multiple hai. Ye bahut bada ho sakta hai, to contest ise kisi prime ke modulo me poochega, lengths ke prime factors use karke.
- **Permutation ko sort karne wale sabse kam swaps kitne hain?** Length `L` ki har cycle ko `L - 1` swaps chahiye, to jawab `n` minus cycles ki ginti hai.
- **Agar `p` permutation na ho, to 2 students ek room ko de sakte hain?** Tab walk aise loop me ja sakti hai jisme uska start nahi, aur kuch comics kabhi ghar nahi aatin. Structure ek "functional graph" hai: raaste jo cycles me jaate hain. Tab cycle wala hissa alag se dhoondhna padta hai, jaise Floyd ki 2-pointer cycle finding se.
- **Kya O(1) extra memory me kar sakte ho?** Haan, agar `p` badal sakte ho: khatam room ko `p[j]` negative karke mark karo, aur end me signs waapas kar do. Ye usi chapter ki sign-marking trick hai.

**Revision card:** permutation cycles ka set hai; har unmarked `i` ke liye `j = p[j]` chalo jab tak `i` par waapas na aao, `L` gino, poori cycle par `L` likho; answer array hi mark hai; har test case ke liye fresh marks; O(n).

**Jab har kisi ko theek ek milta hai, teer follow karo: array cycles me toot jaata hai, har cycle ek baar chalti hai, aur array ke andar rehne wala mark tumhe use do baar chalne se rokta hai.**
