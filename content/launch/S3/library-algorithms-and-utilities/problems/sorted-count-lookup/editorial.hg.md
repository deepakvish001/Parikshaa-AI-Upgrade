## Samasya

**Tumhe `n` prices milti hain jo kam se zyada sorted hain (prices repeat ho sakti hain) aur `q` sawaal. Har sawaal `x` ke liye print karo ki kitni prices theek `x` hain.**

```
Input:
9 5
150 150 320 450 450 450 700 980 980
450 150 600 980 1000

Output:
3
2
0
2
0
```

450 positions 4, 5 aur 6 par aata hai, to jawab 3 hai. 150 aur 980 dono 2 baar aate hain. 600 aur 1000 list me nahi hain, to unhe 0 milta hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** List **pehle se sorted** hai. Yahi ek baat sab kuch badal deti hai. Sorted list me same value ki saari copies ek doosre ke bagal me baithti hain. Wo 1 bina toota **block** banati hain.

Statement ko tod kar dekho:

- **Prices** non-decreasing order me aati hain: har price apne se pehle wali se kam nahi hai.
- **Ek sawaal `x`** `x` ke block ka size poochhta hai. Agar `x` list me nahi hai, to block khaali hai aur jawab 0 hai.

Hal ka dhaancha:

```
for each question x:
    start = first position with a value >= x
    end   = first position with a value >  x
    print end - start
```

### Input ke sawaal

- Kitni prices aur kitne sawaal? **Dono 10^5 tak.** To 10^5 · 10^5 = 10^10 pairs tak. Ye number yaad rakho.
- Values kitni badi? **1 se 10^9 tak.** Ye 32-bit `int` me aa jaati hain. Jawab zyada se zyada `n` hai, to wo bhi fit hota hai.
- Kya sawaal har price se bada ya chhota ho sakta hai? **Haan.** Tab jawab 0 hai.

### Output ke sawaal

- Har sawaal ke liye 1 line, order me: 1 ginti, jo 0 bhi ho sakti hai.

## Hal tak pahuncho

Chalo kuch sawaal haath se karte hain.

**Example 1:** upar wala sample → `3`, `2`, `0`, `2`, `0`.

**Kyun ye example?** Isme beech me ek block hai (450), bilkul shuru me ek block (150) aur bilkul ant me ek (980). Isme 2 prices ke beech ek miss (600) aur sab se upar ek miss (1000) bhi hai.

**Example 2:** prices `1000000000`, sawaal `1`, `1000000000`, `999999999` → `0`, `1`, `0`.

**Kyun ye example?** Sirf 1 price hai, aur wo sabse badi allowed value hai. Usse 1 kam wala sawaal gina nahi jaana chahiye.

**Example 3:** prices `7 7 7 7 7 7`, sawaal `7`, `8` → `6`, `0`.

**Kyun ye example?** Block poori list hai. Block ka start index 0 hai aur end index 6, yaani list ki length.

Observations:

- Jawab ek block ki length hai. Block 2 positions se tay hota hai: kahan shuru hota hai aur kahan rukta hai.
- Dono positions binary search se mil sakti hain, kyunki list sorted hai.

### Brute force

Har sawaal ke liye poori list chalo aur barabar prices gino.

```
for each question x:
    c = 0
    for v in prices: if v == x: c += 1
    print c
```

Ye sahi hai, par har sawaal par O(n) lagta hai. 10^5 prices aur 10^5 sawaalon ke saath ye 10^10 comparisons hain. Python ka `a.count(x)` wahi walk hai jo C me likha hai, aur phir bhi kai seconds leta hai. Ye problem ka diya hua ek tohfa nazarandaaz karta hai: order.

### Optimal

Value `x` ke liye 2 positions define karo:

- **lower bound**: pehla index jiski value `>= x` hai. Yahan `x` ka block shuru hota hai.
- **upper bound**: pehla index jiski value `> x` hai. Ye block ke ant ke theek baad hai.

Ginti `upper - lower` hai. Agar `x` nahi hai, to dono bounds same index par point karte hain, aur ginti 0 hai. Iske liye koi special case nahi chahiye.

Sample lo aur `x = 450`. Index 3 pehli value hai jo `>= 450` hai, aur index 6 (700) pehli value hai jo `> 450` hai. To ginti 6 - 3 = 3 hai. `x = 600` ke liye dono bounds index 6 par rukte hain, to ginti 0 hai.

Ab library calls, jo is chapter ka asli point hain.

- **C++:** `equal_range(a.begin(), a.end(), x)` iterators ka ek pair lautata hai: `first` `lower_bound` hai, `second` `upper_bound`. Ginti `second - first` hai. Tum `upper_bound(...) - lower_bound(...)` bhi likh sakte ho. Dono O(log n) lete hain.
- **Java:** arrays ke liye `lower_bound` ya `upper_bound` **nahi** hai. `Arrays.binarySearch(a, x)` hai, aur wo lalchaata hai.

