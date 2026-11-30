## Samasya

**`n` books ki shelf par `q` operations hote hain: `rotl k` aur `rotr k` poori shelf ko `k` jagah left ya right ghumate hain, aur `rev l r` positions `l` se `r` tak ki books ko ulta karta hai. Saare operations ke baad shelf print karo.**

```
Input:
6 6
11 22 33 44 55 66
rotl 2
rev 2 5
rotr 8
rev 1 6
rotl 6
rotr 1

Output:
44 55 66 11 33 22
```

`rotl 2` sabse left ki 2 books ko right end par le jaata hai: `33 44 55 66 11 22`. `rev 2 5` positions 2 se 5 ko ulta karta hai: `33 11 66 55 44 22`. 6 books par `rotr 8` wahi hai jo `rotr 2`: `44 22 33 11 66 55`. `rev 1 6` poori shelf ulti karta hai: `55 66 11 33 22 44`. `rotl 6` shelf ko poora ek chakkar ghumata hai, isliye kuch nahi badalta. `rotr 1` aakhri book ko aage laata hai: `44 55 66 11 33 22`.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **`rotl k` matlab "sabse left ki book uthao aur right end par rakho", `k` baar.** `rotl 1` ke baad jo book doosri thi wo ab pehli hai.
- **`rotr k` uska ulta hai: "sabse right ki book uthao aur left end par rakho", `k` baar.** `rotr 1` ke baad aakhri book ab pehli hai.
- **`k` `n` se bahut bada ho sakta hai.** Ye 10^9 tak jaata hai jabki shelf me zyada se zyada 2000 books hain. `n` books ki shelf ko `n` jagah ghumane se har book wapas apni jagah aa jaati hai.
- **`rev l r` shelf ke ek hisse ko ulta karta hai.** Positions 1 se shuru hoti hain, aur `l` aur `r` dono shaamil hain. `rev 3 3` kuch nahi badalta.
- **Hum shelf sirf ek baar print karte hain, aakhir me.**

Hal pata nahi, par dhaancha pata hai:

```
read the shelf -> for each operation: rotate or reverse the whole array -> print
```

> **Note:** `k` se rotation `k % n` se rotation jaisa hi hai. `n` jagah ka har poora chakkar kuch nahi karta. Isliye har `rotl` aur `rotr` ka pehla kadam shelf ko chhoone se pehle `k` ko chhota karna hai.

### Input ke sawaal

- Kitni books aur operations? **Dono 2000 tak.**
- `k` kitna bada? **10^9 tak.** Ye `int` me aata hai, par hume `k` baar loop nahi chalana.
- Kya book ids alag hain? **Haan**, 1 se 10^9 tak. Isse output aankh se check karna aasaan hai.
- Kya `rev l r` hamesha valid hai? **Haan**, `1 ≤ l ≤ r ≤ n`.

### Output ke sawaal

- Kitni lines? **1.** `n` ids shelf ke order me, ek-ek space se alag.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ki 6 books aur 6 operations → `44 55 66 11 33 22`.

**Kyun ye example?** Isme har tarah ka operation hai. `rotr 8` me `k > n` hai, `rotl 6` me `k = n` hai, aur `rev 1 6` poori shelf ulti karta hai jabki `rev 2 5` sirf beech ka hissa. Agar tum rotation ki 2 dishaayein badal do, ya 1 book kam ulti karo, to aakhri shelf alag aati hai.

**Example 2:** 1 book `7`, operations `rotl 1000000000`, `rotr 5`, `rev 1 1` → `7`.

**Kyun ye example?** 1 book ke saath har operation kuch nahi karta. Ye check karta hai ki `n = 1` ke saath `k % n` 0 hai, aur ki 0 ka rotation aur 1 position ka reversal dono shelf ko waisa hi chhodte hain. Isme sabse bada `k` bhi hai: jo program shelf ko 1 step karke 10^9 baar ghumata hai, wo yahin bahut slow hai.

