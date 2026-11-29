## Samasya

**`n` bachche ek circle me baithe hain. Ginti child 1 se shuru hoti hai, aur ginti `k` wala bachcha chala jaata hai; ginti agle bachche se dobara shuru hoti hai. Bachche jis order me jaate hain wo print karo.**

```
Input:
7 3

Output:
3 6 2 7 5 1 4
```

Ginti 1, 2, 3 bachche 1, 2 aur 3 par padti hai, to bachcha 3 sabse pehle jaata hai. Ginti bachche 4 se dobara shuru: 4, 5, 6, aur bachcha 6 jaata hai. Phir 7, 1, 2, aur bachcha 2 jaata hai. Phir 4, 5, 7, aur bachcha 7 jaata hai. Phir 1, 4, 5, aur bachcha 5 jaata hai. Phir 1, 4, 1, aur bachcha 1 jaata hai. Bachcha 4 aakhri hai.

## Samasya samjho

Ye ek purana ginti wala khel hai. Bachche ise ye chunne ke liye khelte hain ki "daam" kiska hai. Niyam aasaan hain, par unme 2 chhote sawaal chhupe hain jo tay karte hain ki tumhara jawab sahi hai ya nahi.

> **Note:** Interview me code se pehle 2 cheezein poochho: "Pehli ginti kahan se shuru hoti hai?" aur "Bachcha jaane ke baad, kya agli ginti uske baad wale bachche se shuru hoti hai?" Yahan jawab hain "child 1 se" aur "haan". Inme se ek bhi badlo aur poora order badal jaata hai.

Statement ko tod kar dekho:

- **Bachche ek circle me baithe hain.** Bachche `n` ke baad phir bachcha 1 aata hai.
- **Ginti child 1 se shuru hoti hai.** Bachcha 1 "1" sunta hai.
- **Ginti `k` wala bachcha jaata hai.** Wo hamesha ke liye chala jaata hai aur phir kabhi gina nahi jaata.
- **Agli ginti agle baithe bachche se shuru hoti hai.** Wo bachcha "1" sunta hai.
- **`k` bache hue bachchon se bada ho sakta hai.** Tab ginti bas phir ghoom jaati hai. 2 bachchon aur k = 5 ke saath ginti A, B, A, B, A jaati hai, aur A jaata hai.

Hal pata nahi, par dhaancha pata hai:

```
circle = children 1..n
while children are left:
    count k children, going round
    the k-th one leaves: print them
```

### Input ke sawaal

- Kitne bachche? **1 se 10^5 tak.**
- `k` kitna bada? **1 se 10 tak.** Ye chhoti limit speed ka bada ishaara hai. Agar har jaane wale bachche par lagbhag `k` kadam lagayein, to kul lagbhag n · k ≤ 10^6 kadam hain, jo bahut chhota hai. To plan ye ho sakta hai: sach me gino, bachcha by bachcha.
- Kya `k` 1 ho sakta hai? **Haan.** Tab har baar pehla gina gaya bachcha jaata hai.

### Output ke sawaal

- Kitne numbers? **Theek `n`, 1 line me.** Har bachcha ek baar jaata hai.
- Kya order unique hai? **Haan.** Niyam koi choice nahi chhodte.

To kaam seedha simulation hai. Sawaal bas ye hai ki kaunsa container har kadam sasta banata hai.

## Hal tak pahuncho

Chalo 3 chhote circles par khel haath se khelte hain.

**Example 1:** n = 7, k = 3 → `3 6 2 7 5 1 4`.

**Kyun ye example?** Ginti circle me kai baar ghoomti hai. Bachcha 2 tab jaata hai jab ginti bachche 7 ko paar karke shuru par wapas aa chuki hoti hai. Jo hal ghoomna bhool jaata hai wo jaldi ruk jaata hai.

**Example 2:** n = 5, k = 1 → `1 2 3 4 5`.

**Kyun ye example?** k = 1 ke saath koi kabhi skip nahi hota. Bachche apne hi order me jaate hain. Ye dikhata hai ki skip hone wale bachche k − 1 hain, k nahi. Yahan wo 0 hai.

