## Samasya

**Ek survey team ke paas micrometres me `n` height readings hain, ek benchmark se upar (positive) ya neeche (negative). Sabko sabse oonchi se sabse neechi tak print karo.**

```
Input:
5
170 -40 1200 0 85

Output:
1200 170 85 0 -40
```

1200 sabse ooncha point hai aur −40 akela benchmark se neeche hai, to wo aakhir me aata hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Descending order me sort karna ek line ka kaam lagta hai, aur hai bhi. Ye problem us ek line ko aise likhne ke baare me hai ki wo hamesha sahi rahe, sabse bade values ke liye bhi.

Statement ko tod kar dekho:

- **Har reading print hoti hai.** Kuch nahi hatta, aur repeat hone wale values utni baar print hote hain jitni baar aate hain.
- **Sabse ooncha pehle.** Order descending hai, aam ascending wala nahi.
- **Ek line**, values ek-ek space se alag.

Hal ka dhaancha:

```
list of numbers -> the same numbers, largest first
```

### Input ke sawaal

- Kitni readings? **1 se 5 × 10^4.**
- Kitni badi? **−2 × 10^9 se 2 × 10^9.** Har value 32-bit `int` me aa jaati hai, kyunki `int` 2^31 − 1 = 2147483647 tak jaata hai.
- Par 2 readings ka **difference** 4 × 10^9 ho sakta hai, aur wo `int` me **nahi** aata. Ye yaad rakhna.

### Output ke sawaal

- Kya values repeat ho sakte hain? **Haan.** Barabar values bas ek doosre ke paas baith jaate hain.

## Hal tak pahuncho

Chalo kuch readings haath se sort karte hain.

**Example 1:** 170 −40 1200 0 85 → `1200 170 85 0 -40`.

**Kyun ye example?** Isme positive values, ek 0 aur ek negative hai, to dikhta hai ki −40 0 se neeche hai.

**Example 2:** 2000000000 −2000000000 7 −7 → `2000000000 7 -7 -2000000000`.

**Kyun ye example?** Isme 2 extreme values hain. Unke beech ka gap 4 × 10^9 hai, aur yahi case ek mashhoor comparator ko tod deta hai.

**Example 3:** 5 5 −3 5 −3 0 → `5 5 5 0 -3 -3`.

**Kyun ye example?** Isme repeats hain. Har copy aani chahiye, ek block me.

Observations:

- Ye bas ek sort hai jiska order ulta kar diya gaya hai.
- Library sort O(n log n) hai. Hume sirf use batana hai ki "pehle aana" ka matlab kya hai.

### Brute force

Haath se selection sort: bache hue me sabse bada value dhoondho, print karo, nikaal do, aur dohrao.

```
while the list is not empty:
    j = index of the largest value
    print a[j]
    remove a[j]
```

Ye sahi hai, par ye lagbhag n²/2 comparisons karta hai. 5 × 10^4 readings ke liye ye 10^9 se zyada steps hain. Ek call se behtar kar sakte hain.

### Optimal

Library sort use karo aur use ek **comparator** do. Comparator ek hi sawaal ka jawab deta hai: "kya `x` ko `y` se pehle aana chahiye?" Sabse ooncha pehle ke liye jawab hai "haan jab `x > y`".

- **C++:** `sort(h.begin(), h.end(), [](int x, int y) { return x > y; });`. Lambda `true` deta hai jab `x` ko pehle aana ho. Ye ek strict order hai: `x > x` false hai, jaisa `sort` maangta hai. Library me `greater<int>()` bhi hai, jiska matlab bilkul yahi hai.
- **Java:** `Comparator` ek number deta hai: negative agar `x` pehle aaye, positive agar `y` pehle aaye, 0 agar barabar. `Arrays.sort(h, (x, y) -> Integer.compare(y, x));` negative deta hai jab `y < x`, to bada value pehle jaata hai. Comparator ko objects chahiye, isliye array `Integer[]` hai, `int[]` nahi.

```
sort h with "x before y when x > y"
print h
```

Ab wo lalchane wala galat mod. Bahut log Java comparator ko `(x, y) -> y - x` likhte hain. Ye chhota hai, aur chhote numbers ke liye chalta hai. **Lekin ye galat jawab deta hai!** `y = 2000000000` aur `x = -2000000000` lo. `y - x` ki asli value 4000000000 hai. `int` use rakh nahi sakta, to wo wrap hokar −294967296 ban jaata hai, ek negative number. Ab sort maanta hai ki `y` ko `x` ke baad aana chahiye, to sabse badi reading galat sire par pahunch jaati hai. Example 2 par is program ne `7 -7 -2000000000 2000000000` print kiya: sabse ooncha point aakhir me chhapa.

