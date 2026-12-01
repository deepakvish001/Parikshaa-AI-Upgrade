## Samasya

**`n` kamre diye hain jahan kamre `r` ki parchi ek kamra `note[r]` (1 se `n`) batati hai. Kamre 1 se shuru karo aur parchi ke bataaye kamre me chalte raho. Jab kisi aise kamre me pahuncho jahan pehle ja chuke ho, ruk jao. Print karo ki kitne alag kamron me gaye aur wo pehla kamra jahan doosri baar pahunche.**

```
Input:
7
4 6 3 2 1 7 4

Output:
5 4
```

Kamre 1 ki parchi 4 kehti hai, kamre 4 ki 2, kamre 2 ki 6, kamre 6 ki 7, aur kamre 7 ki 4. Kamra 4 pehle visit ho chuka tha, to walk wahin rukti hai. Visited kamre 1, 4, 2, 6 aur 7 hain: 5 kamre. Pehla dohraav kamra 4 hai.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki is walk ka hamesha kaisa shape hota hai.

Har kamre me **theek 1 parchi** hai, to har kamre se theek 1 agla kamra hai. Kamre 1 se shuru karo aur chalte raho. Sirf `n` kamre hain, to zyada se zyada `n` moves ke baad hum `n + 1` kamra-visits dekh chuke hote hain, aur pigeonhole idea se koi kamra do baar aana hi chahiye. To **walk hamesha rukti hai, zyada se zyada `n` naye kamron ke baad.**

Walk dikhti kaisi hai? Ye naye kamron ki ek "tail" par chalti hai, phir ek loop me ghusti hai aur ek dekhe hue kamre par waapas aati hai. Pehla dohraaya kamra **wahi hai jahan tail loop se milti hai**. Example 1 me tail sirf kamra 1 hai, aur loop 4 → 2 → 6 → 7 → 4 hai. Agar kamre 1 ki parchi seedha kamre 1 me waapas le jaaye, to koi tail nahi aur dohraav kamra 1 hai. Banao to walk Greek letter rho jaisi dikhti hai: ek line jo gole me khatam hoti hai.

Wo details jo output tay karti hain:

- **Kamra 1 shuru se visited gina jaata hai.**
- **Dohraaya kamra phir se nahi gina jaata.** Ginti **alag** kamron ki hai.
- **Parchi apna hi kamra bata sakti hai.** Tab walk jaise hi us kamre me doosri baar pahunche ruk jaati hai, jo theek agla move hai.
- **Kuch kamre kabhi visit nahi hote.** Example 1 me kamre 3 aur 5 tak kabhi nahi pahunchte. Unki parchiyon se fark nahi padta.

Pehla dohraav theek tail aur loop ka milan bindu kyun hai? Maan lo pehla dohraaya kamra `x` hai. `x` tak doosri baar pahunchne se pehle walk ne sirf naye kamre dekhe, to `x` ke pehle visit se doosre visit tak sab kuch 1 loop hai jo `x` par shuru aur khatam hota hai. `x` ke pehle visit se pehle ke kamre tail banate hain. Tail ka koi kamra phir kabhi visit nahi hota, kyunki `x` ke baad walk sirf loop me ghoomti hai. To ginti "tail ke kamre" plus "loop ke kamre" hai, aur Example 1 me wo 1 + 4 = 5 hai.

> **Note:** "Har cheez theek 1 cheez ki taraf point karti hai" ek pattern hai jise dekhte hi pehchaanna chahiye. Kisi bhi shuruaat se pointers follow karne par hamesha pehle tail aur phir loop milta hai. Yahi shape "find the duplicate number" aur linked list cycle sawaalon me aata hai.

### Input ke baare me sawaal

- Kitne kamre? **1 se 10^5 tak.**
- Parchi kya ho sakti hai? **1 se `n` tak koi bhi kamra,** apna kamra bhi. To har parchi **positive** hai. Ye baat yaad rakho; yahi trick ki chaabi hai.
- Kya 2 parchiyan kabhi same kamra batati hain? **Haan, aksar.** Isi tarah walk khud se milti hai.