**Example 3:** n = 4, k = 6 → `2 1 4 3`.

**Kyun ye example?** `k` circle se bada hai. Ginti 1, 2, 3, 4, 1, 2 jaati hai, to bachcha 2 jaata hai. Bachche 3 se ginti 3, 4, 1, 3, 4, 1 jaati hai, aur bachcha 1 jaata hai. Phir bachche 3 se ginti 3, 4, 3, 4, 3, 4 jaati hai, aur bachcha 4 jaata hai. Bachcha 3 aakhri hai. Hal ko bina toote ek se zyada baar ghoomna aana chahiye.

Ab dekho humne apni ungli se asal me kya kiya. Har pal 1 khaas bachcha hota hai: wo jo agli ginti sunega. Chalo circle ko ek line ki tarah rakhte hain jo **usi bachche se shuru hoti hai**.

Example 1 me line `1 2 3 4 5 6 7` se shuru hoti hai. Bachcha 1 gina gaya aur ruka. Hamari line me iska matlab: bachcha 1 ko front se uthao aur back par rakho. Ab line `2 3 4 5 6 7 1` hai. Bachcha 2 gina gaya aur ruka: `3 4 5 6 7 1 2`. Bachcha 3 "3" sunta hai aur jaata hai. Hum bachcha 3 ko front se hatate hain: `4 5 6 7 1 2`. Aur bachcha 4, jo agla gina jaayega, phir front par hai. Niyam apne aap chalta rehta hai.

Observations:

- Ruk jaane wale bachche ko ginna matlab **front se back**.
- Jaane wale bachche ko ginna matlab **front hatao**.
- To har jaane wale bachche ke liye hum k − 1 "front se back" moves karte hain, phir 1 "front hatao".
- Hum line ke beech ko kabhi nahi chhoote. Sirf 2 ends ko.

Yahi aakhri point hamare liye container chun deta hai.

### Brute force

Sabse seedha code bachchon ko unki seats par rakhta hai aur mark karta hai kaun ja chuka hai:

```
sitting[1..n] = true
pos = 0
repeat n times:
    count = 0
    while count < k:
        pos = next seat after pos (n wraps to 1)
        if sitting[pos]: count += 1
    sitting[pos] = false
    print pos
```

Ye saaf taur par sahi hai. Ye asli circle me ghoomta hai aur sirf abhi baithe bachchon ko ginta hai.

Ye kitna dheema hai? Khel ke aakhir me zyadatar seats khaali hoti hain. Jab bas kuch bachche bache hon, to walk k baithe bachche dhoondhne ke liye kai khaali seats paar karta hai. Sabse bure case me 1 removal lagbhag `n` seats paar karta hai, aur `n` removals hain. Ye O(n^2) hai, n = 10^5 ke liye lagbhag 10^10 kadam. Bahut dheema.

Chalo iska number nikaalte hain. Maano 2 bachche bache hain, seats 1 aur `n` par. Unme se k = 10 ginne ke liye walk circle ke lagbhag 5 chakkar lagata hai. Yani 1 removal ke liye lagbhag 5 · n seats. Aakhri kuch sau removals sab aise hi hain, aur akele wahi arabon kadam le lete hain.

> **Note:** Brute force un bachchon par time barbaad karta hai jo pehle hi ja chuke hain. Achha container unhe rakhta hi nahi. Bachcha jaane ke baad uska koi kharcha nahi hona chahiye.

### Optimal

Humein 2 tez operations wali line chahiye: front se hatana, aur back par jodna. Double-ended queue, yani **deque**, bilkul isi ke liye hai.

**C++:**

```cpp
deque<int> circle;
for (int i = 1; i <= n; i++) circle.push_back(i);
while (!circle.empty()) {
    for (int c = 1; c < k; c++) {
        int child = circle.front();
        circle.pop_front();
        circle.push_back(child);
    }
    print(circle.front());
    circle.pop_front();
}
```

