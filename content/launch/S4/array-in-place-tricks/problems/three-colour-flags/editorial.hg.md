## Samasya

**`n` jhandon ki ek line di hai, jinke rang `0` (kesariya), `1` (safed) aur `2` (hara) hain. Unhe 3 nishaan `low`, `mid` aur `high` se 1 pass me sajao, pehle saare 0s, phir saare 1s, phir saare 2s, statement ke theek kadmon ke hisaab se. Aakhri line print karo aur un swaps ki ginti jinhone line badli.**

```
Input:
7
2 0 1 2 0 1 0

Output:
0 0 0 1 1 2 2
3
```

Line me 3 kesariya, 2 safed aur 2 hare jhande hain, to aakhri line `0 0 0 1 1 2 2` hai. Kadam 5 swaps karte hain, par unme se 2 kisi jagah ko khud se swap karte hain. Sirf 3 swaps 2 alag rangon ko hilaate hain, to hum 3 print karte hain.

## Samasya samjho

Turant code par mat koodo. Aakhri line aasaan aadha hissa hai: 3 rangon ko sort karne ka koi bhi tareeka `0 ... 0 1 ... 1 2 ... 2` deta hai. Doosri line asli sawaal hai. Wo poochti hai ki **yahi procedure** kitne kaam ke swaps karta hai, to hume procedure follow karna padega, koi bhi sort nahi.

Procedure 3 nishaan rakhta hai. Unhe line ke 4 hisson ke beech ki baadh samjho:

```
places 1 .. low-1     : saffron (0), finished
places low .. mid-1   : white (1), finished
places mid .. high    : not looked at yet
places high+1 .. n    : green (2), finished
```

Shuru me `low = mid = 1` aur `high = n`, to pehle 2 hisse aur aakhri hissa khaali hain, aur poori line "abhi dekhi nahi gayi" hai. Har kadam `mid` wala jhanda dekhta hai aur ansune hisse ko 1 jagah chhota karta hai:

- **Rang 0:** iski jagah kesariya hisse ke ant me hai, yaani jagah `low`. Jagah `low` aur `mid` swap karo. Jo jhanda `mid` par jaata hai wo jagah `low` se aaya, jo pehli safed jagah hai, to wo safed hai (ya `low = mid` hone par wahi jhanda). Dono nishaan aage badhte hain.
- **Rang 1:** ye pehle se safed hisse ke ant par hai. Sirf `mid` aage badhta hai.
- **Rang 2:** iski jagah hare hisse se theek pehle hai, yaani jagah `high`. Jagah `mid` aur `high` swap karo, aur `high` ko peeche lao. Jo jhanda `mid` par aata hai wo ansune hisse me tha, to **use abhi tak kisi ne nahi dekha**. Isiliye `mid` rukta hai.

Loop tab khatam hota hai jab `mid > high`: ansuna hissa khaali hai.

Ab ginti ka niyam. Kadam rang 0 aur 2 par hamesha swap "call" karte hain. Ek swap **tabhi ginta hai jab 2 jhandon ke rang alag hon**. Jab `low = mid`, swap ek jagah ka khud se hai. Jab `mid = high`, wahi baat. Jab `high` wala jhanda bhi hara ho, 2 hare jagah badalte hain aur kuch nahi badalta. Inme se koi nahi ginta.

> **Note:** Jab statement ek procedure kadam-dar-kadam define kare aur us procedure se bana koi number maange (swaps, moves, comparisons), to tumhe wahi procedure simulate karna padega. Same aakhri result wala koi doosra algorithm alag ginti de sakta hai.

### Input ke baare me sawaal

- Kitne jhande? **1 se 2 · 10^5 tak.** 1 jhande ki line bhi allowed hai.
- Kaunse rang? **Sirf 0, 1 aur 2.** Koi bhi rang gaayab ho sakta hai; saare jhande 1 rang ke ho sakte hain.
- Kya line jagah 1 se di gayi hai? **Haan,** left se right.

### Output ke baare me sawaal

