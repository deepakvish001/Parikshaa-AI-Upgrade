## Samasya

**`n` bachche ek line me khade hain jinki lambaiyan `h_1 … h_n` hain. Ek walk aage se peeche jaati hai aur padosiyon ki har us jodi ko swap karti hai jisme aage wala bachcha strictly lamba ho. Walks tab tak dohraati hain jab tak ek walk me koi swap na ho. Walks gino, aakhri bina swap wali bhi; 1 bachche par answer 0 hai.**

```
Input:
6
150 140 160 130 155 135

Output:
5
```

Walks 1 se 4 me se har ek kam se kam ek swap karti hai. Walk 4 ke baad line `130 135 140 150 155 160` hai. Walk 5 koi swap nahi karti, aur wahi Mrs. Kaur ko rukne ko kehti hai. To 5 walks hain.

## Samasya samjho

> **Note:** "Aakhri wala bhi shaamil" wali ginti jaan-boojh kar ek off-by-one jaal hai. Code likhne se pehle 3 sabse chhote cases ka answer tay karo: 1 bachcha, sorted line, aur bina order ke 2 bachche.

Statement ko tod kar dekho:

- **Ek walk bubble sort ka ek pass hai.** Wo saari `n − 1` padosi jodiyan aage se peeche dekhti hai.
- **Strictly lamba swap karta hai.** Barabar lambaiyan rehti hain.
- **Rukne ka rule early stop hai.** Bina swap wali walk ke baad line sorted hai aur wo rukti hain.
- **Wo aakhri walk gini jaati hai.** To 2 ya zyada bachchon ki sorted line 1 deti hai, 0 nahi.
- **1 bachcha 0 deta hai.** Koi jodi nahi, to koi walk hoti hi nahi.

Hal ka dhaancha:

```
heights -> one number, the walks of bubble sort with an early stop
```

### Input ke sawaal

- Kitne bachche? **1 se 2000.**
- Lambaiyan? **1 se 3000 mm**, aur barabar lambaiyan allowed hain.

### Output ke sawaal

- Sabse bada answer kya hai? Hum dekhenge ki wo `n` hai, jab sabse chhota bachcha aakhir me khada ho. Ye chhota number hai, `int` kaafi hai.
- 3 chhote cases: 1 bachcha → **0**; sorted line → **1**; `9 4` → **2** (ek walk jo swap karti hai, ek jo check karti hai).

## Hal tak pahuncho

Chalo kuch lines haath se chalate hain.

**Example 1:** sample → 5. 135 lambai wale bachche ko dekho, jo index 5 se shuru karta hai. Walk 1 160 ko peeche tak le jaati hai aur 160 ko 135 se swap karti hai, to 135 ab index 4 par hai. Walk 2 155 ko uske paar le jaati hai: index 3. Walk 3: index 2. Walk 4: index 1, aur line sorted hai. Walk 5 check karti hai.

**Kyun ye example?** Ye mukhya baat dikhata hai: peeche ke paas wala chhota bachcha har walk me sirf **1 jagah** aage aata hai. 135 ke aage 4 lambe bachche the, aur use theek 4 swap wali walks chahiye thi.

**Example 2:** `190 120 130 140 150` → 2.

**Kyun ye example?** Aage wala lamba bachcha walk 1 me 4 swaps karta hai, sab ek hi walk me, kyunki lamba bachcha ek walk me jitna chahe peeche ja sakta hai. Swaps bahut, walks sirf 2. To walks ginna swaps ginna nahi hai.

**Example 3:** `150` → 0.

**Kyun ye example?** Statement ise tay karta hai: koi jodi nahi, koi walk nahi. Bahut se simple programs yahan 1 print karte hain.

Observations:

- Lamba bachcha ek walk me **kai** jagah peeche ja sakta hai. Chhota bachcha har walk me **zyada se zyada 1** jagah aage aata hai.
- To walks un chhote bachchon se tay hoti hain jinhe aage aana hai, lambe walon se nahi.
- Agar sabse chhota bachcha aakhir me hai, to uske aage `n − 1` lambe bachche hain, to use `n − 1` swap wali walks chahiye aur answer `n` hai, sabse bada mumkin.

### Brute force

Theek wahi simulate karo jo statement kehta hai:

```
if n == 1: print 0
walks = 0
repeat:
    walks = walks + 1
    swapped = false
    for j in 0 .. n - 2:
        if h[j] > h[j + 1]:
            swap h[j], h[j + 1]
            swapped = true
    until not swapped
print walks
```

Har walk `n − 1` comparisons hai, aur zyada se zyada `n` walks hain, to `n = 2000` ke liye zyada se zyada lagbhag 4 million steps. Ye kaafi tez hai, aur apne aap me ek sahi answer hai.

### Optimal

Kya hum kisi ko hilaaye bina number paa sakte hain? Koi bhi bachcha `i` lo aur `t` ko uske aage ke **strictly lambe** bachchon ki ginti maano.

- Ek walk me `i` ke aage walon me se sabse lamba bachcha kadam kadam peeche le jaaya jaata hai jab tak wo `i` tak na pahunche. Agar wo `i` se lamba hai, to wo `i` se ek baar swap karta hai aur aage badhta hai. To `i` theek 1 jagah aage aata hai, aur theek 1 lamba bachcha uske paar gaya. `t` theek 1 se ghatta hai.
- Agar `t = 0`, to aage koi lamba nahi, aur `i` aage nahi aata.

