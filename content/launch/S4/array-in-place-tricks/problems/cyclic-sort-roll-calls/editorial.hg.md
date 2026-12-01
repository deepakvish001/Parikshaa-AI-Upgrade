## Samasya

**`n` desks diye hain jin par roll numbers 1 se `n` kisi order me hain. Shankar ki routine se, ek baar me 2 sheets swap karke, har sheet ko uski apni desk par rakho, phir desks 1 se `n` ke rolls aur swaps ki ginti print karo.**

```
Input:
6
3 6 1 5 2 4

Output:
1 2 3 4 5 6
4
```

Desk 1 par roll 3 hai, to wo desk 3 se adla-badli karti hai aur roll 1 paati hai. Desk 2 par roll 6 hai, aur roll 2 paane se pehle use 3 adla-badli chahiye (desks 6, 4 aur 5 ke saath). Uske baad har desk sahi hai. Ye 1 + 3 = 4 swaps hain.

## Samasya samjho

Turant code par mat koodo. Abhi ek jaldi, systematic padhaai baad ke galat program se bachaati hai.

Statement dheere padho aur key hisse mark karo:

- Input ek **permutation** hai: 1 se `n` tak ke numbers, har ek theek ek baar. Koi roll gayab nahi aur koi roll repeat nahi.
- Roll `r` wali sheet **desk `r` ki hai**. 0-based array me wo **index `r - 1`** hai. Value hi uska ghar batati hai. Is chapter ki poori baat yahi hai: **index hash ki tarah kaam karta hai**.
- Routine **tay** hai: ek desk par ruko aur swap karte raho jab tak desk par uska apna roll na aa jaaye, phir aage chalo.
- Hum **2 lines** print karte hain: aakhri rolls, phir swaps ki ginti.

