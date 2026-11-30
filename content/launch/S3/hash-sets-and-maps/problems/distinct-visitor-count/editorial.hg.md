## Samasya

**Library ke entry log me `n` member card ids hain, har baar ke liye ek jab koi andar aaya. Print karo ki kitne alag members aaye.**

```
Input:
9
503 117 503 862 117 117 940 862 503

Output:
4
```

Log me 9 entries hain, par sirf 4 alag ids: 503, 117, 862 aur 940. Har member ek baar ginta hai, chahe wo kitni bhi baar aaya ho.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** "Alag members" ka matlab hai "alag ids". Iska matlab "wo members jo sirf ek baar aaye" nahi hai. Member 503 3 baar aaya aur phir bhi 1 member ginta hai.

Statement ko tod kar dekho:

- **Ids padho** usi order me jisme wo log hue.
- **Har id ek baar rakho**, chahe wo kitni bhi baar aaye.
- **Print karo ki tumne kitni ids rakhin.**

Hal ka dhaancha:

```
log of ids -> a set that keeps each id once -> the size of the set
```

### Input ke sawaal

- Kitni entries? **1 se 10^5.**
- Id kitni badi? **1 se 10^9.** Ye `int` me aa jaati hai, jo lagbhag 2.1 · 10^9 tak jata hai.
- Kya ids kisi order me hain? **Nahi.** Wo usi order me hain jisme log andar aaye.

### Output ke sawaal

- Ek integer: alag ids ki ginti. Ye kam se kam 1 hai, kyunki log me kam se kam 1 entry hai.

## Hal tak pahuncho

Chalo kuch logs haath se ginte hain.

**Example 1:** 503 117 503 862 117 117 940 862 503 → `4`.

**Kyun ye example?** Wahi ids door door wapas aati hain, ek doosre ke bagal me nahi. Jo idea sirf padosiyon ko dekhta hai, wo ye miss karega ki shuru wala 503 aur aakhri 503 ek hi member hain.

**Example 2:** 42 → `1`.

**Kyun ye example?** Sabse chhota log: 1 entry, 1 member.

**Example 3:** 1000000000 1000000000 1000000000 7 7 1000000000 → `2`.

**Kyun ye example?** Range ke top wali ids, aur koi id sirf ek baar nahi aati. Member 1000000000 2 alag runs me dikhta hai, aur phir bhi 1 member hai.

Observations:

- Har entry ke liye hume jawab dena hai "kya maine ye id pehle hi gin li?".
- Entries ka order jawab ke liye maayne nahi rakhta. Log ko shuffle karo aur ginti wahi rehti hai.
- Jo container ek value ko 2 baar store karne se mana karta hai, uska size hi jawab hai. Yahi to set hai.

### Brute force

Har position `i` ke liye har pehli position `j` check karo. Agar kisi pehli position par same id nahi hai, to ye naye member ki pehli visit hai, to ise gino.

```
count = 0
for i = 0 .. n-1:
    if no j < i has a[j] == a[i]: count = count + 1
print count
```

Ye sahi hai. Par jab saari ids alag hon, ye lagbhag n² / 2 comparisons karta hai: 10^5 entries ke liye 5 · 10^9. Ye bahut zyada dheema hai.

### Optimal

Har id ko hash set me daalo aur uska size print karo.

```
seen = empty set
for each id v: add v to seen
print size of seen
```

Hash set me add karna aur usme lookup karna average O(1) hai. Set id ko hash karke ek slot me le jata hai aur sirf wahi slot check karta hai. Agar id pehle se wahan hai, to kuch nahi badalta. Worst case me bahut saari ids ek slot me gir sakti hain aur ek operation O(n) ka ho jata hai, par iske liye khaas banaya input chahiye. Aage ka ek chapter unhe sambhalta hai. Normal data par poora program O(n) hai.

- **C++:** `unordered_set<int> seen;` phir har id ke liye `seen.insert(v)` aur `seen.size()` print karo. Pehle se maujood id par `insert` kuch nahi karta. Hamara code nayi ids ko repeats se alag karne ke liye `seen.count(v)` bhi use karta hai; `count` sirf padhta hai aur kabhi add nahi karta.
- **Java:** `HashSet<Integer> seen = new HashSet<>();` ke saath `seen.add(v)` aur `seen.size()`. Har `int` ek `Integer` object me box hota hai. Isme thodi memory aur time lagta hai, par 10^5 ids koi dikkat nahi.