`front()` pehla bachcha padhta hai, `pop_front()` use hatata hai, aur `push_back()` back par jodta hai. Teeno, yani 3 O(1) hain. Andar se `deque` items ko kuch fixed-size blocks me rakhta hai, isliye wo kuch bhi khiskaye bina dono ends par badh sakta hai.

**Java:**

```java
ArrayDeque<Integer> circle = new ArrayDeque<>(n);
for (int i = 1; i <= n; i++) circle.addLast(i);
while (!circle.isEmpty()) {
    for (int c = 1; c < k; c++) circle.addLast(circle.pollFirst());
    print(circle.pollFirst());
}
```

`pollFirst()` front ko hatata hai aur lautata hai, aur `addLast()` back par jodta hai. Dono amortised O(1) hain. `ArrayDeque` andar se ek **circular array** hai: wo ek head index aur ek tail index rakhta hai, aur unhe array ke end se ghuma deta hai. Ek tarah se container khud ek circle hai, bilkul hamare bachchon ki tarah.

Deque badhta kaise hai? C++ me `deque` ek naya block jodta hai jab kisi end par jagah khatam ho, isliye wo purane items kabhi copy nahi karta. Java me `ArrayDeque` bhar jaane par apna array double karta hai, jo kabhi kabhi O(n) hai par amortised O(1). Yahan circle sirf chhota hota hai: wo `n` bachchon se shuru hota hai aur kabhi zyada nahi rakhta. Hum Java me `n` ko starting capacity dete hain, isliye wo kabhi badhta hi nahi.

**Kharcha kya hai?** Har jaane wala bachcha k − 1 moves plus 1 removal leta hai, yani k kadam. Kul n · k kadam, zyada se zyada 10^5 · 10 = 10^6. Har kadam O(1) hai. C++ me ye kuch milliseconds me chalta hai.

Chalo Example 3 ko deque se jaanchte hain. Shuru: `1 2 3 4`, k = 6, to har removal par 5 moves. 5 moves ke baad: `2 3 4 1`. 2 hatao. Ab `3 4 1`, 5 moves: `4 1 3`, `1 3 4`, `3 4 1`, `4 1 3`, `1 3 4`. 1 hatao. Ab `3 4`, 5 moves `4 3` par khatam. 4 hatao. Phir `3`, 5 moves use waise hi chhodte hain. 3 hatao. Output `2 1 4 3` hai, jaisa haath se aaya. Ghoomna free me mila.

Ab lalchane wala galat mod. "Har k-th bachcha" sunne me "k bachche khiskao" jaisa lagta hai, to bahut log andar wala loop `for (c = 1; c <= k; c++)` likhte hain.

**Lekin ye galat jawab deta hai!** Example 1 lo. `1 2 3 4 5 6 7` se 3 moves `4 5 6 7 1 2 3` dete hain. Phir hum front hatate hain, jo bachcha 4 hai. Par ginti 3 wala bachcha 3 tha. Humne use baaki ke saath back par bhej diya. Jo bachcha "3" sunta hai wahi hatana hai, isliye sirf usse pehle ke k − 1 bachche khisakte hain. Pakka karne ke liye k = 1 se jaancho: 0 moves, aur pehla bachcha jaata hai. Ye Example 2 se milta hai.

Doosra jaal container hai. C++ ke `vector` ya Java ki `ArrayList` ka bhi front aur back hota hai. To log likhte hain:

```cpp
circle.push_back(circle.front());
circle.erase(circle.begin());     // O(n): shifts every other child left
```

Ye sahi order deta hai. Par `erase(begin())` ko baaki har bachche ko 1 slot left khiskana padta hai, kyunki vector apne items 1 block me rakhta hai jo index 0 se shuru hota hai. `n` bachchon ke saath ye har move par O(n) hai. Lagbhag n · k moves hain, to ye n = 10^5 aur k = 10 ke liye lagbhag n^2 · k / 2 = 5 · 10^10 element moves hain. Hamari machine par C++ me ye lagbhag 4 seconds chala, aur Java ka `remove(0)` bhi utna hi dheema tha. Deque ne 0.01 seconds liye.