Pehli line ek trick jaisi lagti hai. Routine ke baad har desk `d` par roll `d` hota hai, to pehli line hamesha `1 2 ... n` hai. Ise bina kuch sort kiye bhi print kar sakte ho. Par hum phir bhi swaps karte hain, kyunki doosri line, ginti, asli sawaal hai, aur swaps hi use ginne ka tareeka hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> for each desk: while it holds a wrong roll, swap that roll home and count -> print a and the count
```

> **Note:** Interview me loop likhne se pehle zor se bolo ki value tumhe kya batati hai. Yahan "roll `r` index `r - 1` par rehta hai" key hai. Ek baar ye bol diya, to hal lagbhag khud likh jaata hai.

### Input ke baare me sawaal

- Kitni desks? **1 se 10^5 tak.**
- Kya koi roll gayab ya repeat ho sakta hai? **Nahi.** Ye 1 se `n` ka permutation hai.
- Kya koi roll 0 ya `n` se bada ho sakta hai? **Nahi.** Har roll 1 se `n` tak hai, to `r - 1` hamesha valid index hai.
- Kya sheets pehle se order me ho sakti hain? **Haan.** Tab jawab 0 swaps hai.

### Output ke baare me sawaal

- Kya pehli line kabhi `1 2 ... n` se alag hoti hai? **Nahi.** Routine hamesha har sheet ko ghar pahuncha kar khatam hoti hai.
- Ginti kitni badi ho sakti hai? **Zyada se zyada `n - 1`.** Hum dekhenge kyun: har swap kam se kam 1 sheet ko hamesha ke liye theek karta hai, aur aakhri sheet muft me theek ho jaati hai.
- Kya ginti unique hai? **Haan.** Routine tay hai, aur uski ginti sabse kam mumkin bhi hai.

Chhote sawaal, par har ek code ko shape deta hai. "Permutation" ka matlab hai `r - 1` hamesha safe index hai. "Zyada se zyada `n - 1` swaps" ka matlab hai loop tez hai.

Ab task samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `3 6 1 5 2 4` → `1 2 3 4 5 6`, phir `4`.

**Kyun ye example?** Isme jagah se hati sheets ke 2 alag groups hain: desks 1 aur 3 aapas me adla-badli karti hain, aur desks 2, 6, 4 aur 5 ek lambi chain banati hain. Ye itna chhota hai ki dimaag me ho jaaye, aur dikhata hai ki ginti in groups par tikti hai.

**Example 2:** `1 2 3 4` → `1 2 3 4`, phir `0`.

**Kyun ye example?** Kuch bhi jagah se hata nahi hai. Routine sirf chalti hai. Jo program swaps ki jagah loop ke kadam ginta hai wo yahan 4 print karta hai.

**Example 3:** `5 4 3 2 1` → `1 2 3 4 5`, phir `2`.

**Kyun ye example?** Ye sabse ulta-pulta row lagta hai, par isme sirf 2 swaps lagte hain: desk 1 desk 5 ke saath, aur desk 2 desk 4 ke saath. Desk 3 pehle se sahi hai. "Hamesha `n - 1` swaps" ka andaaza 4 print karta hai.

Chalo Example 1 par index 0 se shuru karte hain aur routine haath se chalate hain. Array `a = [3, 6, 1, 5, 2, 4]` hai, aur desk `d` index `d - 1` hai.

- Index 0 (desk 1) par 3 hai. Roll 3 index 2 par rehta hai. `a[0]` aur `a[2]` swap karo: `[1, 6, 3, 5, 2, 4]`. Swaps: 1.
- Index 0 par ab 1 hai, uska apna roll. Aage chalo.
- Index 1 (desk 2) par 6 hai. Roll 6 index 5 par rehta hai. `a[1]` aur `a[5]` swap karo: `[1, 4, 3, 5, 2, 6]`. Swaps: 2.
- Index 1 par 4 hai. Roll 4 index 3 par rehta hai. Swap: `[1, 5, 3, 4, 2, 6]`. Swaps: 3.
- Index 1 par 5 hai. Roll 5 index 4 par rehta hai. Swap: `[1, 2, 3, 4, 5, 6]`. Swaps: 4.
- Index 1 par 2 hai, uska apna roll. Aage chalo. Indexes 2 se 5 sab par unke apne rolls hain, to hum aakhir tak chal dete hain.

Jawab 4 swaps hai, jaise sample me.

Dekho har swap ne kya kiya. **Har swap ne 1 sheet ko uski apni desk par bheja, aur wo sheet phir kabhi nahi hili.** Roll 3 index 2 par gaya aur wahin raha. Roll 6 index 5 par gaya aur wahin raha. Yahi key baat hai.

Observations:

- **Value hi address hai.** Roll `r` index `r - 1` par jaata hai. Sheet kahan ki hai, ye jaanne ke liye koi search nahi chahiye.
- **Har swap kam se kam 1 sheet ko hamesha ke liye theek karta hai.** Swap ke baad, jo sheet humne bheji wo apni desk par baithi hai, aur routine kabhi us desk ko nahi chhoota jis par pehle se uska apna roll hai.
- **To zyada se zyada `n - 1` swaps hain.** Jab `n - 1` sheets ghar par hain, aakhri ke liye sirf 1 desk bachti hai, uski apni.
- **Sheets cycles banati hain.** Desk 1 par 3 hai aur desk 3 par 1: 2 desks ki cycle. Desk 2 par 6, desk 6 par 4, desk 4 par 5, desk 5 par 2: 4 desks ki cycle. `L` desks ki cycle ko `L - 1` swaps chahiye, kyunki uska aakhri swap 2 sheets ko ek saath ghar pahunchata hai.
- **Ginti `n - (number of cycles)` hai.** Example 1 me ye `6 - 2 = 4` hai. Jis desk par pehle se uska apna roll hai wo 1 desk ki cycle hai aur 0 ki padti hai.

### Brute force

Sabse seedha tareeka value ko address ki tarah use nahi karta. Har desk ke liye baari-baari, line me wo sheet dhoondho jo wahan ki hai, aur use swap karke laao.

```
swaps = 0
for d = 1 to n:
    if a[d] != d:
        p = position of roll d   (scan the row)
        swap a[d] and a[p]
        swaps = swaps + 1