### Output ke baare me sawaal

- Ginti kitni badi ho sakti hai? **1 se `n` tak.**
- Kya jawab unique hai? **Haan.** Walk parchiyon se tay hai.
- Agar kamra 1 khud ko bataye? **`1 1` print karo.**

Hal ka dhaancha:

```
r = 1 -> while r is not visited: mark r, count it, r = note[r] -> print count and r
```

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** parchiyan `4 6 3 2 1 7 4` → `5 4`.

**Kyun ye example?** Isme ek tail (kamra 1) aur ek loop hai jisme kamra 1 nahi, to dohraav shuruaati kamra nahi hai. Kamre 3 aur 5 kabhi visit nahi hote, jo dikhata hai ki ginti seedha `n` nahi hai.

**Example 2:** parchiyan `1 3 2` → `1 1`.

**Kyun ye example?** Kamre 1 ki parchi kamra 1 batati hai. Walk 1 move ke baad rukti hai. Ye sabse chhota sambhav jawab hai aur us program ko pakadta hai jo dohraav ko ginta hai.

**Example 3:** parchiyan `2 3 4 1` → `4 1`.

**Kyun ye example?** Walk har kamra visit karti hai aur kamre 1 par waapas aati hai. Ginti sabse badi sambhav, `n`, hai, aur dohraav shuruaat hai.

Chalo Example 1 par index 0 se shuru karte hain. Parchiyan array `a[1..7] = 4 6 3 2 1 7 4` me rakhte hain (index 0 use nahi hota), aur visited kamron ki ek list.

- Kamra 1: naya. Visited {1}, ginti 1. Parchi 4 kehti hai.
- Kamra 4: naya. Visited {1, 4}, ginti 2. Parchi 2 kehti hai.
- Kamra 2: naya. Ginti 3. Parchi 6 kehti hai.
- Kamra 6: naya. Ginti 4. Parchi 7 kehti hai.
- Kamra 7: naya. Ginti 5. Parchi 4 kehti hai.
- Kamra 4: **pehle se visited.** Ruko. `5 4` print karo.

Observations:

- **Har kamre ke liye 1 bit chahiye:** visited ya nahi.
- **Rukne se pehle har kamre me zyada se zyada ek baar ghusna hota hai,** to walk zyada se zyada `n + 1` kadam leti hai.
- **Hum wo kamra print karte hain jahan rukte hain,** wo nahi jahan se ruke.
- **Ginti sirf naye kamron par badhti hai.**

### Brute force

Bahut se learners pehla idea ye likhte hain ki visited kamre ek seedhi list me rakho aur har kadam par poochho "kya `r` list me hai?".

```
order = []
r = 1
while r not in order:
    order.append(r)
    r = note[r]
print len(order), r
```

Ye sahi hai. Par `r not in order` poori list scan karta hai, to kadam `k` me `k` comparisons lagte hain. `n` kamron ki walk me ye lagbhag `n^2 / 2` comparisons hain, **`n = 10^5` ke liye 5 · 10^9**. Limit ke liye ye bahut dheema hai.

Fix hai "visited?" ka jawab O(1) me dena: ek **boolean array** `seen[1..n]`, ya hash set. Har kadam O(1), poori walk O(n), aur ye hamare saare tests pass karta hai. Hamara `brute.py` set use karta hai, kyunki wo chhota aur saaf sahi hai.

> **Note:** Extra `seen` array yahan pass hota hai, aur contest me wahi safe choice hai. Is chapter ka point, aur interview ka pasandeeda follow-up, ye hai: "kya tum ise extra array **ke bina** kar sakte ho?" Jab values me ek khaali bit ho, jaise hamesha positive rehne wala sign, to array khud ko mark kar sakta hai.

### Optimal