**Example 3:** 5 books `10 20 30 40 50`, operations `rotl 7`, `rev 1 3` → `50 40 30 10 20`.

**Kyun ye example?** 5 books par `rotl 7` `rotl 2` hai, jo `30 40 50 10 20` deta hai. Phir `rev 1 3` `30 40 50` ko `50 40 30` bana deta hai. Jo program galat disha me ghumata hai, use pehle step ke baad `40 50 10 20 30` milta hai, aur aakhri shelf alag.

Humne haath se kya kiya? Rotation ke liye humne pehle **`k` ko mod `n` chhota kiya**, phir **shelf ko 2 tukdon me kaata aur unki jagah badal di**: 6 books par `rotl 2` pehli 2 books leta hai aur unhe baaki 4 ke baad rakh deta hai. `rev l r` ke liye humne **ek tukde ko wahin palat diya**. Har operation ne zyada se zyada `n` books ko chhua.

Observations:

- `s = k % n` ke saath `rotl k` hai: position `s + 1` se `n` tak ki books, phir 1 se `s` tak ki books.
- `s = k % n` ke saath `rotr k` `rotl (n - s)` hai. Aakhri `s` books ko aage laana wahi hai jo pehli `n - s` books ko peeche le jaana.
- `rev l r` `r - l + 1` books ko chhoota hai. Aur kuch nahi hilta.

Kaunsa container theek hai? Akela rotation queue ya deque se ho sakta tha: ek sire se nikaalo, doosre par daalo. Par `rev l r` ko shelf ke beech ki kisi bhi position tak pahunchna hai, aur queue ye nahi kar sakti. Isliye hum poori shelf ek plain array me rakhte hain (C++ me `vector`, Java me `ArrayList`) aur library ko poora array, ya uska ek hissa, 1 call me badalne dete hain. Is problem ki baat yahi hai: sahi container par sahi call, poore array par ek saath, 1 book karke nahi.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Ye definition ko shabd-ba-shabd follow karta hai.

```
for each operation:
    if rotl k: repeat k times: take the first book, put it at the end
    if rotr k: repeat k times: take the last book, put it at the front
    if rev l r: swap positions l and r, then l + 1 and r - 1, ... until they meet
print the shelf
```

Ye theek wahi hai jo statement kehta hai, isliye sahi hai. Array ke aage se 1 book ko peeche le jaana baaki har book ko khiskata hai, isliye 1 step O(n) ka hai. `k` 10^9 tak hone par ek hi `rotl` 2000 moves wale 10^9 steps hai. Ye bekaar hai. Chhote tests ka hamara brute force bhi pehle `k` ko `k % n` tak chhota karta hai; phir har rotation O(n) ke zyada se zyada `n` steps hai, jo chhoti shelves ke liye theek hai.

> **Note:** Step-by-step loop aisa program hai jo chhote `k` wale har sample ko pass karta hai aur phir bade `k` wale pehle test par mar jaata hai. Jab input ka koi number data ke size se bahut bada ho sakta hai, to poochho kya dohraata hai, aur pehle use chhota karo.

### Optimal

Library calls ke saath plan ye hai.

```
for each operation:
    if rotl k: s = k % n; rotate left by s      # std::rotate / Collections.rotate
    if rotr k: s = k % n; rotate right by s
    if rev l r: reverse positions l..r          # std::reverse / Collections.reverse
print the shelf
```

Ye sahi kyun hai? `s` se left rotation position `i` ki book ko position `i - s` par rakhta hai, end par ghoom kar. Ye `k` baar karne se book `k` jagah hilti hai, aur `n` jagah hilna ek poora chakkar hai, isliye sirf `k % n` maayne rakhta hai. `s` se right rotation `n - s` se left rotation jaisa hai. Library calls theek yahi moves O(n) me karti hain, isliye har operation O(n) hai. `n` aur `q` dono 2000 tak hone par poora run zyada se zyada lagbhag 4 · 10^6 book moves hai, jo bahut chhota hai. Kisi aur hoshiyaari ki zaroorat nahi.

