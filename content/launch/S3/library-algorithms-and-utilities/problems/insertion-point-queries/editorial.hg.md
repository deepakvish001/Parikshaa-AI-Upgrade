## Samasya

**Sorted order me `n` scores diye hain, shayad copies ke saath; `q` searches ka jawab do: har `x` ke liye pehle score `≥ x` ka 0-based index (ya `n`) print karo, aur ye ki `x` list me hai ya nahi.**

```
Input:
8 6
35 40 40 40 52 61 61 90
40
41
35
10
61
95

Output:
1 YES
4 NO
0 YES
0 NO
5 YES
8 NO
```

Score 40 kul 3 baar aata hai, indexes 1, 2 aur 3 par. Unme pehla index 1 hai, to jawab `1 YES` hai. Score 41 list me nahi hai; wo 52 se theek pehle jaata, jo index 4 par hai, to `4 NO`. 35 bilkul pehla score hai, `0 YES`. 10 sabse neeche hai aur sabse aage jaata, `0 NO`. 61 pehli baar index 5 par aata hai. 95 sabse upar hai, to wo end me jaata, index 8, jo `n` hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **List pehle se sorted hai.** Non-decreasing: har score apne pehle wale se kam se kam utna hai. Hume kuch sort nahi karna.
- **Copies allowed hain.** Same score lagaataar kai baar aa sakta hai.
- **Index kam se kam `x` wala pehla score hai.** Agar `x` maujood hai, to wo uski pehli copy hai. Agar `x` missing hai, to wo `x` se upar ka pehla score hai.
- **Index `n` ho sakta hai.** Jab har score `x` se neeche hai, koi score `≥ x` nahi, aur jawab `n` hai: aakhri score ke theek baad ki jagah.
- **Indexes 0 se gine jaate hain.** Pehla score index 0 hai.
- **YES ya NO ek 2nd, alag baat hai.** 2 alag searches ka index same ho sakta hai, jaise upar 10 aur 35, aur farak sirf shabd me ho.

Hal pata nahi, par dhaancha pata hai:

```
read the sorted scores -> for each x: find the first score >= x -> check if it equals x -> print index and YES/NO
```

> **Note:** "Pehle score `≥ x` ka index" wahi number hai jo "`x` se neeche kitne scores hain". Us index se pehle ke saare scores `x` se neeche hain, aur uske baad ka koi nahi. To ye index ek ginti bhi hai, isiliye ise insertion point kehte hain: ye wo jagah hai jahan `x` jaata taaki list sorted rahe, apni saari copies ke aage.

### Input ke sawaal

- Kitne scores aur searches? **Dono 10^5 tak.**
- Score ya `x` kitna bada? **0 se 10^9 tak.** `int` ise rakhta hai. Hum sirf compare karte hain; kuch joda nahi jaata, to kuch overflow nahi hota.
- Kya list sach me sorted hai? **Haan, statement non-decreasing order ka wada karta hai.** Yahi wada binary search ko jaayaz banata hai.

### Output ke sawaal

- Kitni lines? **Theek `q`**, har ek me 0 se `n` tak ka index, ek space, aur `YES` ya `NO`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** scores 35, 40, 40, 40, 52, 61, 61, 90 aur searches 40, 41, 35, 10, 61, 95 → `1 YES`, `4 NO`, `0 YES`, `0 NO`, `5 YES`, `8 NO`.

**Kyun ye example?** Isme 3 copies wala score hai (40), 2 copies wala score hai (61), 2 scores ke beech ka missing score hai (41), bilkul pehle score ki search hai (35), sabse neeche ki search hai (10) aur sabse upar ki ek (95). Jo search 40 ki beech wali copy par pahunchti hai, wo 1 ki jagah 3 print karti hai.

**Example 2:** scores 7, 7, 7, 7, 7 aur searches 7, 8, 6 → `0 YES`, `5 NO`, `0 NO`.

**Kyun ye example?** Har score ek hi value ki copy hai. Jo binary search pehle mile match par ruk jaati hai, wo pehle beech ka element dekhti hai, index 2. Sahi jawab index 0 hai. Ye dono sire bhi check karta hai: 8 sabke baad jaata hai, 6 sabse pehle.

**Example 3:** scores 0, 1000000000, 1000000000 aur searches 1000000000, 0, 999999999 → `1 YES`, `0 YES`, `1 NO`.

**Kyun ye example?** Ye sabse chhoti aur sabse badi allowed values use karta hai. 999999999 ki search missing hai aur 2 extremes ke beech, index 1 par, girti hai.