- Kitne swaps gin sakte hain? **Zyada se zyada `n`.** Har kadam zyada se zyada 1 swap karta hai, aur theek `n` kadam hain (har kadam `mid` ko aage ya `high` ko peeche 1 se hilaata hai, aur dono ke beech ka gap `n` se shuru hota hai). To `int` kaafi hai.
- Kya ginti 0 ho sakti hai? **Haan,** jab line pehle se order me ho, ya saare jhande 1 rang ke hon.
- Kya output unique hai? **Haan.** Kadam tay hain.

Hal ka dhaancha:

```
read the row -> low = 0, mid = 0, high = n-1 -> while mid <= high: look at a[mid], swap/move, count useful swaps -> print row, count
```

Code me hum 0-based indexes use karte hain: statement ki jagah `p` index `p - 1` hai. Niyam nahi badalte.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `2 0 1 2 0 1 0` → `0 0 0 1 1 2 2` aur `3`.

**Kyun ye example?** Isme 3 rang hain, dono tarah ke bekaar swap (kisi jagah ka khud se), aur ek safed jhanda jo `high` se waapas aata hai aur use phir dekhna padta hai. 7 jhande theek 7 kadam dete hain.

**Example 2:** `2 2 2 0` → `0 2 2 2` aur `1`.

**Kyun ye example?** `high` par hara hare se milta hai. Pehla swap kesariya jhande ko aage laata hai. Uske baad 1 hara doosre hare se swap hota hai, aur aakhri hara `mid = high` par khud se swap hota hai. Sirf 1 swap ginta hai.

**Example 3:** `0 0 1 2 2` → `0 0 1 2 2` aur `0`.

**Kyun ye example?** Line pehle se order me hai, par procedure phir bhi 4 swap calls karta hai. Har ek bekaar hai. Jo program har call ginta hai wo 4 print karta hai.

Chalo Example 1 par index 0 se shuru karte hain. Line 0-based indexes ke saath likhte hain, aur `low = 0`, `mid = 0`, `high = 6`.

1. `a[0] = 2`, hara. `a[0]` aur `a[6]` swap: hara aur kesariya alag hain, **ginti 1**. Line `0 0 1 2 0 1 2`, `high = 5`, `mid` 0 par rukta hai.
2. `a[0] = 0`, kesariya. `low = mid = 0`: khud se swap, nahi gina. `low = 1`, `mid = 1`.
3. `a[1] = 0`, kesariya. Phir `low = mid`. `low = 2`, `mid = 2`.
4. `a[2] = 1`, safed. `mid = 3`.
5. `a[3] = 2`, hara. `a[3]` aur `a[5]` swap: hara aur safed, **ginti 2**. Line `0 0 1 1 0 2 2`, `high = 4`.
6. `a[3] = 1`, wahi safed jhanda jo abhi index 5 se aaya. `mid = 4`.
7. `a[4] = 0`, kesariya. `a[2]` aur `a[4]` swap: safed aur kesariya, **ginti 3**. Line `0 0 0 1 1 2 2`, `low = 3`, `mid = 5`.

Ab `mid = 5 > high = 4`, to hum rukte hain. 7 kadam, 5 swap calls, 3 gine gaye.

Observations:

- **Theek `n` kadam hain.** Har kadam ya to `mid` me 1 jodta hai ya `high` me se 1 ghatata hai, aur loop tab rukta hai jab dono cross karte hain.
- **Rang-0 swap theek tab kaam ka hai jab `low < mid`.** Unke beech sirf safed jhande hain, to `a[low]` safed hai aur kesariya se alag hai. Jab `low = mid`, wo wahi jagah hai.
- **Rang-2 swap theek tab kaam ka hai jab `a[high]` hara nahi hai.** `a[high]` ansuna hai: wo 0, 1 ya 2 ho sakta hai. Jab `mid = high`, wo wahi jhanda hai, jo hara hai, to ye niyam "khud se" wala case bhi sambhaal leta hai.
- **Swap calls = 0s ki ginti + 2s ki ginti.** Har 0 aur har 2 ek baar dekha jaata hai, aur har nazar 1 call karti hai. Ye galat ginti hai; sahi ginti isse chhoti hai.

