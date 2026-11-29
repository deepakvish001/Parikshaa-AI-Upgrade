## Samasya

**Ek quiz ke `n` scores hain, aur `n` odd hai. Median print karo: wo score jo saare scores ko order me rakhne ke baad theek beech me baithta hai.**

```
Input:
7
62 15 88 40 73 40 91

Output:
62
```

Order me scores hain 15 40 40 62 73 88 91. 62 ke neeche 3 scores hain aur upar 3, to wahi median hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** "Beech wala" ke 2 matlab hain: list ka beech jaise wo type hui, aur order wali list ka beech. Sirf doosra median hai. Sort hi ek ko doosre me badalta hai.

Statement ko tod kar dekho:

- **Scores ko order me rakho** (neeche se upar, ya upar se neeche: odd `n` ke liye beech wahi rehta hai).
- **Beech wala lo.** `n` odd hai to theek ek beech ki jagah hai.
- **Ek number print karo.**

Hal ka dhaancha:

```
list of scores -> sorted list -> the element at the middle index
```

### Input ke sawaal

- Kitne scores? **1 se 99999, aur hamesha odd.**
- Kitne bade? **0 se 10^6.** `int` kaafi se zyada hai.
- Kya scores repeat ho sakte hain? **Haan.** Repeats jitni baar aate hain utni baar gine jaate hain.

### Output ke sawaal

- Sirf median, ek line me.

## Hal tak pahuncho

Chalo kuch medians haath se nikaalte hain.

**Example 1:** 62 15 88 40 73 40 91 → sorted 15 40 40 62 73 88 91 → `62`.

**Kyun ye example?** Input ka beech, index 3 par, 40 hai, jo galat hai. Aur sorted list ke index 4 par 73 hai, wo bhi galat. Sirf **sorted** list ka index 3 62 deta hai.

**Example 2:** 500 → `500`.

**Kyun ye example?** 1 score ho to median wahi score hai. Beech ka index 0 hai, aur 1 aage wala index list ke bahar hai.

**Example 3:** 1000000 0 1000000 0 7 → sorted 0 0 7 1000000 1000000 → `7`.

**Kyun ye example?** Median aisi value ho sakti hai jo sirf ek baar aaye, repeats ke bade blocks ke beech. Yahan input ka beech 1000000 hai, jawab se bahut door.

Observations:

- `n` items ki sorted list me, 0-based index `n / 2` wale item se pehle theek `n / 2` items hain aur uske baad `n / 2` items.
- `n = 7` ke liye: integer division me `7 / 2 = 3`. Index 0, 1, 2 usse pehle hain aur 4, 5, 6 uske baad.
- 1 se ginein to wahi jagah number `(n + 1) / 2` hai, jo `n = 7` ke liye 4 hai. Ye 2 numbers 2 ginti ke tareekon me ek hi jagah ka naam hain.

### Brute force

Sort bilkul nahi: har score `x` try karo, gino kitne scores usse strictly neeche hain aur kitne strictly upar. Median wo score hai jiske har taraf zyada se zyada `n / 2` hon.

```
h = n / 2
for each x in a:
    below = count of y < x
    above = count of y > x
    if below <= h and above <= h: print x and stop
```

"Zyada se zyada" kyun, "theek" kyun nahi? Repeats ke saath, jaise 40 40, kai barabar scores beech ko share karte hain. Ye sahi hai, par ye lagbhag n² comparisons karta hai: 99999 scores ke liye lagbhag 10^10.

### Optimal

Sort karo, phir index `n / 2` padho.

- **C++:** `sort(a.begin(), a.end(), [](int x, int y) { return x < y; });`. Lambda kehta hai "x y se pehle aata hai jab x chhota ho". Ye default `sort` jaisa hi hai, comparator dikhane ke liye likha gaya. Ye strict hai, kyunki `x < x` false hai, to `sort` ke liye ye valid order hai. Phir `a[n / 2]` median hai.
- **Java:** `Integer[]` par `Arrays.sort(a, (x, y) -> Integer.compare(x, y));`. `Integer.compare` negative number deta hai jab `x < y`, to order ascending hai. Ye compare karta hai aur kabhi subtract nahi karta. Saade `int[]` par `Arrays.sort` bina comparator ke wahi order deta hai, aur thoda tez hai.

```
sort a ascending
print a[n / 2]
```