Humne haath se kya kiya? Humne har baar list baayen se nahi padhi. 41 ke liye hum beech me kude, index 3 par 40 dekha, aur jaan gaye ki 41 uske daayen jaana chahiye. Phir index 4 par 52 dekha aur jaan gaye ki wo uspar ya usse pehle jaata hai. Har nazar ne mumkin jagahon ko aadha kar diya. Yahi binary search hai.

Observations:

- `x` se neeche ke scores list ka ek prefix banate hain, aur `≥ x` wale baaki hissa. Jawab wahan hai jahan 2 hisse milte hain.
- To sawaal "kya `a[i] < x`?" jawab se pehle ke har `i` ke liye sach hai aur jawab se aage ke har `i` ke liye galat. Sach-phir-galat ka pattern theek wahi hai jo binary search dhoondhti hai.
- Index `p` mil jaaye, to 1 nazar shabd tay kar deti hai: `x` maujood hai agar `p < n` aur `a[p] == x`. Agar `x` maujood hota par `p` par nahi, to wo `p` ke baad kisi index par hota, aur pehli copy pehle score `≥ x` se baad me aati, jo namumkin hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Baayen se chalo jab tak kam se kam `x` wala pehla score na mile.

```
for each x:
    p = 0
    while p < n and a[p] < x: p += 1
    print p, YES if p < n and a[p] == x else NO
```

Ye saaf sahi hai, kyunki ye har score order me check karta hai. Par jab `x` har score se upar ho, walk saare `n` scores se guzarta hai. 10^5 searches aur 10^5 scores ke saath ye 10^10 steps tak hai. Hamare C++ version ne aise test par lagbhag 4 seconds liye, 1 second ki limit ke saamne. Python brute ko hum sirf chhote tests ke checker ki tarah rakhte hain.

### Optimal

Ab binary search wala plan. Hum ek range `[lo, hi)` rakhte hain jisme jawab pakka hai. Shuru me ye `[0, n)` hai, plus khud `n` ki sambhavna, to hum `lo = 0`, `hi = n` se shuru karte hain. Hum beech me dekhte hain. Agar `a[mid] < x`, jawab `mid` ke daayen hai. Warna `a[mid] ≥ x`, to `mid` jawab ho sakta hai, aur uske daayen ka kuch bhi pehle nahi ho sakta.

```
lo = 0, hi = n
while lo < hi:
    mid = (lo + hi) / 2
    if a[mid] < x: lo = mid + 1
    else: hi = mid
p = lo
```

Loop khatam hone par `lo == hi`, aur wahi pehla index hai jiske liye `a[p] ≥ x`, ya `n`. Har round range aadhi karta hai, to ye lagbhag `log2(10^5) ≈ 17` rounds leta hai.

Chalo ise Example 2 par `x = 7` ke saath chalate hain. `lo = 0`, `hi = 5`. `mid = 2`: `a[2] = 7`, 7 se neeche nahi, to `hi = 2`. `mid = 1`: 7 se neeche nahi, `hi = 1`. `mid = 0`: 7 se neeche nahi, `hi = 0`. Ab `lo = hi = 0`, aur `a[0] == 7`, to `0 YES`. Dhyaan do ki loop index 2 par pehla 7 dekhte hi nahi ruka. Wo baayen chalta raha, kyunki `mid` par 7 sirf itna batata hai ki jawab `mid` par ya usse pehle hai.

**C++: `lower_bound`.** Yahi loop library me hai. `lower_bound(a.begin(), a.end(), x)` pehle element `≥ x` ka iterator deta hai, ya `a.end()` agar aisa koi nahi. Index ke liye `a.begin()` ghatao. Phir `x` maujood hai jab `it != a.end() && *it == x`. 2 checks ka order maayne rakhta hai: `a.end()` par `*it` array ke bahar padhta hai, to `end()` test pehle aana chahiye. C++ me `binary_search(first, last, x)` bhi hai, par wo sirf `true` ya `false` lautata hai, koi index nahi, to wo hamare sawaal ka aadha jawab deta hai. Hume `lower_bound` chahiye.

**Python: `bisect_left`.** `bisect_left(a, x)` wahi search hai aur seedha index lautata hai. `bisect_right(a, x)` wo pehla index lautata jiska score `> x` hai, jo `x` ki saari copies ke baad hai. Copies ke aage ke insertion point ke liye `bisect_left` sahi hai.

**Java: `Arrays.binarySearch`, aur jo wo lautata hai use kaise padhein.** Is problem ka dil yahi hai. Sorted `int[]` par `Arrays.binarySearch(a, x)` ye lautata hai:

- ek index `r ≥ 0` jahan `a[r] == x`, agar `x` maujood hai;
- `-(ins) - 1`, ek negative number, agar `x` missing hai, jahan `ins` insertion point hai: `x` se bade pehle element ka index, ya `a.length`.