Ab lalchaane wala galat mod. "Jahan id badalti hai wahan naya member shuru hota hai", to ek jaldi wala program wo jagahein ginta hai jahan `a[i] != a[i - 1]`, plus 1. **Lekin ye galat jawab deta hai!** Ye idea tabhi chalta hai jab barabar ids ek doosre ke bagal me hon, jo sort ke baad sach hai. Example 1 me id 7 baar badalti hai, to ye 4 ki jagah 8 print karta hai.

> **Note:** "Changes gino" ek **sorted** list ke liye sahi tareeka hai. Hamara C solution aise hi kaam karta hai: C ki library me hash set nahi hai, to wo pehle ids ko O(n log n) me sort karta hai aur phir changes ginta hai.

Doosra galat mod container ka hai. Python me student `seen = []` likhta hai aur `if v not in seen` check karta hai. Jawab sahi hai, par list par `in` poori list chalta hai. 10^5 alag ids ke saath ye lagbhag 5 · 10^9 steps hain. `[]` ko `set()` me badalne se har check average O(1) ho jata hai.

> **Note:** `x in container` likhne se pehle poochho ki iski keemat kya hai. List ke liye O(n) hai. Hash set ke liye average O(1).

Teesri galatfahmi hai "alag" ko "sirf ek baar aaya" padhna. Jin ids ka count theek 1 hai unhe ginne se example 1 par 1 milta hai (sirf 940) aur example 3 par 0.

## Code likho

Pehle sanity checks:

- Kya har id ek baar gini jaati hai, chahe kitni bhi baar aaye?
- Kya container hash set hai, list nahi?
- Kya 1 entry wala log 1 print karta hai?

[[code-tabs]]

C++ `unordered_set<int>` ko `count` aur `insert` ke saath use karta hai, phir size print karta hai. Java `HashSet<Integer>` use karta hai. Python `set` use karta hai. JavaScript numbers ka `Set` use karta hai, jo yahan exact hai kyunki ids zyada se zyada 10^9 hain. C `qsort` se sort karta hai aur changes ginta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain. Dekho set sirf tab badhta hai jab id nayi ho, aur jab id wapas aaye to wahi rehta hai.

[[visual:distinct-visitors-dry-run]]

**Time complexity:** average O(n): har entry par 1 set operation. Brute force O(n²) tha; C ka sort O(n log n) hai.

**Space complexity:** O(d), jahan `d` alag ids ki ginti hai, zyada se zyada `n`.

Dilchasp observations:

- **Jawab log ke order par depend nahi karta.** Ye ishara hai ki set, jiska koi order nahi, kaafi hai.
- **Set ka size muft me mili ginti hai.** Alag counter ki kabhi zaroorat nahi.
- **Sort karna usi jawab tak doosra raasta hai.** Ye ek log factor dheema hai par hashing nahi chahiye.

Aam galtiyan:

- Bina sort ke padosiyon ke beech changes ginna.
- List aur `in` use karna, jo har check par O(n) hai.
- Sirf ek baar aane wali ids ginna.

Is chapter ke related problems: `first-repeat-ticket` (wahi set, par pehli aisi id par ruk jaate ho jo pehle se usme hai) aur `frequency-of-frequencies` (ek map jo ginta hai ki har id kitni baar aati hai).

Interview follow-ups:

- **Agar ids zyada se zyada 10^6 hoti?** Tab ek simple array `bool visited[1000001]` chalta hai: bilkul hashing nahi, aur har check worst case me bhi O(1).
- **Agar log memory me rakhne ke liye bahut bada ho?** Exact jawab ke liye har alag id yaad rakhni padti hai. Agar andaaza kaafi hai, to aise sketches hain jo kuch kilobytes lete hain aur lagbhag 2 percent galat hote hain.

**Revision card:** alag ids gino: har id `unordered_set<int>` / `HashSet<Integer>` me daalo aur size print karo. Average O(n). Bina sort changes ginna (WA), list ke saath `in` (TLE), aur ek baar aayi ids ginna (WA) sab fail hote hain.

**Set har id ek baar rakhta hai, isliye uska size hi jawab hai.**