Ab wo lalchane wala galat mod. "Median beech wala hai", to ek jaldi wala program input se seedha `a[n / 2]` padh leta hai. **Lekin ye galat jawab deta hai!** Beech ki jagah me median sirf sort ke baad hota hai. Example 1 par input ke index 3 par 40 hai, par median 62 hai. Example 3 par wahan 1000000 hai, par median 7 hai.

> **Note:** "Beech wala", "pehla" ya "k-th" jaisi koi position padhne se pehle poochho: "kis order me k-th?" Agar jawab "sorted order me" hai, to sort pehle aana chahiye.

Doosra galat mod off-by-one hai. School me student seekhta hai ki 7 numbers ka median "4th wala" hai. Ye 1 se ginti hai. Code me `a[(n + 1) / 2]` likhna 0 se ginta hai, to ye ek jagah aage padh leta hai. Example 1 par ye 62 ki jagah 73 print karta hai. Example 2 par `(1 + 1) / 2 = 1`, jo size 1 ke array ke bahar hai. Java me ye `ArrayIndexOutOfBoundsException` phenkta hai. C++ me ye chupchaap aisi memory padh leta hai jo vector ka hissa nahi.

> **Note:** 1-based jagah `k` 0-based index `k - 1` hai. To 1-based jagah `(n + 1) / 2` index `(n + 1) / 2 - 1` hai, jo `n` odd ho to `n / 2` ke barabar hai.

JavaScript me bhi ek trap hai. Bina comparator ke `a.sort()` values ko **text** ki tarah compare karta hai. Tab "100" "9" se pehle aata hai, kyunki character "1" "9" se pehle aata hai. Numbers ke liye hamesha `(x, y) => x - y` do. Yahan subtraction safe hai, kyunki scores zyada se zyada 10^6 hain.

## Code likho

Pehle sanity checks:

- Kya beech padhne se pehle list sort hoti hai?
- Kya index `n / 2` hai, 0 se ginte hue?
- Kya `n = 1` chalta hai?
- JavaScript me, kya number comparator hai?

[[code-tabs]]

C++ `vector<int>` me padhta hai aur use lambda `x < y` se sort karta hai. Java `StreamTokenizer` se `Integer[]` me padhta hai aur `Integer.compare` se sort karta hai. Python `sort()` use karta hai. JavaScript `(x, y) => x - y` deta hai. C `qsort` ko `(x > y) - (x < y)` ke saath use karta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain. Dekho 7 scores padhe jaate hain, phir sort, phir index 3 62 deta hai.

[[visual:median-scores-dry-run]]

**Time complexity:** sort ke liye O(n log n); beech padhna O(1) hai. Brute force O(n²) tha.

**Space complexity:** scores ke liye O(n).

Dilchasp baatein:

- **Position ka matlab sirf kisi order me hota hai.** Unsorted list ka "beech" bas ek random score hai.
- **0-based aur 1-based dono sahi hain**, bas ek line me unhe milao mat.
- **Yahan sort ki disha maayne nahi rakhti.** Ascending ho ya descending, odd list ka beech wahi score hai.

Aam galtiyan:

- Bina sort kiye beech padhna.
- 0-based language me `a[(n + 1) / 2]` likhna.
- Numbers par JavaScript ka `sort()` bina comparator ke call karna.

Is chapter ke related problems: `kth-after-sort` (koi bhi position, sirf beech nahi) aur `sort-heights-desc` (wahi sort, doosri disha me).

Interview follow-ups:

- **Kya poore sort ke bina median mil sakta hai?** Haan. C++ `nth_element(a.begin(), a.begin() + n / 2, a.end())` average O(n) me sahi value ko index `n / 2` par rakh deta hai. Usse pehle sab bada nahi hai, aur uske baad sab chhota nahi hai.
- **Agar `n` even ho sake to?** Tab 2 beech ki jagah hain, `n / 2 - 1` aur `n / 2`. Statement ko batana hoga ki kaunsa print karna hai, ya unka average. Agar bade `int` values jodo to overflow ka dhyan rakho.

**Revision card:** odd ginti ka median: sort karo (C++ `sort` with `x < y`, Java `Arrays.sort` with `Integer.compare(x, y)`, JS `(x, y) => x - y`), phir `a[n / 2]`. Bina sort input ka beech milta hai (WA); `a[(n + 1) / 2]` 1 jagah aage hai (WA, aur n = 1 ke liye range ke bahar).

**Beech ka index sort ke baad hi median ka matlab rakhta hai.**
