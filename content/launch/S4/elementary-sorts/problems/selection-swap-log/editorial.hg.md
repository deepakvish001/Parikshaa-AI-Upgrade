## Samasya

**`n` lot numbers `w[1..n]` ko selection sort se sort karo. Pass `i` me places `i..n` ke sabse chhote number ki pehli place `j` dhoondho; agar `j ≠ i`, to places `i` aur `j` swap karo aur `i j` likho. Har likhi line print karo, phir swaps ki ginti.**

```
Input:
6
3 1 2 2 5 4

Output:
1 2
2 3
3 4
5 6
4
```

Pass 1 place 2 se 1 ko aage laata hai. Pass 2 place 3 se ek 2 laata hai, dono 2 me se pehla. Pass 3 doosra 2 place 4 se laata hai. Pass 4 dekhta hai ki 3 pehle se `3 5 4` me sabse chhota hai, to kuch nahi likha jaata. Pass 5, 5 aur 6 ko swap karta hai. Ye 4 swaps hain.

## Samasya samjho

Seedhe code par mat koodo. Ye task pura simulation hai, to rule ki har detail exact honi chahiye.

Statement ko tod kar dekho:

- **`n - 1` passes hain.** Pass `i` place `i` ko fix karta hai. Pass `n - 1` ke baad aakhri crate apne aap jagah par hota hai.
- **Minimum places `i..n` se liya jaata hai,** wo hissa jo abhi fix nahi hua, kabhi poore rack se nahi.
- **Tie par pehli place jeet-ti hai.** Agar sabse chhota number places 3 aur 4 par hai, to `j = 3`.
- **`j = i` wala pass kuch nahi likhta.** Ye "`i` ko `i` se swap karo" nahi hai; ye koi swap hi nahi hai.
- **Positions 1-based hain,** aur ginti aakhir me aati hai.

Hal ka dhaancha:

```
for each pass i: j = first minimum of i..n -> if j != i: swap, write "i j" -> finally write the count
```

> **Note:** Simulation task me output steps ka record hai, sirf aakhri nateeja nahi. 2 programs rack ko sahi sort kar ke bhi alag logs print kar sakte hain. Isliye tie ka rule aur skip ka rule utne hi zaroori hain jitna sorting.

### Input ke sawaal

- Kitne crates? **1 se 2000.** `n = 1` me koi pass nahi.
- Lot number kitna bada? **1 se 10^9.** `int` kaafi hai; hum unhe sirf compare aur move karte hain.
- Kya numbers dohra sakte hain? **Haan.** Isi liye tie ka rule hai.

### Output ke sawaal

- Kitni lines? **Swaps ki ginti plus 1.** Zyada se zyada `n - 1` swaps, kyunki har pass zyada se zyada 1 karta hai.
- Agar kuch na hile to? **Sirf line `0`.**
- Kya log unique hai? **Haan.** Rule har `j` tay karta hai.

## Hal tak pahuncho

Chalo kuch racks haath se chalate hain.

**Example 1:** `3 1 2 2 5 4` → `1 2`, `2 3`, `3 4`, `5 6`, phir 4.

**Kyun ye example?** Isme dohraaya hua minimum hai (places 3 aur 4 par 2), to pehli-place ka rule pass 2 tay karta hai. Isme pass 4 bhi hai, jahan crate pehle se jagah par hai aur kuch nahi likha jaata.

**Example 2:** `5 5 7 9` → sirf 0.

**Kyun ye example?** Sorted rack: har pass `j = i` paata hai. Barabar 5 check karte hain ki "pehle se sabse chhota" me wo case bhi aata hai jahan baad ke crate ka number same ho.

**Example 3:** `8 6 4 2` → `1 4`, `2 3`, phir 2.

**Kyun ye example?** Ulta rack worst case lagta hai, par yahan selection sort apne pehle swaps me har baar 2 places fix karta hai: `1 4` ke baad 8 pehle se end par hai. Ise sirf 2 swaps chahiye, 3 nahi.

Ab Example 1 ki pass-dar-pass state:

- Pass 1, places 1..6 `3 1 2 2 5 4`: sabse chhota 1 place 2 par. Swap → `1 3 2 2 5 4`.
- Pass 2, places 2..6 `3 2 2 5 4`: sabse chhota 2, pehli baar place 3 par. Swap → `1 2 3 2 5 4`.
- Pass 3, places 3..6 `3 2 5 4`: sabse chhota 2 place 4 par. Swap → `1 2 2 3 5 4`.
- Pass 4, places 4..6 `3 5 4`: sabse chhota 3 place 4 par. Skip.
- Pass 5, places 5..6 `5 4`: sabse chhota 4 place 6 par. Swap → `1 2 2 3 4 5`.

### Brute force

Sabse seedha program har pass 2 kadam me karta hai: baaki rack ki copy lo, library call se uska minimum lo, phir us value ki pehli place ke liye dobara search karo.

```
for i = 1 to n - 1:
    m = min(w[i..n])
    j = first place of m in w[i..n]
    if j != i: swap w[i], w[j]; write "i j"
write the count
```

Ye sahi hai aur is par bharosa karna aasan hai, kyunki "pehli place" seedhe left se shuru hone wale search se aati hai. Iski keemat har pass me lagbhag 2 scans hai, kul lagbhag `n²` steps: `n = 2000` ke liye 4 · 10^6. Yahan ye theek hai. Is task me dhoondhne ko koi tez idea nahi hai: log ko har pass ke baad ki state chahiye, to hume sach me har pass chalana hi padega.

### Optimal

