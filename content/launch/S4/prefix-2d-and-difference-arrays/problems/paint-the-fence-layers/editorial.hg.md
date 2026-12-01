## Samasya

**Ek fence me `n` planks hain. `m` volunteers me se har ek planks `l` se `r` tak ek baar paint karta hai, har plank par 1 parat jodta hai. Wo planks gino jin par aakhir me kam se kam `k` parten hain.**

```
Input:
10 4 2
1 5
3 7
4 4
6 10

Output:
5
```

4 ranges planks 1 se 10 ko ye parten deti hain: `1 1 2 3 2 2 2 1 1 1`. Planks 3, 4, 5, 6 aur 7 par 2 ya zyaada parten hain. Ye 5 planks hain, to hum 5 print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki ek volunteer kya karta hai, aur hum theek kya gin rahe hain.

Range `l r` wala volunteer **plank `l` se `r` tak har plank ko chhoota hai, dono sire shaamil**. Un har plank ko **theek 1 parat aur** milti hai. Aur kuch nahi badalta. To saare `m` volunteers ke baad, plank `i` ki parten seedhe **un ranges ki ginti hain jo `i` ko contain karti hain**.

Phir hum ginte hain. Teacher ko **kam se kam `k` parten** chahiye. `k` parton wala plank gina jaata hai. `k + 1` parton wala plank bhi gina jaata hai. Sirf `k` se kam parton wale planks chhoot te hain. Ye shabd "kam se kam" hi poora sawaal hai, to ise do baar padho.

Ab wo details jo output tay karti hain:

- **Planks 1 se `n` tak numbered hain.** Range kabhi fence se bahar nahi jaati: `1 ≤ l ≤ r ≤ n`.
- **Range ek hi plank ki ho sakti hai,** jab `l = r`. Us plank ko phir bhi apni parat milti hai.
- **Ranges overlap kar sakti hain, ek-doosre ke andar ho sakti hain, ya bas chhoo sakti hain.** Ranges `1 2` aur `3 4` chhooti hain, par koi plank dono me nahi hai.
- **Jawab 0 ho sakta hai.** Agar koi plank `k` parton tak nahi pahunchta, to hum 0 print karte hain. Ye `n` bhi ho sakta hai, jab har plank `k` tak pahunche.
- **Hum 1 number print karte hain,** parten khud nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read the m ranges -> find the coats on every plank -> count the planks with coats >= k -> print the count
```

> **Note:** Statement me comparison wale shabdon ko underline karo: "kam se kam", "se zyaada", "theek", "zyaada se zyaada". Har ek code me alag operator hai (`>=`, `>`, `==`, `<=`), aur galat chunna ek chupa bug hai jo kai tests phir bhi pass kar leta hai.

### Input ke baare me sawaal

- Kitne planks? **1 se 10^6 tak.**
- Kitne volunteers? **1 se 5 · 10^4 tak.**
- Range kitni lambi? **1 plank se poori fence tak.** `l = r` aur `l = 1, r = n` dono allowed hain.
- Kya `k` volunteers ki ginti se bada ho sakta hai? **Nahi.** `1 ≤ k ≤ m`, to kisi plank ka `k` tak pahunchna kam se kam mumkin hai.
- Parton ki ginti kitni badi ho sakti hai? **Zyaada se zyaada `m = 5 · 10^4`.** Ye aaraam se `int` me aa jaati hai, to yahan 64-bit type nahi chahiye.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan.** Ginti hamesha hoti hai, 0 ho tab bhi.
- Sabse bada jawab kya? **`n`,** jab har plank par kam se kam `k` parten hon.
- Kya kai output sahi ho sakte hain? **Nahi.** Ginti ek hi number hai.

Chhote sawaal, par har ek code badalta hai: arrays ka size, comparison, aur kya hume `long long` chahiye.

Ab kaam samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 10, k = 2`, ranges `1 5`, `3 7`, `4 4`, `6 10` → `5`.

**Kyun ye example?** Isme overlaps hain, ek 1-plank range (`4 4`) hai, aur ek range aakhri plank par khatam hoti hai (`6 10`). Plank 4 ko 3 parten milti hain, `k` se zyaada, to ye "kam se kam" test karta hai, "theek" nahi. Ye itna chhota hai ki kaagaz par ban jaaye.