To bachcha `i` theek `t` walks me swaps me hissa leta hai. Line tab sorted hai jab har `t` 0 ho, jo `max t` walks ke baad hota hai, aur 1 aur walk koi swap nahi dekhti:

```
answer = (max over all children of t) + 1, or 0 when n = 1
```

Sample par check karo: ginti 0, 1, 0, 3, 1, 4 hai, sabse badi 4, aur 4 + 1 = 5. Sample 2 par wo 0, 1, 1, 1, 1 hai, to 2.

Har bachche ke liye do loops se `t` ginna O(n²) hai, simulation jaisa hi worst case. To seedhe kahein, yahan ye tez nahi hai. Iski keemat ye hai ki ye answer **samjhaata** hai, haath se check karna aasaan hai, aur kuch nahi hilaata.

Ab lalchaane wale galat raaste.

**Galat raasta 1: check wali walk bhool jaana.** Sirf swap wali walks ginne se sample par 4 aata hai. **Par ye galat answer deta hai!** Statement aakhri walk bhi ginta hai.

**Galat raasta 2: har `n` ke liye `do-while`.** Ye hamesha 1 walk karta hai, to 1 bachcha 0 nahi, 1 print karta hai.

**Galat raasta 3: textbook loop `for (i = 0; i < n − 1; i++)` `break` ke saath.** Wo loop kabhi `n − 1` se zyada walks nahi chalata. `2 3 4 5 1` par sorting 4 swap wali walks leti hai, loop khatam hota hai, aur 5th check wali walk kabhi nahi hoti: ye 5 ki jagah 4 print karta hai.

> **Note:** Sorting ke liye textbook loop theek hai, kyunki `n − 1` passes hamesha sort kar dete hain. Is statement me walks ginne ke liye wo galat hai. Loop dobara use karne se pehle padho ki kya gina ja raha hai.

## Code likho

Pehle sanity checks:

- Kya `n = 1` 0 print karta hai?
- Kya sorted line 1 print karti hai?
- Kya lambe ka test strict hai, `h[j] > h[i]`?
- Kya aakhri `+ 1` sirf `n > 1` par juda hai?
- Kya `2 3 4 5 1` 5 print karta hai?

C++ program:

```cpp
int best = 0;
for (int i = 0; i < n; i++) {
    int t = 0;
    for (int j = 0; j < i; j++)
        if (h[j] > h[i]) t++;
    if (t > best) best = t;
}
int passes = n > 1 ? best + 1 : 0;
cout << passes << '\n';
```

Wahi Java me:

```java
int best = 0;
for (int i = 0; i < n; i++) {
    int t = 0;
    for (int j = 0; j < i; j++)
        if (h[j] > h[i]) t++;
    if (t > best) best = t;
}
int passes = n > 1 ? best + 1 : 0;
System.out.println(passes);
```

[[code-tabs]]

Agar tumhe simulation pasand hai, to yahan wo bhi utna hi theek hai. Walk counter walk loop ke shuru me likho aur 3 chhote cases test karo.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur har bachche ka `t` dekhte hain.

[[visual:assembly-walks-dry-run]]

**Time complexity:** ginti ke liye O(n²), aur simulation ke liye bhi worst case me O(n²).

**Space complexity:** lambaiyon ke liye O(n).

Tests jo edge cases cover karte hain:

- 1 bachcha (0), sorted line (1), saari lambaiyan barabar (1).
- Sabse chhota bachcha aakhir me (sabse bada answer, `n`), 5 bachchon ke liye bhi aur 2000 ke liye bhi.
- Sabse lamba bachcha pehle: bahut swaps, 2 walks.
- Aage ya peeche ek jodi out of order: 2 walks.
- `2 2 2 2 2 1`: barabar lambe bachche, aur chhote ko saare 5 ke paar jaana hai.

Aam galtiyan:

- Aakhri walk chhod dena.
- Ek bachche ke liye 1 print karna.
- Walks ko `n − 1` par rok dena.
- Walks ki jagah swaps ginna.

Is chapter ke related problems: `bubble-swap-tally` isi sort ke swaps ginta hai, aur `after-k-bubble-rounds` diye gaye passes ke baad line print karta hai.

Interview follow-ups:

- **Ek walk kya guarantee karti hai?** Line ka sabse lamba bachcha peeche hai. `k` walks ke baad aakhri `k` jagah final hain.
- **Kya answer O(n log n) me mil sakta hai?** Haan: stable sort har bachche ki final jagah batata hai, aur kisi bhi bachche ko aage aane ki sabse badi doori wahi number hai jo sabse bada `t`.

**Revision card:** walks = 1 + kisi bachche ke aage strictly lambe bachchon ki sabse badi ginti; `n = 1` par 0; sorted line par 1; sabse chhota aakhir me ho to `n`.

**Chhota bachcha har pass me ek jagah aage rengta hai, to jis bachche ke aage sabse zyada lambe bachche hain wahi tay karta hai ki bubble sort kitna chalega.**