### Brute force

Seedha tareeka hai statement ke kadam copy karna aur ek helper jodna jo 2 jagah swap kare aur sirf alag rang par gine.

```
row[1..n], low = 1, mid = 1, high = n, counted = 0
swap_places(i, j): if row[i] != row[j]: counted += 1; swap
while mid <= high:
    if row[mid] == 0: swap_places(low, mid); low += 1; mid += 1
    elif row[mid] == 1: mid += 1
    else: swap_places(mid, high); high -= 1
print row, counted
```

Yahi hamara `brute.py` hai. Ye definition se sahi hai, kyunki ye code me likha statement hai. Ye kitna dheema hai? Ye O(1) kaam ke `n` kadam karta hai, to 2 · 10^5 kadam. Ye un problems me se hai jahan brute force pehle se tez hai: procedure hi hal hai. Learner jo doosre "brute" ideas pakadta hai wo dheeme nahi, **galat** hain: line sort karna, ya rang ginna, pehli line sahi deta hai aur doosri line ka koi raasta nahi.

Tum soch sakte ho: kya formula se ginti nikaal kar walk chhod sakte hain? Aadha. Calls `c0 + c2` hain, kesariya jhandon plus hare jhandon ki ginti. Bekaar wale jhandon ke order par depend karte hain, is par ki `low = mid` kahan hota hai aur `high` par kya hai. Koi seedha formula nahi, to walk hi imaandaar jawab hai.

> **Note:** Extra-memory version bhi yahan pass hota hai: rang gino, counts se line likho, aur number ke liye kadam ek copy par simulate karo. In-place 3-nishaan walk chapter ka asli point hai, kyunki ye dono kaam 1 pass me O(1) extra space ke saath karta hai, aur interviewer yahi maangta hai.

### Optimal

3-nishaan walk hi optimal hal hai. Chalo pakka karte hain ki har niyam sahi hai, kyunki har ek ka ek lubhaavna galat version hai.

**Rang-0 swap ke baad `mid` kyun badhta hai?** Jo jhanda `mid` par aata hai wo `low` se aaya. `low` se `mid - 1` tak har jagah safed hai, to agar `low < mid` to aane wala jhanda safed hai, jo pehle se apne sahi block me hai; aur agar `low = mid`, to wo wahi kesariya jhanda hai, ab kesariya block ke andar. Dono haalat me dekhne ko kuch naya nahi. Dono nishaan badhte hain.

**Rang-2 swap ke baad `mid` kyun rukta hai?** Jo jhanda `mid` par aata hai wo `high` se aaya, ansune hisse ke andar se. Wo kesariya, safed ya hara ho sakta hai. Agar hum `mid` aage badha dein, to use kabhi nahi dekhenge.

Ye raha pehla galat mod. Learner 3 branches ek jaise likhta hai, "swap, phir `mid` badhao", kyunki ye symmetric lagta hai. Example 1 par ye kareeb bhi pahunchta hai. **Par ye galat jawab deta hai!** `1 2 0` lo. Sahi: index 0 safed, `mid = 1`; index 1 hara, index 2 se swap (kesariya, ginti 1), line `1 0 2`, `high = 1`; index 1 ab kesariya, index 0 se swap (safed, ginti 2), line `0 1 2`. Galat version hare swap ke baad `mid` ko 2 kar deta hai, `mid > high`, aur `1 0 2` ke saath ruk jaata hai. `high` se waapas aaya kesariya jhanda kabhi dekha nahi gaya. Seekh: swap ke baad poochho "jo jhanda abhi aaya, kya use kisi ne dekha hai?"