**Example 2:** `n = 5, k = 2`, ranges `1 5`, `2 5`, `5 5` → `4`.

**Kyun ye example?** Har range plank 5 par khatam hoti hai, fence ka aakhri plank. Parten `1 2 2 2 3` hain. Yahan range ka ant array ka kinara hai, aur hum dekhenge ki iske liye 1 extra box chahiye.

**Example 3:** `n = 6, k = 2`, ranges `1 2`, `3 4`, `5 6` → `0`.

**Kyun ye example?** Ranges chhooti hain, par kabhi overlap nahi karti. Har plank par theek 1 parat hai, to koi plank 2 tak nahi pahunchta. Jawab 0 hai, aur code ko use print karna hai, khaali nahi chhodna.

Chalo Example 1 par plank 1 se shuru karte hain aur haath se ginte hain, dheema aur pakka tareeka. Har plank ke liye hum har range se poochte hain "kya tum mujhe contain karti ho?":

- Plank 1: sirf `1 5` ise contain karti hai. 1 parat.
- Plank 2: sirf `1 5`. 1 parat.
- Plank 3: `1 5` aur `3 7`. 2 parten. Gina jaata hai.
- Plank 4: `1 5`, `3 7` aur `4 4`. 3 parten. Gina jaata hai.
- Plank 5: `1 5` aur `3 7`. 2 parten. Gina jaata hai.
- Plank 6: `3 7` aur `6 10`. 2 parten. Gina jaata hai.
- Plank 7: `3 7` aur `6 10`. 2 parten. Gina jaata hai.
- Planks 8, 9, 10: sirf `6 10`. Har ek par 1 parat.

5 planks gine jaate hain. Yahi shabdon me brute force hai.

Observations:

- **Plank ki parten sirf is par nirbhar hain ki kitni ranges use contain karti hain.** Volunteers kis kram me aate hain, isse fark nahi padta.
- **Har range padosiyon ke ek block me same amount, 1, jodti hai.** Ye ek **range update** hai, aur is chapter me theek iske liye ek auzaar hai.
- **Hume beech ke kisi pal ki parten nahi chahiye.** Hum unhe sirf ek baar padhte hain, saari painting ke baad. Yahi sasta tareeka mumkin banata hai.
- **Jawab ko har plank ki parten chahiye,** to hume kam se kam saare `n` planks ek baar dekhne padenge.

### Brute force

Seedha tareeka wahi karta hai jo volunteers karte hain: paint.

```
coats = array of n + 1 zeros
for each range l r:
    for p = l to r:
        coats[p] = coats[p] + 1
answer = 0
for p = 1 to n:
    if coats[p] >= k: answer = answer + 1
print answer
```

Ye saaf sahi hai: loops ke baad `coats[p]` theek un ranges ki ginti hai jo `p` ko contain karti hain.

Ye kitna dheema hai? Painting loop har range ke liye `r - l + 1` kadam karta hai. Sabse bure case me har volunteer lagbhag poori fence paint karta hai. Tab ye lagbhag `m · n = 5 · 10^4 · 10^6 = 5 · 10^10` jod hain. Tez C++ bhi ek second me lagbhag 10^9 simple kadam karta hai, to isko lagbhag ek minute chahiye, aur limit 1 second hai. Hamari machine par is loop ke C++ version ne aise 1 test par lagbhag 16 second liye. Hamare tests me aisi fences hain jahan har volunteer 90% se zyaada planks paint karta hai, to ye hal wahan sach me fail hota hai. Chhote tests par ye accha checker hai.

> **Note:** "Har operation poori range ko chhoota hai" chetaavni ka nishaan hai. Agar operations kai hain aur har ek lamba ho sakta hai, to kul kaam (operations ki ginti) × (length) hai, aur yahi guna tumhe 10^8 se 10^9 ke saamne rakhna hai.

### Optimal

Barbaadi ye hai ki 900 000 planks paint karne wala volunteer 900 000 kadam leta hai, jabki wo saare kadam ek hi kaam karte hain: 1 jodna. Hum har volunteer ko **2 kadam** me likhna chahte hain, range kitni bhi lambi ho.