Har parchi 1 aur `n` ke beech hai, to har parchi positive hai. `a[r]` ka **sign** koi jaankari nahi rakhta. Hum use kamre `r` ke `seen` bit ki tarah use kar sakte hain:

- `a[r] > 0`: kamra `r` visit nahi hua;
- `a[r] < 0`: kamra `r` visit ho chuka, aur `abs(a[r])` ab bhi uski parchi hai.

Walk ye ban jaati hai:

```
r = 1, count = 0
while a[r] > 0:          // room r is new
    a[r] = -a[r]         // mark it
    count += 1
    r = abs(a[r])        // follow its note; it is negative now
print count, r
```

Chalo Example 1 chalaate hain. `a[1..7] = 4 6 3 2 1 7 4`.

- `r = 1`, `a[1] = 4 > 0`. Mark: `a[1] = -4`. Ginti 1. `r = abs(-4) = 4`.
- `a[4] = 2 > 0`. `a[4] = -2`. Ginti 2. `r = 2`.
- `a[2] = 6 > 0`. `a[2] = -6`. Ginti 3. `r = 6`.
- `a[6] = 7 > 0`. `a[6] = -7`. Ginti 4. `r = 7`.
- `a[7] = 4 > 0`. `a[7] = -4`. Ginti 5. `r = 4`.
- `a[4] = -2 < 0`. Kamra 4 visited hai. Ruko: `5 4` print karo.

Array ab `-4 -6 3 -2 1 -7 -4` padhta hai. Minus sign wale kamre theek visited wale hain. Kamre 3 aur 5 ki parchiyan ab bhi positive hain.

2 chhote examples me se har ek 1 line leta hai. Example 2, `a[1..3] = 1 3 2`: `a[1] = 1 > 0`, use -1 mark karo, ginti 1, `r = abs(-1) = 1`; ab `a[1] = -1 < 0`, ruko aur `1 1` print karo. Loop body ek baar chali, aur dohraav shuruaat hai. Example 3, `a[1..4] = 2 3 4 1`: kamre 1, 2, 3 aur 4 baari-baari mark hote hain, ginti 4, aur kamre 4 ki parchi kamre 1 le jaati hai, jiski parchi pehle se -2 hai. `4 1` print karo. Har parchi negative hokar khatam hui, jo nishaani hai ki walk ne saare kamre dhake.

**Ye sahi kyun hai?** Loop ek niyam sach rakhta hai: kamre ki parchi theek tab negative hai jab walk us kamre ko chhod chuki ho. Hum loop body me sirf positive parchi wale kamre, yaani naye kamre, ke liye ghuste hain, to `count` sirf naye kamre ginta hai. Hum pehle negative parchi wale kamre par loop chhodte hain, jo wahi pehla kamra hai jahan hum doosri baar pahunchte hain. Kyunki walk `n + 1` kadmon me dohraani hi hai, loop hamesha khatam hota hai.

Ab lubhaavne galat mod.

Pehla hai **`abs` bhoolna**. `a[r] = -a[r]` ke baad learner `r = a[r]` likhta hai. Wo `r` negative hai. **Par ye galat jawab deta hai!** Aur bura, ye crash karta hai: Java me `a[-4]` `ArrayIndexOutOfBoundsException` phenkta hai (runtime error); C++ me `a[-4]` array ke bahar ki memory padhta hai, jo undefined behaviour hai aur kachra print kar sakta hai ya crash. Seekh: jab tum kisi value ke andar mark rakhte ho, to us value ka **har** read pehle mark hataaye. Doosra tareeka hai mark karne se pehle parchi padhna (`int nxt = a[r]; a[r] = -a[r]; r = nxt;`), par jaise hi tum koi aur marked cell padhte ho, `abs` ki aadat phir chahiye.

Doosra hai **dohraav ko ginna**. "1 jodo, phir check karo" wala loop dohraaye kamre ko aise ginta hai jaise wo naya ho. Example 2 par ye `1 1` ki jagah `2 1` print karta hai. Sirf "naya kamra" branch ke andar gino.