Ye raha lalchaane wala galat mod. Student likhta hai: "agar `Arrays.binarySearch` ko `x` mile, to 1 print karo, warna 0". **Lekin ye galat jawab deta hai!** `binarySearch` sirf ye batata hai ki "kya `x` hai?". Ye `x` ka **koi bhi** index lautata hai, na pehla na aakhri, aur ye kuch nahi batata ki kitni copies hain. Sample me 450 ke liye ye 1 print karta hai, par jawab 3 hai. Mile hue index se left aur right chal kar copies ginna bhi hal nahi hai: 10^5 barabar values ke block ke saath wo walk phir se O(n) hai.

> **Note:** `Arrays.binarySearch` mil jaane par `>= 0` index lautata hai. Na milne par ye `-(insertion point) - 1` lautata hai, ek negative number. Duplicates me index unme se koi bhi ho sakta hai. Ise presence check ke liye use karo, ginne ke liye kabhi nahi.

To Java me hum 2 bounds haath se likhte hain. Dono me sirf 1 character ka farak hai: lower bound tab tak right jaata hai jab tak `a[mid] < x`, upper bound tab tak jab tak `a[mid] <= x`.

Ek doosra galat mod C++ me chhupa hai. Student ko yaad hai "`upper_bound` use karo" aur wo **dono** ends ke liye wahi likhta hai. Dono calls same iterator lautate hain, to har jawab 0 hai. Block ke start ke liye `lower_bound` chahiye.

> **Note:** `int mid = lo + (hi - lo) / 2` likho. Yahan `lo + hi` zyada se zyada 2 · 10^5 hai, to `(lo + hi) / 2` bhi safe hai, par ye aadat tab bachati hai jab indices bade hon.

## Code likho

Pehle sanity checks:

- Kya 450 3 deta hai, 1 ya 0 nahi?
- Kya har price se bada sawaal 0 deta hai, bina end ke paar crash ke?
- Kya 6 barabar prices ki list 6 deti hai?

[[code-tabs]]

C++ har sawaal par ek baar `equal_range` call karta hai aur 2 iterators ke beech ki doori leta hai. Java `lowerBound` aur `upperBound` ko half-open range `[lo, hi)` par 2 chhote loops ki tarah likhta hai. Python `bisect_left` aur `bisect_right` use karta hai, jo theek lower aur upper bound hain. C aur JavaScript 1 binary search likhte hain jisme `strict` flag `<` aur `<=` ke beech switch karta hai.

> **Note:** Input tez padho. C++ me `ios::sync_with_stdio(false)` use karo, Java me `StreamTokenizer`, aur output 1 string me banao. 10^5 lines ke saath line by line print karna searches se zyada mehnga pad sakta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain.

[[visual:sorted-count-dry-run]]

**Time complexity:** O((n + q) log n): padhna O(n) hai, aur har sawaal 2 binary searches ka O(log n) leta hai. Brute force O(n · q) tha.

**Space complexity:** prices ke liye O(n).

Dilchasp observations:

- **Missing value koi special case nahi hai.** Dono bounds insertion point par girte hain, aur farak 0 hai.
- **Lower aur upper bound me sirf `<` aur `<=` ka farak hai.** Inhe ek jodi ki tarah seekho.
- **"Mila" ka matlab "kitne" nahi hai.** Jo search 1 index lautata hai wo haan ya na bata sakta hai, usse zyada kuch nahi.

Aam galtiyan:

- Har sawaal par list chalna: sahi, par TLE.
- `Arrays.binarySearch` ko value mile to 1 print karna: repeats par WA.
- Dono ends ke liye `upper_bound` use karna: hamesha 0.
- Bhool jaana ki bounds `n` ke barabar ho sakte hain: kabhi `a[n]` mat padho.

Is chapter ke related problems: `insertion-point-queries` (`x` kahan jaayega: khud lower bound) aur `frequency-by-search` (pehle sort karo, phir unhi 2 bounds se gino).

Interview follow-ups:

- **Agar list sorted na hoti?** Use ek baar O(n log n) me sort karo, phir yahan jaise jawab do. Ya hash map se O(n + q) me gino.
- **`L` aur `R` ke beech kitni prices hain?** `upper_bound(R) - lower_bound(L)`, wahi idea 2 alag values ke saath.

**Revision card:** sorted list me `x` ki copies 1 block banati hain jiski length `upper_bound(x) - lower_bound(x)` hai. C++ `equal_range`; Java 2 bounds haath se likhta hai, kyunki `Arrays.binarySearch` koi bhi 1 index lautata hai. Linear count TLE hai, "mila → 1" WA hai, do baar `upper_bound` 0 deta hai.

**Sorted list me 2 bounds se gino, 1 search se nahi.**