print a, swaps
```

Ye sahi hai. Har swap roll `d` ko hamesha ke liye desk `d` par rakhta hai, aur jis desk par pehle se uska apna roll hai uski koi keemat nahi. Asal me ye Shankar ki routine jitni hi ginti deta hai, `n` minus cycles ki ginti: har swap 1 sheet ko uski cycle se alag karta hai.

Ye kitna slow hai? Roll `d` ki search `n - d + 1` desks tak dekhti hai. Saari desks par ye lagbhag `n^2 / 2` checks hain. `n = 10^5` ke liye ye **5 · 10^9 checks** hain. C++ me bhi ye kai seconds hain, aur limit 1 second hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Brute force "roll `d` kahan hai?" baar-baar dhoondhta hai. Jab bhi tum kuch aisa dhoondh rahe ho jo data seedhe bata sakta hai, search chhodne ka raasta dekho. Yahan value khud batati hai ki wo kahan ki hai.

### Optimal

Sawaal ulat do. "Desk `d` par kaunsi sheet aati hai?" poochhne ki jagah poochho "mere haath wali sheet kahan ki hai?". Jawab muft hai: index `r - 1`.

To hum index `i` par khade hote hain aur `r = a[i]` dekhte hain:

- Agar `r == i + 1`, ye desk ho gayi. `i + 1` par jao.
- Warna, `a[i]` ko `a[r - 1]` se swap karo. Roll `r` ab ghar par hai. Index `i` par ek nayi sheet aa gayi, to hum `i` par hi **rukte** hain aur phir dekhte hain.

```
swaps = 0, i = 0
while i < n:
    r = a[i]
    if r != i + 1:
        j = r - 1          // the target index, computed first
        swap a[i] and a[j]
        swaps = swaps + 1
    else:
        i = i + 1