Saaf version minimum aur uski pehli place 1 scan me dhoondhta hai. `j = i` se shuru karo, `k = i + 1 .. n` chalo, aur `j` ko tabhi hilao jab `w[k] < w[j]`, **strictly chhota**. Baad me aane wali barabar value `j` ko nahi hilaati, to `j` pehle minimum par hi rehta hai.

```cpp
for (int i = 1; i < n; i++) {
    int j = i;
    for (int k = i + 1; k <= n; k++)
        if (a[k] < a[j]) j = k;      // strict: the first minimum stays
    if (j == i) continue;            // already in place: write nothing
    swap(a[i], a[j]);
    swaps++;
    cout << i << " " << j << "\n";
}
cout << swaps << "\n";
```

```java
for (int i = 1; i < n; i++) {
    int j = i;
    for (int k = i + 1; k <= n; k++)
        if (a[k] < a[j]) j = k;      // strict: the first minimum stays
    if (j == i) continue;            // already in place: write nothing
    int t = a[i]; a[i] = a[j]; a[j] = t;
    swaps++;
    out.append(i).append(' ').append(j).append('\n');
}
out.append(swaps).append('\n');
```

Ab lalchaane wala galat mod. "Minimum to sabse chhota hai, to `<=` ya `<` se farak nahi padna chahiye." **Par ye galat jawab deta hai!** `<=` ke saath `j` har barabar value par chala jaata hai jo use milti hai, to wo **aakhri** minimum par khatam hota hai. `1 2 1` par pass 1 ko place 1 ka 1 milna chahiye aur kuch nahi likhna chahiye. `<=` ke saath `j` place 3 par khatam hota hai aur log me `1 3` aata hai, 2 barabar crates ka swap jiske paise porters ko milte hain aur jiski kisi ko zaroorat nahi thi.

> **Note:** Java me `int[]` ke 2 elements ke liye koi `swap` nahi hai. Helper `static void swap(int x, int y)` compile hota hai par sirf apni copies swap karta hai, kyunki Java `int` ko value se pass karta hai. Array kabhi nahi badalta, har agla pass purana rack dekhta hai, aur log doosri line se galat ho jaata hai. 3 assignments wahin likho, ya array aur 2 indices pass karo.

## Code likho

Pehle sanity checks:

- Kya pass `i` sirf places `i..n` scan karta hai?
- Kya comparison strict `<` hai, taaki pehla minimum rahe?
- Kya `j == i` wala pass bina kuch likhe skip hota hai?
- Kya print hui places 1-based hain, aur ginti aakhri line par?
- Kya swap array ke elements ka asli swap hai?

[[code-tabs]]

C++, Java aur C 1-based array use karte hain aur `i` aur `j` seedhe print karte hain. Python aur JavaScript 0-based list use karte hain aur `i + 1` aur `j + 1` print karte hain. C++ `swap(a[i], a[j])` use karta hai; Python `a[i], a[j] = a[j], a[i]` se swap karta hai; Java, C aur JavaScript ek temporary variable use karte hain. Har program lines ikattha karta hai aur aakhir me print karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur 4 swaps aur 1 skip hua pass dekhte hain.

[[visual:swap-log-dry-run]]

Pass 2 dhyan se dekho: scan ko place 3 ka 2 pehle milta hai aur wo use rakhta hai, chahe ek aur 2 place 4 par intezaar kar raha ho. Pass 4 wo pass dikhata hai jo kuch nahi likhta.

**Time complexity:** O(n²). Pass `i` `n - i` comparisons karta hai, to kul lagbhag `n² / 2`, `n = 2000` ke liye 2 · 10^6. Zyada se zyada `n - 1` swaps hote hain, jo selection sort ki mashhoor taakat hai: kam moves, bahut comparisons.

**Space complexity:** rack aur log ke liye O(n).

Dilchasp baatein:

- **Selection sort zyada se zyada `n - 1` swaps karta hai,** input kuch bhi ho. Bubble sort lagbhag `n² / 2` kar sakta hai. Isiliye ye bhaari crates ke liye theek hai.
- **Comparisons input par nirbhar nahi.** Sorted rack bhi `n² / 2` comparisons leta hai; selection sort me early stop nahi hai.
- **Tie ka rule stability tay karta hai.** Pehle minimum ke saath bhi, door ka swap kisi crate ko barabar wale ke upar se kudaa sakta hai, to selection sort stable nahi hai. Task `stable-result-check` theek yahi poochhta hai ki sorted order kab barabar keys ko jagah par rakhta hai.

Aam galtiyan:

- Scan me `<=`, jo aakhri minimum chunta hai.
- Jis pass me kuch hilana nahi, usme `i i` likhna.
- Java ka `swap(int x, int y)` helper jo kuch nahi badalta.
- Har pass me place `i` ki jagah place 1 se scan karna.
- 0-based places print karna.

Tests jo edge cases cover karte hain: `n = 1`, dono order me aur barabar 2 crates, saare barabar, dohraaya hua minimum, jagah par khada crate jiske number ki baad me copy hai, 1 se ghumaaya rack (har pass me swap, `n - 1` lines), ek hi swap wale racks, aur sirf 2 ya 3 alag numbers wale bade racks.

Interview ke follow-ups:

- **Agar rack bade se chhote me sort karna ho to?** Strict `>` se pehla maximum chuno.
- **Kya log ke bina swaps ki wahi ginti mil sakti hai?** Haan: `j ≠ i` wale passes gino; ye phir bhi O(n²) comparisons hai.

**Simulation me log hi jawab hai: tie ka rule, skip ka rule aur khud swap bilkul sahi karo.**