Idea ye hai. Socho tum fence ke saath plank 1 se plank `n` tak chal rahe ho, haath me ek counter `cur` = "yahan kitne volunteers paint kar rahe hain". Range `l r` wala volunteer plank `l` par **judta** hai aur plank `r` ke baad, yaani plank `r + 1` par, **chala jaata** hai. To har volunteer ke sirf 2 events yaad rakhne hain:

```
d[l]     += 1      // from plank l on, 1 more coat
d[r + 1] -= 1      // from plank r + 1 on, that coat is gone
```

Ye array `d` hi **difference array** hai. Phir hum chalte hain:

```
cur = 0
for i = 1 to n:
    cur = cur + d[i]        // cur is now the coats on plank i
```

**Running sum parten kyun deta hai?** Plank `i` par running sum `d[1] + d[2] + ... + d[i]` har us range ke liye +1 jodta hai jo `i` par ya usse pehle shuru hui, aur har us range ke liye -1 jiska end mark `r + 1` `i` par ya usse pehle hai, yaani har range jiska `r < i`. Jo bachta hai wo un ranges ki ginti hai jinka `l ≤ i` aur `r ≥ i`. Yahi theek wo ranges hain jo `i` ko contain karti hain. To plank `i` par `cur` plank `i` ki parten hai.

Ab indices ka ek sawaal: `r + 1` kyun, `r` kyun nahi? Kyunki plank `r` range ke **andar** hai. Use apni parat milni chahiye. Parat uske baad rukti hai. Agar hum `d[r] -= 1` likhte, to running sum plank `r` par hi gir jaata, aur plank `r` ki parat chali jaati. Ise range `4 4` par aazmao: `d[4] += 1` aur `d[4] -= 1` ke saath 2 marks cancel ho jaate hain, aur plank 4 ko kuch nahi milta. Ye saaf galat hai: volunteer ne plank 4 paint kiya tha.

Aur size ka sawaal: jab `r = n`, hum `d[n + 1]` me likhte hain. To `d` ko box `0` se `n + 1` tak chahiye, yaani **`n + 2` box**. Walk me hum `d[n + 1]` kabhi nahi padhte, kyunki walk `n` par rukta hai. Wo sirf isliye hai ki write safe rahe.

Chalo Example 1 chalaate hain. 4 ranges ye marks likhti hain:

- `1 5`: `d[1] += 1`, `d[6] -= 1`.
- `3 7`: `d[3] += 1`, `d[8] -= 1`.
- `4 4`: `d[4] += 1`, `d[5] -= 1`.
- `6 10`: `d[6] += 1`, `d[11] -= 1`.

```
i:     0  1  2  3  4   5  6   7   8  9  10   11
d[i]:  0  1  0  1  1  -1  0   0  -1  0   0   -1
cur:      1  1  2  3   2  2   2   1  1   1
```

`d[6]` dekho: use range `1 5` se -1 mila aur range `6 10` se +1, to wo 0 hai. Ek volunteer jaata hai aur doosra usi plank par judta hai, aur counter 2 par rehta hai. Running sums `1 1 2 3 2 2 2 1 1 1` hain, theek wahi parten jo humne haath se gini thi. `cur >= 2` wale planks 3 se 7 hain, to jawab 5 hai.

Example 2, fence ka kinara. Ranges `1 5`, `2 5`, `5 5` likhti hain `d[1] += 1`, `d[2] += 1`, `d[5] += 1` aur teen baar `d[6] -= 1`. `n = 5` ke saath box 6 hi box `n + 1` hai. Planks 1 se 5 ke running sums `1 2 2 2 3` hain. 4 planks par kam se kam 2 parten hain. Agar `d` me sirf `n + 1` box hote, to `d[6]` ka write range se bahar jaata: Java me exception, C++ me crash ya chupa nuksaan.

**Ye sahi kyun hai?** Har range 2 marks se likhi jaati hai jo running sum ko planks `l` se `r` par theek 1 bada karte hain aur baaki jagah waisa hi rakhte hain. Alag ranges ke marks bas jud jaate hain. To saare marks ke baad plank `i` par running sum un ranges ki ginti hai jo `i` ko contain karti hain, yaani parten. Hum har wo plank ginte hain jahan ye number kam se kam `k` hai, jo theek sawaal hai.

Ab lalchaane wale galat raaste.