**C++: `std::rotate` aur `std::reverse`.** `rotate(first, middle, last)` wo call hai jise achhe se jaanna chahiye. Ye `*middle` ko naya pehla element banata hai, aur baaki sabka order waisa hi rakhta hai. To ye `middle - first` se **left** rotation hai:

```cpp
int s = k % n;
rotate(shelf.begin(), shelf.begin() + s, shelf.end());            // rotl
rotate(shelf.begin(), shelf.begin() + (n - s) % n, shelf.end());  // rotr
reverse(shelf.begin() + (l - 1), shelf.begin() + r);              // rev l r
```

`rotr` dekho. `s` se right rotation `n - s` se left rotation hai, isliye `middle` `begin + (n - s)` hai. Extra `% n` `s = 0` ko sambhalta hai: tab `n - s` `n` hai, aur `begin + n` end iterator hai. `middle == last` ke saath `rotate` allowed hai aur kuch nahi karta, par `% n` iraada saaf kar deta hai.

C++ me `k` chhota karna hi kyun? Kyunki `middle` ko range `[first, last]` ke andar point karna chahiye. `shelf.begin() + 1000000000` 2000 books ke vector ke end se bahut aage point karta hai. Ye undefined behaviour hai: program crash ho sakta hai, ya chupchaap doosri memory par likh sakta hai. Hamesha pehle `k % n` nikaalo.

Ab lubhaane wali chook. Naam `rotate` disha ke baare me kuch nahi kehta, isliye `rotr` ke liye `begin + s` aur `rotl` ke liye `begin + (n - s)` likh dena aasaan hai. Example 3 par try karte hain. `rotl 7` `s = 2` ban jaata hai, aur ye code `middle = begin + 3` use karta hai, isliye shelf `40 50 10 20 30` ban jaati hai. **Lekin ye galat jawab deta hai!** `rotl 2` ko `30 40 50 10 20` dena chahiye. Code ne shelf ko 2 jagah left ki jagah 2 jagah right ghuma diya. `rev 1 3` ke baad ye `50 40 30 10 20` nahi, `10 50 40 20 30` print karta hai. Yaad rakhne ka jaldi tareeka: **`middle` wo book hai jo pehli ban jaati hai.** `10 20 30 40 50` par `rotl 2` ke baad pehli book 30 honi chahiye, index 2 wali book, isliye `middle = begin + 2`.

`rev l r` ke liye range half-open hai, jaise C++ library me har jagah. `begin + (l - 1)` position `l` par point karta hai, aur end iterator ko position `r` se **1 aage** point karna chahiye, jo `begin + r` hai. Agar tum `begin + (r - 1)` likhte ho, to position `r` chhoot jaati hai. Example 1 me tab `rev 2 5` sirf positions 2 se 4 ulta karega, aur aakhri shelf `44 55 66 33 22 11` aati hai.

> **Note:** C++ me har range `[first, last)` hai: `first` shaamil hai, `last` nahi. 1-based positions `l..r` ke liye ye `begin + (l - 1)` se `begin + r` hai. Yahi niyam Java ke `subList(from, to)` par bhi hai: `from` shaamil hai, `to` nahi.

**Java: `List` par `Collections.rotate` aur `Collections.reverse`.** Java arrays me rotate nahi hai, par `Collections` kisi bhi `List` par kaam karta hai, isliye reference shelf ko `ArrayList<Integer>` me rakhta hai.

`Collections.rotate(list, distance)` index `i` ke element ko index `(i + distance) mod size` par le jaata hai. Positive distance har book ko **badi** index par le jaata hai, jo **right** rotation hai. To:

```java
Collections.rotate(shelf, -k);   // rotl k
Collections.rotate(shelf, k);    // rotr k
Collections.reverse(shelf.subList(l - 1, r));   // rev l r
```