Doosra galat mod loop ki condition hai. `while (mid < high)` ek doosre ki taraf chalne wale 2 nishaanon ke liye natural lagta hai. Par jab `mid = high`, us jagah par abhi bhi 1 ansuna jhanda hai. `1 0` ke saath loop safed jhanda dekhta hai, `mid` ko 1 karta hai, phir `mid < high` false hai, aur index 1 ka kesariya jhanda kabhi nahi dikhta. Line `1 0` print hoti hai. Loop tab tak chalna chahiye jab tak `mid <= high`.

Teesra galat mod har call ginna hai. Example 3 par procedure 4 baar swap call karta hai aur 0 ginta hai. Ginti ka niyam problem ka hissa hai; comparison `a[low] != a[mid]` (ya `a[mid] != a[high]`) hi poora fix hai.

**Ginti unique aur sahi kyun hai?** Hamara code statement ke theek wahi calls theek usi order me karta hai, kyunki 3 branches uske 3 niyamon se milti hain. Barabar rangon ka swap chhodne se kuch nahi badalta, kyunki line dono tarah same hai, aur ye theek wahi swap hai jise niyam nahi ginta.

**C++: 3-nishaan walk, 0-based.**

```cpp
int low = 0, mid = 0, high = n - 1;
long long swaps = 0;
while (mid <= high) {
    if (a[mid] == 0) {
        if (a[low] != a[mid]) { std::swap(a[low], a[mid]); swaps++; }
        low++;
        mid++;
    } else if (a[mid] == 1) {
        mid++;
    } else {
        if (a[mid] != a[high]) { std::swap(a[mid], a[high]); swaps++; }
        high--;            // mid stays: a[mid] is a new, unseen flag
    }
}
```

Hum `std::swap` poora likhte hain. Ye is chapter ki aadat hai: apne helper ka naam kabhi `swap` mat rakho, aur helper ko wo index chhupaane mat do jisse tum swap karte ho.

**Java: wahi, ek temp variable ke saath.**

```java
int low = 0, mid = 0, high = n - 1;
long swaps = 0;
while (mid <= high) {
    if (a[mid] == 0) {
        if (a[low] != a[mid]) { int t = a[low]; a[low] = a[mid]; a[mid] = t; swaps++; }
        low++;
        mid++;
    } else if (a[mid] == 1) {
        mid++;
    } else {
        if (a[mid] != a[high]) { int t = a[mid]; a[mid] = a[high]; a[high] = t; swaps++; }
        high--;            // mid stays: a[mid] is a new, unseen flag
    }
}
```

Java me array elements ke liye `swap` nahi hai, to hum temp use karte hain. 3 lines har baar same order me likho: pehla bachao, doosra pehle me copy karo, bachaayi value doosre me rakho.

## Code likho

Submit karne se pehle sanity checks:

- Kya `low` aur `mid` 0 se aur `high` `n - 1` se shuru hote hain?
- Kya loop `while (mid <= high)` hai, `<=` ke saath?
- Rang 2 par kya sirf `high` badalta hai?
- Kya swap sirf tab gina jaata hai jab 2 rang alag hon?
- Kya line single spaces ke saath print hoti hai, aur ginti apni alag line par?

[[code-tabs]]

Saare 5 programs 3 nishaanon ke saath line par ek baar chalte hain aur swap sirf tab ginte hain jab rang alag hon. C++ aur C pehli output line ek string me banate hain, kyunki 2 · 10^5 chhote numbers ek-ek karke print karna dheema hai. Java `In` reader se padhta hai aur `StringBuilder` se print karta hai. Python aur JavaScript line ko 1 string me jodte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur 3 nishaanon ko paas aate dekhte hain.

[[visual:three-colour-dry-run]]

Har frame 7 kadmon me se 1 hai. Dekho ki hare kadmon ke baad `mid` wahin rukta hai, aur jab `low = mid` par kesariya khud se milta hai tab `swaps` nahi badalta.

**Time complexity:** O(n). Har kadam `mid` ko aage ya `high` ko peeche karta hai, to theek `n` kadam hain, har ek O(1). Padhna aur print karna bhi O(n) hai.