> **Note:** Comparator ko kabhi `int` values ke subtraction ki tarah mat likho. Java me `Integer.compare(y, x)` use karo, ya C++ me seedha `x > y`. Ye sirf compare karte hain, to kabhi overflow nahi hote.

Wrap theek kyun hota hai? `int` sirf 32 bits rakhta hai. 4000000000 2^31 − 1 se zyada hai, to top bit set ho jaati hai, aur top bit ka matlab hai "negative". 4000000000 − 2^32 = −294967296. Sort comparator ke jawab ka sirf sign padhta hai, aur yahan sign galat hai.

Doosra galat mod dekhna aasaan hai. Seedha `sort(h.begin(), h.end())` sabse chhote se upar sort karta hai. Agar use waise hi print karein, to order maange gaye ka ulta hai. Ya to comparator do, ya sorted list ko peeche se print karo.

> **Note:** JavaScript me `(x, y) => y - x` yahan safe hai. Numbers doubles hain, aur 2^53 tak har poora number exact hai, to 4 × 10^9 ka difference koi dikkat nahi. Wahi lambda ek language me safe hai aur doosri me galat.

Java me ek aur safe tarika hai: `int[]` ko `Arrays.sort` se ascending sort karo aur phir ulta print karo. Isme comparator ki zaroorat hi nahi. Hum yahan comparator use karte hain kyunki ye chapter comparators ke baare me hai.

## Code likho

Pehle sanity checks:

- Kya sabse bada value pehle print hota hai?
- Kya comparator compare karta hai, kabhi subtract nahi?
- Kya saare repeat values print hote hain?
- Kya output ek string me banke ek baar print hota hai?

[[code-tabs]]

C++ `vector<int>` ko lambda `x > y` se sort karta hai. Java `StreamTokenizer` se `Integer[]` me padhta hai aur `Integer.compare(y, x)` se sort karta hai. Python `sort(reverse=True)` use karta hai; uske integers kabhi overflow nahi hote. JavaScript `y - x` use karta hai, jo is size par doubles ke liye exact hai. C `qsort` ko ek function deta hai jo `(x < y) - (x > y)` lautata hai, yahan bhi values ka subtraction nahi.

## Jaancho aur seekho

Chalo code ko pehle sample, 170 −40 1200 0 85, par chalate hain. Dekho sort 1200 ko aage aur −40 ko peeche rakhta hai, aur phir loop unhe usi order me print karta hai.

[[visual:sort-heights-dry-run]]

**Time complexity:** sort ke liye O(n log n) aur print ke liye O(n). Brute force O(n²) tha.

**Space complexity:** readings aur output string ke liye O(n).

Dilchasp baatein:

- **Comparator hi poora program hai.** Sort bana-banaya hai; hamara kaam sirf ye batana hai ki "pehle aana" ka matlab kya hai.
- **Subtraction comparison nahi hai.** `y - x` ka sign tabhi sahi hai jab tak wo type me fit ho.
- **Type maayne rakhta hai.** Wahi `y - x` Java `int` ke liye galat hai, par JavaScript doubles aur Python integers ke liye theek.

Aam galtiyan:

- ±2 × 10^9 ke paas wale values ke liye `(x, y) -> y - x` likhna.
- Seedha `sort` call karke reverse karna bhool jaana.
- `int[]` par `Arrays.sort` ko comparator dena: ye compile nahi hota; ise `Integer[]` chahiye.

Is chapter ke related problems: `sort-by-absolute` (alag key par comparator) aur `kth-after-sort` (sort karo, phir ek jagah chuno).

Interview follow-ups:

- **Agar values `long` hon aur 10^18 tak jaayein?** Tab Java me `Long.compare(y, x)` aur C++ me `long long` par `x > y` use karo. Subtraction to `long` ko bhi overflow kar dega.
- **Agar sirf 3 sabse oonchi readings chahiye?** Sort karke pehli 3 lo, ya C++ me `partial_sort` use karo, jo sirf aage ka hissa sort karta hai.

**Revision card:** descending sort: C++ `sort(..., [](int x, int y) { return x > y; })` ya `greater<int>()`; Java `Arrays.sort(Integer[], (x, y) -> Integer.compare(y, x))`; door-door ho sakne wale `int` values par kabhi `y - x` nahi.

**Comparator ko compare karna hai, subtract nahi.**