print a, swaps
```

Ise **cyclic sort** kehte hain. Ye 1 se `n` ke permutation ko in place sort karta hai, O(1) extra memory ke saath.

**While loop jaldi kyun khatam hota hai?** Isme 2 tarah ke turns hain. Chalne wala turn `i` badhata hai, aur ye theek `n` baar hota hai. Swap wala turn 1 sheet ko hamesha ke liye theek karta hai, aur ye zyada se zyada `n - 1` baar hota hai. To loop kul milakar zyada se zyada `2n - 1` turns chalta hai, chahe wo kabhi-kabhi kisi desk par "rukta" hai. Ye O(n) hai.

**Ginti sabse kam kyun hai?** Cycles ko phir dekho. 2 sheets ka swap cycles ki ginti zyada se zyada 1 badha sakta hai: ya to 1 cycle ko 2 me todta hai, ya 2 cycles ko 1 me jodta hai. Sorted row me `n` cycles hain (har desk apni cycle hai). Agar row `c` cycles se shuru hota hai, to `n` cycles tak pahunchne ke liye kisi bhi tareeke ko kam se kam `n - c` swaps chahiye. Shankar ki routine theek `n - c` use karti hai, kyunki uska har swap 1 theek sheet ko alag karta hai. To koi tareeka isse behtar nahi kar sakta.

Ab lalchaane wale galat raaste.

Pehla hai **swap order ka jaal**. Bahut log swap haath se aise likhte hain:

```
tmp = a[i]
a[i] = a[a[i] - 1]
a[a[i] - 1] = tmp
```

Ye theek lagta hai. **Lekin ye galat jawab deta hai!** Doosri line par `a[i]` badal jaata hai. Teesri line par `a[i] - 1` **phir se** padha jaata hai, aur ab wo kisi aur desk ki taraf ishaara karta hai. Example 1 par index 0 par aazmao: `tmp = 3`, phir `a[0] = a[2] = 1`, phir `a[a[0] - 1]` `a[0]` hai, to `a[0] = 3` phir se. Kuch nahi hila, aur while loop hamesha ghoomta rehta hai. Seekh: **target index ek baar, apne alag variable me, nikaalo, kuch bhi badalne se pehle**. C++ me `swap(a[i], a[a[i] - 1])` sanyog se kaam karta hai, kyunki swap shuru hone se pehle dono jagah mil jaati hain, par alag `j` ise har bhasha me saaf aur safe banata hai.

Doosra galat raasta galat cheez ginna hai. While loop ke upar rakha counter chalne wale turns bhi ginta hai, to `swaps + n` print karta hai. Example 2 par ye 0 ki jagah 4 hai. `swaps++` sirf swap wali branch ke andar rakho.

Teesra galat raasta ek andaaza hai. "`n` items sort karne me `n - 1` swaps lagte hain" sirf sabse bura case hai, 1 badi cycle. Example 2 ko 0 chahiye aur Example 3 ko 2. Ginti ka andaaza mat lagao; routine ko use banane do.

> **Note:** Jo while loop kabhi-kabhi `i` aage nahi badhata, wo tabhi safe hai jab har aisa turn asli progress kare. Yahan har aisa turn ek sheet theek karta hai. Jab bhi aisa loop likho, progress ko zor se naam do; agar nahi de sakte, to loop shayad kabhi khatam na ho.

**C++: cyclic sort, target index pehle nikaal kar.**

```cpp
int swaps = 0;
int i = 0;
while (i < n) {
    int r = a[i];
    if (r != i + 1) {
        int j = r - 1;       // where roll r belongs
        swap(a[i], a[j]);
        swaps++;
    } else {
        i++;
    }
}
```

Ginti zyada se zyada `n - 1 < 10^5` hai, to `int` kaafi hai. `a` ko spaces ke saath print karo, phir agli line par `swaps`.

**Java: wahi, swap ke liye temp ke saath.**

```java
int swaps = 0;
int i = 0;
while (i < n) {
    int r = a[i];
    if (r != i + 1) {
        int j = r - 1;       // where roll r belongs
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
        swaps++;
    } else {
        i++;
    }
}
```

Java me array cells ke liye `swap` nahi hai, to temp chahiye. Kyunki `j` swap se pehle nikaal liya gaya tha, 3 lines ka order safe hai. Pehli line `StringBuilder` me banao, kyunki 10^5 numbers ek-ek karke print karna slow hai.

## Code likho

Agar haath wala run aur pseudocode saaf hai, to ye hissa chhota hai. Ye blank-file problem hai, to reading, loop aur printing tum khud likhte ho. Pehle sanity checks:

- Kya tum `n` padhte ho, phir theek `n` numbers?
- Kya target index `j = r - 1` kisi bhi cell ke badalne se pehle nikaala gaya hai?
- Kya swap ke baad `i` wahin rukta hai aur sirf `a[i] == i + 1` par aage badhta hai?
- Kya `swaps` sirf swap wali branch me badhta hai?
- Kya tum 2 lines print karte ho: spaces ke saath `n` rolls, phir ginti?
- 10^5 numbers ke liye, kya input tez padha jaata hai (C++ me `ios::sync_with_stdio(false)`, Java me `BufferedReader`) aur output 1 string me banta hai?

[[code-tabs]]

Saare 5 programs wahi routine chalate hain: har index par, jab tak roll ghar par nahi hai use swap karke ghar bhejo, phir aage badho. Wo swap se pehle `j = r - 1` nikaalte hain, sirf asli swaps ginte hain, aur row aur ginti print karte hain. Java input ek chhote `BufferedReader` reader se padhta hai, kyunki `Scanner` se 10^5 numbers slow honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur dekhte hain ki har swap 1 sheet ko ghar kaise bhejta hai.

[[visual:desk-swap-dry-run]]

Desk 1 ko 1 swap chahiye. Desk 2 ko 3 swaps chahiye, uski cycle ki har doosri desk ke liye ek. Phir 5 chalne wale turns row khatam karte hain. 4 swaps aur 6 chaal: 6 desks ke liye 10 turns, `2n - 1 = 11` se kaafi neeche.

**Time complexity:** O(n). `n` chalne wale turns aur zyada se zyada `n - 1` swap wale turns hain, har ek O(1). `n = 10^5` ke liye ye lagbhag 2 · 10^5 kadam hain, brute force ke 5 · 10^9 ke saamne.

**Space complexity:** O(1) extra. Sorting input array ke andar hi hoti hai. Tests memory itni baareeki se nahi naap sakte, to jo version har roll ko ek naye array me index `r - 1` par copy karta hai wo bhi pass hota hai; bas wo O(n) extra memory leta hai. In-place routine interview ka hunar hai: ye dikhata hai ki tum bina doosre array ke index ko hash ki tarah use kar sakte ho.

Dilchasp observations:

- **Jab values 1 se `n` hon, to value ek index hai.** Isse "ye kahan jaayega" O(1) ho jaata hai.
- **Har swap ko pakki progress karni chahiye.** Yahi us while loop ko baandhta hai jo hamesha aage nahi badhta.
- **2 items ke swaps cycles se gine jaate hain.** Sabse kam `n` minus cycles ki ginti hai, aur cyclic sort wahin pahunchta hai.
- **Jis cell se index aaya, use overwrite karne se pehle index nikaal lo.** Ye ek aadat in-place code ka sabse aam bug hata deti hai.
- **Pehli line ek check hai, task nahi.** Agar wo `1 2 ... n` nahi hai, to tumhare swaps galat hain.

Humne kaise test kiya:

- Brute force, jo har roll ko dhoondhta hai, ne har chhota test check kiya.
- Sirf padosi jodiyon wale swapped rows haath se likhe swap order jaal ko hamesha ke liye ghumate hain.
- Sorted rows aur kuch swaps wale rows us counter ko pakadte hain jo chalne wale turns ginta hai, ya `n - 1` ka andaaza.
- 10^5 desks ki 1 badi cycle sabse badi ginti deti hai, 99999.
- Ulte rows, rotations aur 1 se 6 length ki random cycles cycle ginti check karti hain.
- 10^5 desks ke rows check karte hain ki loop O(n) hai aur output tez hai.

Aam galtiyan:

- `a[i]` badalne ke baad `a[i] - 1` phir padhna (swap order jaal).
- Swap ke baad `i` aage badhana, to index `i` ki nayi sheet kabhi check nahi hoti.
- Swaps ki jagah loop ka har turn ginna.
- Routine chalaaye bina `n - 1` print karna.
- 1-based desk number ko 0-based index ki tarah use karna, to `a[r - 1]` ki jagah `a[r]` use hota hai.
- Java me rolls ek-ek call se print karna, jo 10^5 numbers ke liye slow hai.

Is chapter ke related problems: `all-missing-badges` (repeats ke saath 1 se `n` tak values, jahan index mark karta hai ki kaunsi values hain), `all-twice-badges` (do baar dikhi values dhoondhne ke liye wahi marking idea), aur `min-swaps-permutation-sort` (swaps kiye bina cycle ginti se permutation ke sabse kam swaps).

Interview follow-ups:

- **Kya bina swap kiye ginti nikaal sakte ho?** Haan. Visited flag ke saath har cycle ek baar chalo aur cycles `c` gino; jawab `n - c` hai. Iske liye flags ki O(n) extra memory chahiye, ya visited cells ko negative bana kar mark kar sakte ho.
- **Agar values 0 se `n - 1` hon to?** Tab value `v` khud index `v` par rehti hai. Sirf target index badalta hai.
- **Agar kuch values gayab hon aur kuch repeat hon to?** Cyclic sort tab bhi chalta hai agar tum ruk jao jab target par pehle se sahi value ho. Tab jis index `i` par `a[i] != i + 1` hai wo gayab number `i + 1` dikhata hai.
- **Agar sirf padosi swap kar sakte ho to?** Tab ginti inversions ki ginti hai, ek alag problem jise tez ginne ke liye merge sort ya Fenwick tree chahiye.
- **Library se sort kyun nahi?** Sorting O(n log n) me pehli line de deta hai, par ye nahi batata ki 2 sheets ke kitne swaps chahiye the. Cycles batati hain.

**Revision card:** values 1 se `n` → roll `r` index `r - 1` par rehta hai; jab tak `a[i] != i + 1`: `j = a[i] - 1`, `a[i]` aur `a[j]` swap, gino; warna `i++`. Zyada se zyada `n - 1` swaps, O(n), O(1) extra; ginti = `n` minus cycles.

**Jab values apni hi jagah ka naam batati hain, to array khud apna hash table hai: har value ko 1 swap se ghar bhejo, overwrite se pehle target nikaalo, aur sirf swaps gino.**