Ye C++ se ulta sochne ka tareeka hai. C++ me tum wo element batate ho jo pehle aata hai; Java me tum batate ho ki har element kitna hilta hai. `rotl` ke liye `Collections.rotate(shelf, k)` likh dena aasaan hai, kyunki "`k` se rotate" "`k` se left rotate" jaisa sunai deta hai. Wo program har `rotl` galat aur har `rotr` sahi karta hai, aur Example 1 par `66 11 22 33 55 44` print karta hai. `Collections.rotate` koi bhi distance leta hai, negative bhi ya size se bada bhi, aur use khud chhota karta hai, isliye yahan sahi hone ke liye `k % n` zaroori nahi. Reference phir bhi use chhota karta hai, C++ wali aadat banaye rakhne ke liye.

`shelf.subList(l - 1, r)` copy nahi hai. Ye usi list ki positions `l` se `r` ka view hai, isliye us par `Collections.reverse` khud shelf ko badalta hai. Wo ek line hi poora `rev` operation hai.

**Python: slicing.** `shelf[s:] + shelf[:s]` `s` se left rotation hai, aur `shelf[l - 1:r] = shelf[l - 1:r][::-1]` ek hissa wahin ulta karta hai. Python slices bhi half-open hain.

**C: 3 reversals.** C me rotate nahi hai, par `s` se left rotation bas 3 reversals hai: pehli `s` books ulti karo, baaki `n - s` books ulti karo, phir poori shelf ulti karo. Ye kaam kyun karta hai? `s = 2` ke saath `10 20 30 40 50` par: `10 20` aur `30 40 50` ulta karne se `20 10 50 40 30` milta hai, aur poora ulta karne se `30 40 50 10 20`. Aakhri reversal doosre tukde ko pehle ke aage rakhta hai, aur har tukde ke andar pehle 2 reversals ko bhi undo karta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `k` offset ki tarah use hone se pehle mod `n` chhota hua?
- Kya C++ me `rotl` `middle = begin + s` use karta hai, aur Java me **negative** distance?
- Kya C++ me `rotr` `begin + (n - s) % n` use karta hai, aur Java me positive distance?
- Kya `rev l r` `begin + r` (C++) ya `subList(l - 1, r)` (Java) par khatam hota hai, taaki position `r` shaamil ho?
- Kya `k` 10^9 ke liye kaafi bade number ki tarah padha gaya?
- Kya shelf ek baar, aakhir me, single spaces ke saath print hui?

[[code-tabs]]

C++ code shelf ko `vector<int>` me rakhta hai, `k` ko `% n` se chhota karta hai, aur har operation par `rotate` ya `reverse` ek baar call karta hai. Java code har line `BufferedReader` aur `StringTokenizer` se padhta hai, shelf ko `ArrayList<Integer>` me rakhta hai, aur `rotl` ke liye negative distance aur `rotr` ke liye positive distance ke saath `Collections.rotate` call karta hai, aur `rev` ke liye `subList` par `Collections.reverse`. Dono aakhri line ek baar banate hain aur print karte hain. Python version slices se yahi karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur har operation ke baad shelf dekhte hain.

[[visual:shelf-dry-run]]

`rotl 2`: `s = 2`, aur pehli 2 books, 11 aur 22, right end par jaati hain: `33 44 55 66 11 22`. `rev 2 5`: positions 2 se 5 me `44 55 66 11` hai, jo `11 66 55 44` ban jaata hai, to shelf `33 11 66 55 44 22` hai. `rotr 8`: `s = 8 % 6 = 2`, aur aakhri 2 books, 44 aur 22, aage aati hain: `44 22 33 11 66 55`. `rev 1 6` sab kuch ulta karta hai: `55 66 11 33 22 44`. `rotl 6`: `s = 0`, kuch nahi hilta. `rotr 1`: aakhri book, 44, aage aati hai: `44 55 66 11 33 22`. Yahi jawab hai.

**Time complexity:** O(q · n). Har operation 1 library call hai jo zyada se zyada `n` books hilati hai. `n, q ≤ 2000` ke saath ye zyada se zyada lagbhag 4 · 10^6 moves hain.