**Space complexity:** line ke alawa O(1). 3 nishaan aur counter hi saari extra memory hain. Rang gin kar nayi line banana bhi O(n) time hai par O(n) extra space chahiye, aur number ke liye phir bhi walk chahiye.

Dilchasp observations:

- **4 hisse, 3 baadh.** `low`, `mid` aur `high` line ko kesariya, safed, ansune aur hare me baantte hain. Har niyam in 4 hisson ko sach rakhta hai.
- **Sirf hara niyam ek ansuna jhanda andar kheenchta hai.** `mid` ke rukne ki poori wajah yahi hai.
- **`n` kadam, `c0 + c2` calls, kam kaam ke swaps.** 3 numbers alag hain, aur problem teesra maangti hai.
- **`mid <= high` wahi seekh hai jo har window ki seema me:** case `mid = high` zor se bolo, aur poochho ki kya wo jagah abhi bhi ansuni hai.

Humne kaise test kiya:

- Brute force, statement ke kadam 1-based jagahon par shabdashah likhe hue, ne har chhota test check kiya.
- `1 2 0` jaisi lines aur lambi random lines "hare swap ke baad `mid` badhao" ko pakadti hain.
- Jo lines aise kesariya ya safed jhande par khatam hoti hain jo sirf `mid = high` par dikhta hai, wo `mid < high` ko pakadti hain.
- Pehle se order wali lines, saare hare aur saare kesariya wali lines "har call gino" ko pakadti hain: sahi ginti 0 hai, calls bahut.
- Random lines us counting sort ko pakadti hain jo badli jagahon se ginti ka andaaza lagata hai.
- 2 · 10^5 jhandon ki lines speed aur output size check karti hain.

Aam galtiyan:

- Rang-2 swap ke baad `mid` badhana.
- `mid < high` tak loop chalana.
- Har swap call ginna, ya sirf `low != mid` ginna aur bhool jaana ki hara hare se mil sakta hai.
- `high` se swap karna aur swap se pehle `high` badal dena (galat jagah se swap).
- Counting se line banana aur ginti ke liye formula gadhna.

Is chapter ke related problems: `min-swaps-three-colours` (kisi bhi tarah ke sabse kam swaps jo 3 rang sajaayein, alag sawaal aur alag jawab), `majority-vote-candidate` (ek aur one-pass, O(1)-space walk chhote state ke saath), aur `mark-visited-rooms` (array ke andar hi marking).

Interview follow-ups:

- **Agar sirf 2 rang hon?** 2 nishaan use karo: 0s ko `low` se pehle rakho, `i` chalao, aur har 0 ko `low` par swap karo. Ye quicksort ka partition step hai.
- **Agar `k` rang hon?** O(n + k) me counting sort sabse aasaan hai. In place, tum pivot rang ke saath 3-way partition baar-baar chala sakte ho, ya counts ke saath cyclic placement.
- **Kya walk stable hai?** Nahi. Same rang ke jhandon ka order badal sakta hai. Agar har jhande par label ho, to labels mil-jul jaate hain. Stability ke liye O(n) extra space ya zyada time chahiye.
- **Ye kahan use hota hai?** Pivot ke around 3-way partition (chhota, barabar, bada) quicksort ko tez banata hai jab bahut saari barabar keys hon.
- **Kya kam swaps me kar sakte ho?** Haan, 3 rang sajaane ke sabse kam swaps ek alag, zyada samajhdaar ginti hai; `min-swaps-three-colours` dekho.

**Revision card:** 0: `a[low]`, `a[mid]` swap, phir `low++`, `mid++`. 1: `mid++`. 2: `a[mid]`, `a[high]` swap, phir sirf `high--`. Loop jab tak `mid <= high`. Swap line tabhi badalta hai jab 2 rang alag hon. O(n) time, O(1) space.

**Pehle 4 hisse aur 3 baadh banao; phir har niyam, ye bhi ki hare swap ke baad `mid` kyun rukta hai, "kisi jhande ko ansuna mat chhodo" se nikalta hai.**