`- 1` kyun? Uske bina, insertion point 0 wala missing `x` `-0 = 0` lautata, jo bilkul "index 0 par mila" jaisa dikhta. Uske saath har miss zyada se zyada -1 hai, to sirf sign hi mila aur missing me farak bata deta hai. Insertion point wapas paane ke liye `r = -(ins) - 1` ko `ins` ke liye hal karo: `ins = -r - 1`.

To missing `x` ke liye `-r - 1` theek hamara jawab hai. Maujood `x` ke liye `r` print karne ka mann karta hai. Ise Example 1 par `x = 40` ke saath chalao. Array me 8 elements hain, to search pehle index `(0 + 7) / 2 = 3` dekhti hai. `a[3] = 40`, match, aur `binarySearch` turant 3 lautata hai. Code `3 YES` print karta hai. **Lekin ye galat jawab deta hai!** Sahi jawab `1 YES` hai, pehli copy. Java documentation saaf kehta hai ki jab kai barabar elements hon, to koi guarantee nahi ki kaunsa milega. Index 3 `binarySearch` ke liye bilkul valid "mila" hai, par wo pehli copy nahi hai.

> **Note:** `Arrays.binarySearch` aur `Collections.binarySearch` ye jawab dete hain "kya `x` yahan hai, aur nahi to kahan jaata?". Copies ke saath "mila" wala index koi bhi copy ho sakta hai. Found index tabhi use karo jab values alag alag hon, ya jab koi bhi copy chal jaaye. Pehli copy ke liye lower bound chahiye.

2nd jaal decoding hai. Kisi ko yaad hai "miss negative hai, sign palat do" aur wo `-r` print karta hai. Example 1 me `x = 41` ke liye insertion point 4 hai, to `binarySearch` `-4 - 1 = -5` lautata hai, aur `-r` 5 hai. Code `4 NO` ki jagah `5 NO` print karta hai. Har missing search theek 1 se galat hai. Example 1 par 10 ki search to `1 NO` print karti hai, jaise 10, 35 ke baad aata ho.

> **Note:** Miss ko `ins = -r - 1` decode karo, kabhi `-r` nahi. Ek jaldi ka self-check: har element se neeche ki search 0 decode honi chahiye, aur har element se upar ki search `a.length`.

Ek 3rd idea copies ko found index se baayen chal kar theek karta hai: `while (r > 0 && a[r - 1] == x) r--`. Ye sahi jawab deta hai, par har walk copies ki ginti jitna lamba ho sakta hai. Agar 1 score ki 10^5 copies hon aur har search usi ko poochhe, to ye phir 10^10 steps tak hai. Walk O(log n) search ko wapas scan bana deta hai.

To Java reference wo karta hai jo Java ki library nahi karti: upar wala lower bound loop `int[]` par likhta hai, 8 lines ka, aur shabd ke liye `p < n && a[p] == x` check karta hai. Ye library se door jaana nahi; ye wo ek search hai jo Java arrays ke liye nahi deta. Baaki har hissa, `StreamTokenizer` se padhna aur `StringBuilder` se likhna, standard tez pattern hai.

**C aur JavaScript.** C me `bsearch` hai, jo kisi matching element ka pointer ya `NULL` lautata hai. Wo kabhi insertion point nahi deta, to missing `x` ke liye kisi kaam ka nahi. JavaScript me binary search hai hi nahi. Dono wahi loop likhte hain. C me beech `lo + (hi - lo) / 2` se nikalta hai; `hi ≤ 10^5` ke saath seedha `(lo + hi) / 2` bhi safe hota, par ye aadat tab bachati hai jab indexes bade hon.

> **Note:** Har version me `hi` `n` se shuru hota hai, `n - 1` se nahi. Jawab khud `n` ho sakta hai, aakhri score ke baad ki jagah. `hi = n - 1` se shuru karne par "har score `x` se neeche hai" batana namumkin ho jaata hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya search **pehla** score `≥ x` dhoondhti hai, `x` ke barabar koi bhi score nahi?
- Kya range `hi = n` ke saath `[0, n)` se shuru hoti hai, taaki `n` mumkin jawab ho?
- Kya "maujood" pehle `p < n` aur phir `a[p] == x` se check hota hai?
- Java me kya pehli copy ke liye `Arrays.binarySearch` par bharosa nahi kiya, aur kya koi bhi decoding `-r - 1` hai?
- Kya indexes 0 se print hote hain?
- Kya saara output jama karke ek baar print hota hai?

[[code-tabs]]

C++ code scores ko `vector<int>` me padhta hai, har search par ek baar `lower_bound` call karta hai, iterator ko index me badalta hai, aur uske neeche ka element check karta hai. Java code `StreamTokenizer` se padhta hai, `int[]` par apna `lowerBound` call karta hai, aur `a[p]` ko usi tarah check karta hai. Dono output 1 buffer me banakar ek baar print karte hain. Python version lines ko list `out` me rakhta hai aur aakhir me join karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur dekhte hain har search kahan girti hai.