**Space complexity:** shelf ke liye O(n). `std::rotate`, `std::reverse`, `Collections.rotate` aur `Collections.reverse` sab wahin kaam karte hain. Python slices har rotation par nayi list banate hain, jo phir bhi O(n) hai.

Dilchasp baatein:

- **Pehle chhota karo.** `k % n` bade rotation ko chhota bana deta hai, aur C++ me `middle` ko range ke andar rakhta hai.
- **C++ `rotate` naya pehla element batata hai.** `middle = begin + s` `s` se left rotation hai.
- **Java `Collections.rotate` batata hai ki har element kitna hilta hai.** Positive right hai, negative left.
- **Ranges half-open hain.** `reverse(begin + l - 1, begin + r)` aur `subList(l - 1, r)` position `r` ko shaamil karte hain.
- **Rotation 3 reversals hai.** C me kaam ka, aur apne aap me ek achha interview sawaal.

Humne kaise test kiya:

- Brute force, jo 1 book karke hilata hai aur reversals ke liye swap karta hai, ne har chhota test check kiya.
- Sirf rotations wale tests, jinme bahut se `n - 1`, `n` ya `n + 1` jagah ke hain, badli hui disha aur Java sign ki gadbad pakadte hain.
- Sirf reversals wale tests, jinme bahut se lambaai 1 ya 2 ke hain, 1 pehle rukne wale end iterator ko pakadte hain.
- Jin tests me har `k` 10^9 ke paas hai, wo shelf ko 1 step karke ghumane wale program ko pakadte hain.
- 1 book ki shelf `k % 1 = 0` check karti hai.

Aam galtiyan:

- Bina `% n` ke `k` ko seedha offset ki tarah use karna.
- `std::rotate` ki 2 dishaayein badal dena.
- Left rotation ke liye `Collections.rotate` ko positive distance dena.
- Reversal ko `begin + (r - 1)` par khatam karna.
- Ek hisse ki copy ulti karna (jaise `new ArrayList<>(shelf.subList(...))`) aur use wapas likhna bhool jaana.
- 1 step karke, `k` baar ghumana.

Is chapter ki related problems: `dedupe-sorted-list` (`sort`, `unique` aur `erase` poore array ko wahin badalte hain) aur `permutation-filter-count` (`next_permutation`, ek aur library call jo poore array ko wahin badalti hai).

Interview follow-ups:

- **Agar `n` aur `q` 2 · 10^5 hote to?** O(q · n) bahut slow hota. Rotations ko 1 number ki tarah rakho: ek offset `off` jisse shelf position `i` array index `(i + off) % n` ho. `rotl k` `off` me `k` jodta hai, aur `rotr k` ghataata hai, dono O(1). Ranges ke reversals mushkil hain; unhe "reversed" flag wala balanced tree chahiye, jaise implicit treap.
- **Agar sirf rotations hote to?** Tab akela offset kaafi hai, aur jawab aakhir me total offset se 1 rotation hai: O(n + q).
- **Agar operations ke beech query pooche ki position `p` par kaunsi book hai?** Sirf rotations ke saath ye `shelf[(p - 1 + off) % n]` hai, O(1).
- **Library ke bina aur doosre array ke bina array ko wahin kaise ghumaoge?** C reference ke 3 reversals se.

**Revision card:** poore array ke rotations ke liye pehle `s = k % n` nikaalo. C++: `rotate(b, b + s, e)` left rotation hai (`middle` pehla banta hai), aur `rotate(b, b + (n - s) % n, e)` right. Java: `Collections.rotate(list, d)` index `i` ko `i + d` par le jaata hai, isliye left `-s` hai aur right `+s`. Positions `l..r` ko `reverse(b + l - 1, b + r)` ya `Collections.reverse(list.subList(l - 1, r))` se ulta karo.

**`k` ko mod `n` chhota karo, jaano ki library kis taraf ghumati hai, aur yaad rakho ki har range apne aakhri element se 1 aage khatam hoti hai.**