Pehla hai `cur == k` ginna. Sawaal ek target number `k` ke baare me hai, aur "target ke barabar" natural lagta hai. Example 3 par ye 0 deta hai, jo sahi hai. **Lekin ye galat jawab hai!** Example 1 me plank 4 par 3 parten hain. `== 2` ke saath wo chhoot jaata hai, aur program 5 ki jagah 4 print karta hai. Seekh: jab statement "kam se kam" kahe, to jis plank par zyaada hai wo bhi theek hai. Shabdon ka anuvaad karo, andaaza mat lagao.

Doosra galat raasta hai `d[r] -= 1`. Ye `d[l] += 1` ke saath symmetric lagta hai, aur kai problems me range ka ant "jahan wo rukti hai" hota hai. Example 1 par ye parten `1 1 2 2 1 2 1 1 1 0` kar deta hai, aur sirf planks 3, 4 aur 6 2 tak pahunchte hain, to ye 3 print karta hai. Seekh: minus mark **pehle bina paint wale plank** par jaata hai, jo `r + 1` hai. Ise aise bolo "parat `r` par abhi bhi hai".

> **Note:** Jab difference array ke 2 marks likho, to unhe 1-element range `l = r` par check karo. Marks cancel nahi hone chahiye. `d[l] += 1` aur `d[l + 1] -= 1` us 1 element ko uska +1 dete hain. `d[l] += 1` aur `d[l] -= 1` use kuch nahi dete.

**C++: difference array aur 1 running sum.**

```cpp
vector<int> d(n + 2, 0);
for (int j = 0; j < m; j++) {
    int l, r;
    cin >> l >> r;
    d[l] += 1;
    d[r + 1] -= 1;
}
int cur = 0, ans = 0;
for (int i = 1; i <= n; i++) {
    cur += d[i];
    if (cur >= k) ans += 1;
}
cout << ans << "\n";
```

**Java: wahi `int[]` ke saath.**

```java
int[] d = new int[n + 2];
for (int j = 0; j < m; j++) {
    int l = in.nextInt(), r = in.nextInt();
    d[l] += 1;
    d[r + 1] -= 1;
}
int cur = 0, ans = 0;
for (int i = 1; i <= n; i++) {
    cur += d[i];
    if (cur >= k) ans += 1;
}
System.out.println(ans);
```

Java me naya `int[]` 0 se bhara shuru hota hai, to koi extra loop nahi chahiye. Parten kabhi `m = 5 · 10^4` se aage nahi jaati, aur jawab kabhi `n = 10^6` se aage nahi jaata, to `int` har jagah safe hai.

## Code likho

Agar example aur 2 marks saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya `d` me `n + 2` box hain, taaki `r = n` ke saath `d[r + 1]` safe ho?
- Kya plus mark `l` par aur minus mark `r + 1` par hai, `r` par nahi?
- Kya walk plank 1 se shuru hokar plank `n` par rukta hai, aur comparison se pehle `d[i]` jodta hai?
- Kya comparison `>=` hai, "kam se kam", aur `==` nahi?
- Kya program kuch na gine jaane par 0 print karta hai?

[[code-tabs]]

Saare 5 programs har range ek baar padhte hain aur 2 marks likhte hain, phir running sum ke saath fence par ek baar chalte hain aur wo planks ginte hain jahan wo kam se kam `k` hai. Java input `In` reader se padhta hai, kyunki `Scanner` se 10^5 numbers dheeme honge. JavaScript `d` ke liye `Int32Array` use karta hai, jo 0 se bhara shuru hota hai aur 10^6 numbers ke saadharan array se tez hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise 4 volunteers 8 marks ban jaate hain, aur phir parten.

[[visual:fence-dry-run]]

Har range `d` ke sirf 2 box badalti hai, chahe wo kitni bhi lambi ho. Phir walk marks ko parten `1 1 2 3 2 2 2 1 1 1` me badalta hai, aur 3 se 7 tak ke 5 planks `k = 2` tak pahunchte hain.

**Time complexity:** O(n + m). Ranges padhna aur marks likhna O(m) hai, har ek ke 2 writes. Walk O(n) hai. `n = 10^6` aur `m = 5 · 10^4` par ye lagbhag 1.1 · 10^6 kadam hain, plank-plank paint karne ke 5 · 10^10 ke saamne.