[[visual:lookup-dry-run]]

Search 1, 40 ke liye: kam se kam 40 wala pehla score index 1 par hai, aur wo 40 hai, to `1 YES`. Search 2, 41 ke liye: kam se kam 41 wala pehla score 52 hai, index 4 par, aur wo 41 nahi, to `4 NO`. Search 3, 35 ke liye: index 0 par 35 hai, `0 YES`. Search 4, 10 ke liye: kam se kam 10 wala pehla score index 0 par 35 hai, to `0 NO`. Search 5, 61 ke liye: index 5 par pehla 61 hai, `5 YES`. Search 6, 95 ke liye: koi score kam se kam 95 nahi, to index 8, `n`, aur shabd `NO`.

**Time complexity:** O(n + q log n). `n` scores padhna O(n) hai; sort ki zaroorat nahi. `q` searches me se har ek lagbhag 17 aadha karne wale steps karti hai, O(log n), aur shabd ke liye 1 extra nazar.

**Space complexity:** scores ke liye O(n).

Dilchasp baatein:

- **Insertion point ek ginti hai.** Score `≥ x` wala pehla index `x` se neeche ke scores ki ginti ke barabar hai.
- **Boundary ki binary search match ke baad bhi chalti rehti hai.** `mid` par match sirf itna kehta hai "jawab yahan ya baayen hai".
- **"Mila" matlab "pehla" nahi.** `Arrays.binarySearch`, `Collections.binarySearch` aur C ka `bsearch` koi bhi copy lauta sakte hain.
- **`-(ins) - 1` sign ko kaam ka rakhta hai.** Ise `-r - 1` decode karo.

Humne kaise test kiya:

- Brute force ne, jo `x` se neeche ke scores ginta hai, har chhota test check kiya.
- Copies ki lambi lines wale tests, jahan beech ka element copy hai, `binarySearch` ka found index print karna pakadte hain.
- Jin tests me har search missing hai, wo miss ko `-r` decode karna pakadte hain.
- Jin tests me har score barabar hai aur search usi ko poochhti hai, wo index 0 par pehli copy check karte hain.
- Har score se neeche aur har score se upar ki searches jawab 0 aur `n` check karti hain.
- 10^5 scores aur har score se upar ki 10^5 searches wale tests baayen se walk pakadte hain.

Aam galtiyan:

- Copies wale maujood `x` ke liye `Arrays.binarySearch` ka lautaya index print karna.
- Miss ko `-r - 1` ki jagah `-r` decode karna.
- Mili copy se baayen chalna, jo tab dheema hai jab 1 score ki kai copies hon.
- Search ko `hi = n - 1` se shuru karna, taaki `n` kabhi lautaya hi na ja sake.
- C++ me `it != a.end()` check karne se pehle `*it` padhna.

Is chapter ke related problems: `sorted-count-lookup` (wahi searches ek value ki copies ginne ke liye) aur `range-count-sorted` (poori range ginne ke liye har sawaal par aisi 2 searches).

Interview follow-ups:

- **Agar har search ye bhi poochhe ki kitne students ka score theek `x` aaya?** Wo `upper_bound(x) - lower_bound(x)` hai, ya 1 call me `equal_range(x)`, jiske 2 iterators copies ki line ke 2 sire hain. Python me `bisect_right(a, x) - bisect_left(a, x)`.
- **Agar `x` ki aakhri copy ka index chahiye?** Wo `upper_bound(x) - 1` hai, sirf tab valid jab `x` maujood ho.
- **Agar `x` ke sabse paas ka score chahiye?** Index `p` aur index `p - 1` dekho, jab wo maujood hon, aur `x` se kam doori wala lo.
- **Agar list zyada se kam sorted ho?** C++ me `lower_bound` ko `greater<int>()` do, taaki wo usi order se search kare jo list use karti hai. Java me haath se likhe loop me comparison palto.

**Revision card:** copies wale sorted array par "pehla element `≥ x` aur kya `x` maujood hai" ke liye C++ `lower_bound` (`*it == x` se pehle `it != end()` check karo) ya Python `bisect_left` use karo. Java me `Arrays.binarySearch` `x` milne par koi bhi copy aur na milne par `-(ins) - 1` lautata hai: miss ko `-r - 1` decode karo, aur pehli copy ke liye lower bound loop likho. `hi = n` rakho taaki `n` mumkin jawab ho.

**Match nahi, boundary dhoondho: kam se kam x wala pehla score insertion point hai, aur uspar 1 nazar batati hai ki x hai ya nahi.**