Teesra hai **1 kadam pehle rukna**. Learner agle kamre ka mark jhaank kar dekhta hai aur negative hone par ruk jaata hai, phir **current** kamra print karta hai: Example 1 par ye `5 7` print karta hai, aakhri naya kamra. Dohraav wo kamra hai jisme hum **ghuste** hain, to move ke baad wala kamra print karo.

Chautha hai **0-based aur 1-based kamre milaana**. Agar tum parchiyan `a[0..n-1]` me padho aur index 0 (yaani kamra 1) se shuru karo, to har parchi ko index ki tarah use karne se pehle `note - 1` banana padega. `- 1` bhoolo to walk galat kamron me jaati hai, aur `n` ke barabar parchi `a[n]` padhti hai, ant se 1 jagah aage. Ek unused `a[0]` ke saath `a[1..n]` rakhne se code statement se milta hai.

> **Note:** Sign se marking input ko kharab kar deti hai. Agar array phir chahiye, to ant me `a[i] = abs(a[i])` ke 1 pass se use waapas laao. Interview me ye zor se bolo; isse dikhta hai ki tum trick ki keemat jaante ho.

**C++: sign marking, 1-based kamre.**

```cpp
vector<int> a(n + 1, 0);
for (int r = 1; r <= n; r++) cin >> a[r];
int r = 1, count = 0;
while (a[r] > 0) {
    int cur = r;
    a[cur] = -a[cur];   // mark room cur as visited
    count++;
    r = abs(a[cur]);    // the note is negative now
}
cout << count << " " << r << "\n";
```

`int` par `abs` `<cstdlib>` se aata hai, jo `<bits/stdc++.h>` include karta hai. Apne kisi variable ya function ka naam `abs` mat rakho.

**Java: wahi, `Math.abs` ke saath.**

```java
int[] a = new int[n + 1];
for (int r = 1; r <= n; r++) a[r] = in.nextInt();
int r = 1, count = 0;
while (a[r] > 0) {
    int cur = r;
    a[cur] = -a[cur];   // mark room cur as visited
    count++;
    r = Math.abs(a[cur]); // the note is negative now
}
System.out.println(count + " " + r);
```

Parchiyan zyada se zyada 10^5 hain, to unhe negative karna kabhi `int` overflow nahi karta.

## Code likho

Submit karne se pehle sanity checks:

- Kya array 1-based hai, taaki `a[r]` kamre `r` ki parchi ho?
- Kya loop us kamre ka mark test karta hai jisme tum **ho**?
- Kya `count` sirf naye kamron ke liye badhta hai?
- Kya mark karne ke baad tum parchi `abs` se padhte ho?
- Kya tum wo kamra print karte ho jis **par** ruke?

[[code-tabs]]

Saare 5 programs parchiyan 1-based rakhte hain, kamra mark karne ke liye sign palat-te hain, parchi ka `abs` follow karte hain, aur pehli negative parchi par rukte hain. Java `In` reader se padhta hai; JavaScript parchiyon ke liye `Int32Array` use karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur minus signs ko walk ke saath failte dekhte hain.

[[visual:visited-rooms-dry-run]]

5 parchiyan negative hoti hain, har naye kamre ki 1. Chhathi nazar kamre 4 ki parchi pehle se negative paati hai, aur walk wahin rukti hai.

**Time complexity:** O(n). Har naya kamra ek baar mark hota hai, aur walk zyada se zyada `n + 1` nazar daalti hai. Input padhna bhi O(n) hai.

**Space complexity:** input array ke alawa O(1). `seen` array version O(n) extra hai; list version O(n) extra aur O(n^2) time hai.

Dilchasp observations:

- **Har kamre se 1 parchi matlab pehle tail, phir loop.** Pehla dohraav wahan hai jahan tail loop se judti hai.
- **Sign ek khaali bit hai** jab bhi pata ho ki har value positive hai.
- **Mark karo, phir `abs` se padho.** Marked value ka har read mark ko undo kare.
- **Ginti tail ki lambaai plus loop ki lambaai hai.** Example 1 me tail me 1 kamra hai aur loop me 4.

Humne kaise test kiya:

- Brute force, alag set ke saath, ne har chhota test check kiya.
- Jin tests me kamra 1 khud ko batata hai, ya dohraav kamra 1 hai, wo us ginti ko pakadte hain jisme dohraav shaamil hai.
- Lambi tail se loop me jaane wale tests, jahan dohraav na kamra 1 hai na aakhri naya kamra, "1 kadam pehle rukna" pakadte hain.
- Har test Java me bhoole hue `abs` ko crash karwata hai, kyunki kamra 1 hamesha pehle mark hota hai.
- Jin tests me koi parchi `n` ke barabar hai, wo 0-based index wali chook pakadte hain.
- 10^5 kamron wale tests, har kamre se guzarti walk ke saath, speed check karte hain.

Wo edge cases jo tests jaan-boojh kar cover karte hain: `n = 1` (akeli parchi kamra 1 hi bataayegi), walk ke beech apna hi kamra batane wali parchi, har parchi kamra 1 batati hui, har parchi kamra `n` batati hui, saare `n` kamron se guzarti walk jo aakhri kamre par khatam ho, aur saare kamron se guzarti walk jo kamre 1 par lautti hai.

Aam galtiyan:

- Mark karne ke baad bina `abs` ke `r = a[r]`.
- Dohraaye kamre ko ginna.
- Dohraav se pehle wala kamra print karna.
- Kamre 0 se shuru karna, ya parchiyon ko bina `- 1` ke 0-based index ki tarah use karna.
- Sign se marking jab values pehle se 0 ya negative ho sakti hon (tab sign khaali nahi; offset ya `seen` array use karo).

Is chapter ke related problems: `duplicate-by-cycle-walk` (wahi "tail aur loop" walk, 2 pointers se aur bina kisi mark ke), `three-colour-flags` (3 indexes ke saath in-place kaam), aur `majority-vote-candidate` (ek counter ke saath O(1) extra space).

Interview follow-ups:

- **Agar array badalne ki ijaazat na ho?** Floyd ki cycle walk use karo: ek dheema pointer har kadam 1 parchi chalta hai, tez wala 2. Wo loop ke andar milte hain; phir kamre 1 se ek pointer aur milan wale kamre se ek pointer, dono 1 kadam chalte hue, theek pehle dohraav par milte hain. Phir bhi O(n) time aur O(1) space, aur array ko koi haath nahi lagata.
- **Loop kitna lamba hai?** Jab dohraav kamra `x` pata ho, `x` se chalo jab tak waapas na aao aur kadam gino. Yahan tail ki lambaai phir `count - loop` hai.
- **Agar values 0 ho sakti hon?** Tab `-0` 0 hai aur sign khaali bit nahi. Uski jagah offset use karo: mark ke liye `n + 1` jodo, aur parchi `a[r] % (n + 1)` se padho, zaroorat ho to 64-bit type me.
- **Agar har kamre se shuru karna ho?** Kamron ko us walk ke number se mark karo jisne unhe visit kiya; jo walk kisi pehle ki walk se marked kamre se mile wo jaldi ruk sakti hai. Isi tarah "functional graph" me loops gine jaate hain.

**Revision card:** parchiyan 1..n hain, to sign khaali hai. `while (a[r] > 0) { a[r] = -a[r]; count++; r = abs(a[r]); }` phir `count r` print karo. Dohraav mat gino, `abs` se padho, zaroorat ho to waapas laao. O(n) time, O(1) space.

**Jab har value positive ho, uska sign ek muft seen-bit hai: chalte hue mark karo, `abs` ke through padho, aur pehle minus sign par ruko jisme tum ghuste ho.**