> **Note:** Vector sirf apne back par tez hai. Uska front O(n) ka hai, insert aur erase dono ke liye. Agar tumhara loop baar baar front se leta hai, to ye `deque` (C++) ya `ArrayDeque` (Java) par jaane ka ishaara hai.

Chalo hamare 2 operations ke liye 3 umeedwaron ko saath rakhte hain. `vector` ya `ArrayList`: back par jodna O(1), front se hatana O(n). `deque` ya `ArrayDeque`: dono O(1). Linked list: dono O(1), par har bachche ke liye 1 alag node aur dheemi memory jumps. Sirf deque hamare dono kaamon me tez hai, aur wo bachchon ko memory me paas paas rakhta hai. Choice ki poori wajah yahi hai.

Kya hum seedhi queue use kar sakte the? Haan. Hum hamesha front se hatate hain aur back par jodte hain, jo first in, first out hai. C++ me `std::queue<int>` `deque` ke upar ek patla wrapper hai, `front()`, `pop()` aur `push()` ke saath. Java me `poll()` aur `offer()` ke saath `Queue<Integer> q = new ArrayDeque<>()` yahi karta hai. Hum deque ka naam lete hain kyunki chapter use chunne ke baare me hai, par queue andar se wahi container hai.

## Code likho

Code likhne se pehle ye points jaancho:

- Kya deque `1, 2, …, n` se shuru hota hai, bachcha 1 **front** par?
- Kya har round theek **`k − 1`** bachche front se back bhejta hai?
- Kya un moves ke baad hataya gaya bachcha **front** hai?
- Kya loop deque khaali hone tak chalta hai, taaki har bachcha print ho?
- Java me kya ye `ArrayDeque` hai, `remove(0)` wali `ArrayList` nahi, aur `LinkedList` bhi nahi, jo chalti hai par har bachche ke liye 1 node object banati hai?
- Kya output 1 string me bana aur ek baar print hua?

[[code-tabs]]

C++ aur Java ka code line by line milta hai: deque bharo, k − 1 bachche khiskao, 1 hatao, print karo. Java `ArrayDeque` me `Integer` objects rakhta hai, to har bachcha box hota hai, par ek reference ko front se back le jaana phir bhi O(1) hai. C me deque nahi hai, to wo use haath se banata hai: ek `int` array jo ring ki tarah use hota hai, ek head index aur ek size ke saath. Front bachche ko back bhejna use aakhri bachche ke baad wale slot me copy karta hai aur head ko 1 kadam aage badhata hai, sab array size ke modulo me. JavaScript me bhi deque nahi hai, aur array par `shift()` O(n) ho sakta hai, isliye reference ek typed array me head index rakhta hai jo sirf back par badhta hai. Python me `collections.deque` hai, `popleft()` aur `append()` ke saath, dono O(1).

## Jaancho aur seekho

Chalo Python reference ko 4 bachchon aur k = 2 par chalate hain. Front bachche ko back jaate dekho, aur phir naye front bachche ko jaate.

[[visual:unniyappam-dry-run]]

Deque `1 2 3 4` se shuru hota hai. Bachcha 1 back jaata hai, aur bachcha 2 jaata hai: `3 4 1`. Bachcha 3 khisakta hai, aur bachcha 4 jaata hai: `1 3`. Bachcha 1 khisakta hai, aur bachcha 3 jaata hai: `1`. Bachcha 1 sirf 1 bachche wali line ke back par jaata hai, jo kuch nahi badalta, aur phir jaata hai. Order `2 4 3 1` hai.

**Time complexity:** O(n · k), zyada se zyada 10^6 deque kadam, har ek O(1).

**Space complexity:** deque aur output ke liye O(n).

Dilchasp observations:

- **Deque ka front hi ungli hai.** Hum kabhi "ginti kahan hai" store nahi karte; line khud use yaad rakhti hai.
- **Ghoomna free hai.** Jo bachcha gina gaya aur ruka wo back jaata hai, to "circle me ghoomna" bas line ke back tak pahunchna hai.
- **`k` ki limit tareeka tay karti hai.** k ≤ 10 ke saath simulation sasta hai. Follow-ups dikhate hain ki `k` bahut bada ho to kya karein.
- **Har bachcha kai baar khisakta hai.** Order ke aakhir ke paas wala bachcha front se back sau baar se zyada ja sakta hai. Har trip O(1) hai, to humein farak nahi padta.

Humne kaise test kiya:

- Brute force, jo asli seats par chalta hai, ne har chhota test jaancha.
- Edge tests k = 1, k barabar `n`, aur `n` se bahut bade k ke saath.
- n = 10^5 aur k = 10 aur 9 wale 2 bade tests, front se lene wale vector aur ArrayList versions pakadne ke liye.
- n = 1 wala ek test, jahan ginti usi bachche par 10 baar ghoomti hai.

Aam galtiyan:

- `k − 1` ki jagah `k` bachche khiskana.
- Vector par `erase(begin())` ya ArrayList par `remove(0)` use karna.
- Ginti bachche 2 ya bachche 0 se shuru karna.
- JavaScript me bade arrays par `shift()` use karna, jo O(n) ho sakta hai.

Is chapter ki related samasyayein: `rotate-the-queue` (queue ke front se items uske back par bhejna, wahi move jo hum yahan karte hain) aur `two-ended-line` (dono ends par use hone wala deque).

Interview follow-ups:

- **Agar `k` 10^9 tak ho sake?** Tab n · k bahut bada hai. Bachchon ko vector me rakho aur seedha sahi index par koodo: `idx = (idx + k − 1) % size`, phir `idx` par erase karo. Agli ginti us bachche se shuru hoti hai jo `idx` me khisak aaya, isliye `idx` wahi rehta hai. Har erase tez block copy ke saath O(n) hai, to kul O(n^2) element moves. n = 10^5 ke liye ye C++ me lagbhag 0.2 seconds me chala, `k` kuch bhi ho.
- **Agar humein sirf aakhri bachcha chahiye?** Ek chhota formula hai. Bachchon ko 0 se number do. 1 bachche ke saath survivor bachcha 0 hai. Agar m − 1 bachchon me survivor `s` hai, to `m` bachchon me wo (s + k) mod m hai. 0 se shuru karo aur ise m = 2, 3, …, n ke liye lagao: O(n) time aur O(1) memory. Aakhir me 1 jodo taaki numbers phir 1 se hon.
- **Agar har jaane wale bachche ke baad ginti ki disha badal jaaye?** Deque ye bhi sambhalta hai. Ulti disha me ginna matlab bachchon ko back se front bhejna: C++ me `push_front(back())` aur `pop_back()`, ya Java me `addFirst(pollLast())`. Phir back wala bachcha jaata hai. Har kadam phir bhi O(1) hai, kyunki deque dono ends par tez hai. Seedhi queue ye nahi kar sakti.
- **Agar organiser har removal ke baad dekhna chahe ki kaun abhi baitha hai?** Tab akela output lagbhag n^2 / 2 numbers hai, n = 10^5 ke liye 5 · 10^9. Koi container isme madad nahi kar sakta. Hal sawaal me hai: sirf jaane wale bachche poochho, jaisa ye samasya karti hai, ya sirf kuch snapshots.
- **Java me `LinkedList` kyun nahi?** Usme bhi O(1) `pollFirst` aur `addLast` hain, to wo pass ho jaayegi. Par har bachcha 2 extra references ke saath ek alag node object ban jaata hai, aur memory idhar udhar koodti hai. `ArrayDeque` bachchon ko 1 array me rakhta hai aur tez hai.

**Revision card:** deque ya ArrayDeque, front = agla gina jaane wala bachcha; har removal par k − 1 baar front-se-back, phir front hatao; k ≤ 10 ke liye O(n · k); vector ya ArrayList ke front se kabhi mat lo.

**Jab kaam line ke dono ends par ho, to wo container lo jo dono ends par tez hai. Deque circle ke khel ko kuch lines ke code me badal deta hai jo O(n · k) me chalta hai.**