**Space complexity:** Difference array ke liye O(n). Hum ranges khud kabhi store nahi karte.

Dilchasp observations:

- **Difference array prefix sum ka ulta hai.** Prefix sums kai values ko tez range sawaalon me badalte hain; difference array kai range updates ko 1 aakhri pass me badalta hai.
- **Range update ki keemat ab uski length par nirbhar nahi.** 1 plank ki range aur 10^6 planks ki range dono 2 writes ki hain.
- **Ye isliye chalta hai kyunki hum sirf ant me padhte hain.** Agar koi har volunteer ke baad poochta "plank 7 par kitni parten?", to hume doosra auzaar chahiye hota, jaise Fenwick tree, jo course me aage aata hai.
- **Minus mark range ke bahar ke pehle element par baithta hai.** Isiliye array ko 1 extra box chahiye.

Humne kaise test kiya:

- Brute force, jo har plank ko contain karne wali ranges ginta hai, ne har chhota test check kiya.
- Jin tests me kuch planks ko `k` se zyaada parten milti hain, wo `== k` pakadte hain.
- 1-plank ranges wale tests aur chhooti ranges wale tests, jahan ek `r` par khatam hoti hai aur agli `r + 1` par shuru, `d[r] -= 1` pakadte hain.
- Jin tests me ranges plank `n` par khatam hoti hain, `n = 10^6` samet, wo box `n + 1` check karte hain.
- 5 · 10^4 volunteers wale tests, jahan har ek 10^6 planks me se 90% se zyaada paint karta hai, painting loop ko lagbhag 5 · 10^10 kadam dilaate hain.
- Jin tests me jawab 0 hai aur jin me `n` hai, wo output ke dono sire check karte hain.

Aam galtiyan:

- `cur >= k` ki jagah `cur == k` ginna.
- Minus mark `d[r + 1]` ki jagah `d[r]` par likhna.
- `d` ko sirf `n + 1` box lamba banana, taaki `r = n` ant se aage likhe.
- Compare karne se pehle `d[i]` jodna bhool jaana, taaki comparison plank `i - 1` ki parten dekhe.
- Plank-plank paint karna, jo O(n · m) hai.

Is chapter ke related problems: `bus-route-boarding` (wahi 2 marks, par jodi jaane wali amount passengers ki ginti hai), `salary-hike-rounds` (alag amounts wale range updates, phir har value print karo), `festival-lights-on` (phir ranges, ant me alag sawaal ke saath), aur `meeting-room-peak` (half-open time ranges, aur hume ginti ki jagah sabse bada running sum chahiye).

Interview follow-ups:

- **Agar har volunteer 1 ki jagah `c` parten paint kare?** `d[l] += c` aur `d[r + 1] -= c` likho. Aur kuch nahi badalta. Agar `c` bada ho sakta hai, to `d` aur running sum 64-bit banao.
- **Agar sawaal "theek `k` parten" ya "`a` aur `b` ke beech parten" ho?** Walk wahi hai; sirf condition badalti hai. Isiliye condition dhyaan se padhna faayde ka hai.
- **Agar alag-alag `k` ke liye kai sawaal hon "kitne planks par kam se kam `k` parten"?** Ek baar chalo, gino ki har parton ki ginti wale kitne planks hain, phir un ginti ke suffix sums lo. Tab har sawaal O(1) hai.
- **Agar fence 10^18 planks lambi ho?** Itna bada array namumkin hai. 2m marks ko position se sort karo aur sirf unke beech chalo, har us gap ki length jodte hue jahan counter kam se kam `k` hai.
- **Agar fence ek 2D deewar ho?** 2D difference array use karo: har rectangle ke 4 marks, phir 2D prefix sums. Wo `carpet-layers-grid` hai.

**Revision card:** `d` me `n + 2` box; har range `d[l] += 1` aur `d[r + 1] -= 1` karti hai; `i = 1..n` par `cur += d[i]` ke saath chalo; `cur >= k` gino. O(n + m).

**Difference array har range update ko 2 writes ka bana deta hai: plus andar ke pehle element par, minus bahar ke pehle element par, aur asli values ant me 1 running sum se padho.**
