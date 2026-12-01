## Samasya

**`n` room numbers diye hain, har student ka ek, dohraav allowed. Un students `i` ko gino jinke liye koi student room `a[i] + 1` me rehta hai.**

```
Input:
8
5 2 6 2 9 3 5 12

Output:
4
```

Bhare hue rooms 2, 3, 5, 6, 9 aur 12 hain. Room 5 ke 2 students dono ginte hain, kyunki room 6 bhara hai. Room 2 ke 2 students dono ginte hain, kyunki room 3 bhara hai. Rooms 6, 9, 3 aur 12 ke students nahi ginte: rooms 7, 10, 4 aur 13 khaali hain. Ye 2 + 2 = 4 students hain.

## Samasya samjho

Turant code par mat koodo. Ye problem chhota hai, aur chhote problems apne jaal ek ek shabd me chhupaate hain. Yahan shabd "students" aur "koi" hain.

Hum students ko ek ek karke dekhte hain. Student `i` room `a[i]` me rehta hai. Us student ke baare me hum 1 sawaal poochhte hain: **kya room `a[i] + 1` me kam se kam ek student hai?** Agar haan, to jawab me 1 jodte hain. Jawab haan ki ginti hai.

Iska detail me matlab:

- **Hum students ginte hain, rooms nahi.** Agar 3 students room 10 share karte hain aur room 11 bhara hai, to teeno 3 ginte hain. List ke dohraav phir se gine jaate hain.
- **Padosi ka bas hona kaafi hai.** Agar room 11 me 5 students hain, to room 10 ka student phir bhi theek 1 jodta hai, 5 nahi.
- **Sirf `+ 1`, `- 1` nahi.** Room 11 ka student isliye nahi ginta ki room 10 bhara hai. Sirf agla number matter karta hai.
- **Student apna khud ka padosi nahi.** Room `a[i] + 1` `a[i]` se alag number hai, to same number wale students se bhara room akele kuch nahi jodta.

Program ka dhaancha:

```
read the n rooms -> for every student i: is room a[i] + 1 taken? -> print how many said yes
```

> **Note:** "Un elements ko gino jo..." wale problems me jaldi poochho ki barabar elements ek baar gine jaate hain ya har baar. Shabd ye tay karte hain, aur isse badalta hai ki tum kaunsa loop likhoge. Yahan sawaal students ke baare me hai, to har copy ginti hai.

### Input ke baare me sawaal

- Kitne students? **1 se 10^5 tak.**
- Kya rooms sorted hain? **Nahi.** Koi bhi order.
- Kya rooms dohra sakte hain? **Haan.** Kai students ek room share kar sakte hain.
- Room number kitna bada? **1 se 10^9 tak.** Har room ke liye 1 box wale array ke liye bahut bada.
- Kya `a[i] + 1` overflow karta hai? **Nahi.** Ye zyada se zyada 10^9 + 1 hai, `int` ki lagbhag 2.1 · 10^9 wali limit se neeche.

### Output ke baare me sawaal

- Kya print karna hai? **Ek integer, padosi wale students ki ginti.**
- Kya ye 0 ho sakta hai? **Haan,** jab kisi room ka agla room bhara na ho, jaise jab saare rooms even hon.
- Kitna bada ho sakta hai? **Zyada se zyada `n - 1`.** Sabse bade room ke students kabhi nahi ginte, kyunki unke upar koi nahi rehta, aur aisa kam se kam 1 student hai.

Chhote sawaal, par input ka teesra aur output ka pehla sawaal loop ko pehle hi shape de dete hain: dohraav hain, aur har ek ginta hai.

Ek chhoti table niyam ko thos banaati hai. Rooms `4 4 5 7` lo:

- room 4 ke 2 students room 5 ke baare me poochhte hain: bhara hai, to har ek 1 jodta hai;
- room 5 ka student room 6 ke baare me poochhta hai: khaali, 0 jodta hai;
- room 7 ka student room 8 ke baare me poochhta hai: khaali, 0 jodta hai.

Jawab 2 hai, aur dono 1 ek hi room se aate hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `5 2 6 2 9 3 5 12` → `4`.

**Kyun ye example?** Isme 2 rooms hain, har ek me 2 students, aur dono jode ginte hain. Jo program har room ek baar ginta hai wo 2 deta hai. Kuch rooms ka padosi nahi, aur order mila hua hai.

**Example 2:** `1 1 1 1` → `0`.

**Kyun ye example?** Ek hi room me 4 students. Room 2 me koi nahi, to koi nahi ginta. Ye check karta hai ki room ko apna padosi na maana jaaye, aur ki 0 sambhav jawab hai.

**Example 3:** `11 10 10 12 10 13 11` → `6`.

**Kyun ye example?** Rooms 10, 11, 12, 13 sab bhare hain. Room 10 ke 3, room 11 ke 2 aur room 12 ka 1 student ginte hain: 6. Sirf room 13 ka student nahi ginta. Sort ke baad, `10 10 10 11 11 12 13`, 10 ki sirf 1 copy 11 ke theek bagal me baithti hai, jo "agli sorted entry se compare karo" wale idea ko phansa deta hai.

Chalo Example 1 par index 0 se shuru karte hain, har baar room `a[i] + 1` ke baare me poochhte hue:

- `i = 0`, room 5: kya room 6 bhara hai? Haan. Ginti 1.
- `i = 1`, room 2: kya room 3 bhara hai? Haan. Ginti 2.
- `i = 2`, room 6: kya room 7 bhara hai? Nahi.
- `i = 3`, room 2: room 3? Haan. Ginti 3.
- `i = 4`, room 9: room 10? Nahi.
- `i = 5`, room 3: room 4? Nahi.
- `i = 6`, room 5: room 6? Haan. Ginti 4.
- `i = 7`, room 12: room 13? Nahi.

Jawab 4 hai.

Observations:

- **Har sawaal hai "kya ye number list me hai?"** List kabhi nahi badalti, to hum use ek baar taiyaar karke tez poochh sakte hain.
- **Student `i` ka sawaal sirf `a[i]` par tika hai.** Same room ke 2 students ko same jawab milta hai. Isiliye har copy utna hi jodti hai.
- **Hume `n` jawab chahiye,** har student ka 1. Har jawab O(1) ya O(log n) hona chahiye, O(n) nahi.

### Brute force

Seedha tareeka: har student `i` ke liye poori list me `a[i] + 1` ke barabar room dhoondho, aur pehle match par ruko.

```
count = 0
for i = 0 to n - 1:
    for j = 0 to n - 1:
        if a[j] == a[i] + 1:
            count = count + 1
            break
print count
```

Ye saaf sahi hai: andar ka loop padosi ho to dhoondh leta hai, aur `break` ki wajah se theek 1 jodta hai.

Kitna dheema? `break` sirf tab madad karta hai jab padosi ho. Jab na ho, andar ka loop saare `n` kadam chalta hai. Agar kisi student ka padosi nahi, jaise jab har room even ho, to kaam `n · n` hai. `n = 10^5` ke liye ye **10^10 comparisons** hain. Tez code ko bhi kai second chahiye. Hamare tests me theek yahi case hai, 10^5 even rooms ki list, jahan jawab 0 hai aur har andar ka loop ant tak chalta hai. Jab zyaadatar students ka padosi hota hai, to `break` brute force ko kaafi tez bana deta hai, isiliye dheema hal chhote ya dostana tests paar kar sakta hai aur phir bhi mushkil wale me fail ho sakta hai. Test tabhi achha speed test hai jab wo sabse bura case zabardasti laaye.

### Optimal

Andar ka loop "kya `a[i] + 1` list me hai?" ka jawab scan karke deta hai. **Hash set** wahi jawab average O(1) me deta hai. To:

1. Har room ko ek set `have` me daalo. Dohraav 1 entry me simat jaate hain, jo theek hai: set sirf "kya bhara hai?" poochhne ke liye hai.
2. Set nahi, **list** `a` par loop karo, aur har `a[i]` ke liye check karo ki `a[i] + 1` `have` me hai ya nahi.

```
have = set of all a[i]
count = 0
for i = 0 to n - 1:
    if (a[i] + 1) is in have: count = count + 1
print count
```

Chalo Example 3 ko set `{10, 11, 12, 13}` ke saath chalaate hain:

- room 11: kya 12 set me hai? Haan. Ginti 1.
- room 10: kya 11 set me hai? Haan. Ginti 2.
- room 10: haan. Ginti 3.
- room 12: kya 13 set me hai? Haan. Ginti 4.
- room 10: haan. Ginti 5.
- room 13: kya 14 set me hai? Nahi.
- room 11: kya 12 set me hai? Haan. Ginti 6.

Hum 6 print karte hain, jaisa socha tha.

Ek doosra sahi tareeka bhi hai, aur use dekhna kaam ka hai kyunki ye sabse aam galti ko bachne ki jagah sudhaarta hai. Ek map `cnt` se gino ki har room me kitne students rehte hain. Phir **alag** rooms `x` par loop karo, aur jab `x + 1` bhara ho, to `cnt[x]` jodo, room `x` ke students ki ginti. Example 3 par map `10 → 3, 11 → 2, 12 → 1, 13 → 1` hai. Rooms 10, 11 aur 12 ka agla room bhara hai, to hum 3 + 2 + 1 = 6 jodte hain. Wahi jawab. Ye version har student par 1 sawaal ki jagah har room par 1 sawaal poochhta hai, jo tez hai jab bahut students rooms share karein, par isme set ki jagah map chahiye. Dono average O(n) hain; set wala chhota hai, to references wahi use karte hain.

**Ye sahi kyun hai?** Set me theek wahi rooms hain jo bhare hain, kyunki har student ka room daala gaya. To "`a[i] + 1` set me hai" theek tab sach hai jab koi student room `a[i] + 1` me rehta hai. Hum ye har student ke liye ek baar poochhte hain aur har haan par 1 jodte hain, jo jawab ki paribhasha hi hai.

Ab lalchaate galat mod. Har ek chhota badlaav hai jo bekhatra lagta hai.

Pehla: **list ki jagah set par loop**. `longest-consecutive-roll-numbers` me humne jaan boojhkar set par loop kiya tha, dohraav chhodne ke liye. Yahan wo aadat nuksaan karti hai. Example 1 par set `{2, 3, 5, 6, 9, 12}` hai; rooms 2 aur 5 ka padosi hai, to loop 2 ginta hai. **Par ye galat jawab deta hai!** Jawab 4 hai, kyunki rooms 2 aur 5 me se har ek me 2 students hain. Sabak: set poochhne ka auzaar hai; loop kis par chalega ye is se tay hota hai ki tum kya gin rahe ho. Yahan hum students ginte hain, to list par loop karte hain.

Doosra: **sort karo, phir agli entry dekho**. Example 3 sort karne par `10 10 10 11 11 12 13` milta hai. `a[i + 1] == a[i] + 1` check karna 10→11, 11→12 aur 12→13 paata hai: 3. 10 ki pehli do copies ke baad ek aur 10 hai, 11 nahi, to wo chhoot jaati hain. Sorting chal sakti hai, par tab sahi sawaal hai "kya `a[i] + 1` aage kahin aata hai?", jiske liye binary search chahiye, padosi par nazar nahi. Hamara C program yahi karta hai.

Teesra: **padosi hai ya nahi poochhne ki jagah padosi ginna**. Count map rakhne wala learner `answer += cnt[a[i] + 1]` likhta hai. Example 3 par room 10 ke 3 students har ek room 11 me 2 students dekhte hain aur 2 jodte hain, to total bahut bada ho jaata hai. Statement poochhta hai "kya koi wahan hai?", haan ya nahi, to har student zyada se zyada 1 jodta hai.

> **Note:** Set aur count map ek jaise dikhte hain par alag sawaalon ka jawab dete hain. Set jawab deta hai "kya wo hai?". Map jawab deta hai "kitne hain?". Wo chuno jiska jawab theek wahi ho jo statement poochhta hai, aur loop ka body 1 line ka ho jaata hai.

**C++: `unordered_set<int>`, list par loop.**

```cpp
unordered_set<int> have;
have.reserve(2 * n);
for (int v : a) have.insert(v);
int count = 0;
for (int i = 0; i < n; i++)
    if (have.count(a[i] + 1)) count++;
cout << count << "\n";
```

`reserve(2 * n)` ek baar me kaafi buckets taiyaar karta hai. `a[i] + 1` zyada se zyada 10^9 + 1 hai, to `int` kaafi hai. Ginti zyada se zyada `n - 1` hai, wo bhi `int`.

**Java: `HashSet<Integer>`, wahi loop.**

```java
HashSet<Integer> have = new HashSet<>(2 * n);
for (int v : a) have.add(v);
int count = 0;
for (int i = 0; i < n; i++)
    if (have.contains(a[i] + 1)) count++;
System.out.println(count);
```

Hum rooms ko set ke saath saath `int[] a` me bhi rakhte hain, kyunki loop ko har student chahiye, dohraav samet, aur set dohraav kho chuka hai.

## Code likho

Sanity checks:

- Kya loop **list** par chalta hai, taaki har student gine?
- Kya sawaal `a[i] + 1` hai, `a[i] - 1` nahi?
- Kya har student zyada se zyada 1 jodta hai?
- Kya loop ke poochhna shuru karne se pehle set saare rooms se ban gaya hai?
- Kya `a[i] + 1` me overflow nahi? (10^9 + 1 tak `int` me aata hai.)

[[code-tabs]]

Python, C++, Java aur JavaScript hash set banaate hain, phir list par loop karte hain. C program me hash set nahi hai, to wo rooms ki copy sort karta hai aur har sawaal binary search se jawaab deta hai: kul O(n log n), phir bhi tez. References `alone` me khaali agle room wale students bhi ginte hain, sirf isliye ki dry run dono tarah dikha sake; `count + alone` hamesha `n` hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har student set se 1 sawaal poochhta hai.

[[visual:next-room-dry-run]]

8 students poochhte hain, 4 ko haan milta hai. Room 5 ke 2 aur room 2 ke 2 students sab ginte hain. Baaki 4 students, rooms 6, 9, 3 aur 12 me, har ek `alone` me 1 jodte hain, to `count + alone = 8 = n`. Debug karte waqt ye chhoti identity kaam ka self-check hai: har student 2 counters me se theek 1 me girna chahiye.

**Time complexity:** average O(n): set banaane ke liye `n` inserts aur loop me `n` lookups. C version sort aur binary searches ki wajah se O(n log n) hai.

**Space complexity:** set ke liye O(n).

Dilchasp observations:

- **Set sawaal hai, list loop hai.** Set list se banaate hain, par loop phir bhi list par chalaate hain.
- **Dohraav ke ulte matlab ho sakte hain.** `longest-consecutive-roll-numbers` me dohraav ignore karne the; yahan har ek ginta hai. Statement tay karta hai, data structure nahi.
- **Haan ya nahi, kitne nahi.** Count map aise sawaal ka jawab deta jo kisi ne poochha hi nahi.
- **Sorting achha doosra raasta hai,** bas sort ke baad ka check asli search ho, agli entry par nazar nahi.
- **Jawab hamesha `n` se kam hai,** kyunki sabse oonche room ke students ka kabhi padosi nahi hota.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Kai students wale shared rooms ki lists set par loop ko pakadti hain, jo har room ek baar ginta hai.
- Jahan ek room ki kai copies uske `+ 1` room ke paas hain, wo lists "agli sorted entry" check pakadti hain.
- 10^5 even rooms jawab 0 dete hain aur nested scan se 10^10 comparisons karwaate hain.
- 10^9 ke paas ke rooms, 10^9 khud samet, range ka upari sira check karte hain.
- 1 room me saare students, aur saare rooms alag, kinaare cover karte hain.

Aam galtiyan:

- Set par loop karke dohraav kho dena.
- Sort ke baad sirf agle element se compare karna.
- 1 ki jagah bagal ke students ki ginti jodna.
- `a[i] + 1` ki jagah `a[i] - 1` check karna.
- Har student ke liye poori list scan karna.

Is chapter ke related problems: `longest-consecutive-roll-numbers` (wahi "kya `x + 1` hai?" check, runs par chalne ke liye), `run-after-one-new-card` (1 gayab number ke gap ke paar runs jodna), aur `distinct-value-pairs-target` (ek aur ginti jahan dohraav ka dhyan rakhna padta hai).

Interview follow-ups:

- **Agar har student har padosi ke liye ek baar gine, to room 10 ka student room 11 ke students ki ginti jode?** Tab count map use karo aur `cnt[a[i] + 1]` jodo. Total lagbhag `n^2 / 4` tak pahunch sakta hai, to 64-bit integer chahiye.
- **Agar dono taraf ginein, `a[i] - 1` ya `a[i] + 1`?** Same set se dono sawaal poochho aur koi bhi haan ho to 1 jodo.
- **Agar rooms badlein, students aayein jaayein, aur ginti hamesha taaza rakhni ho?** Rooms ka count map rakho. Jab pehla student room `r` me aata hai, to room `r - 1` ke saare students ko padosi milta hai; jab aakhri jaata hai, wo kho dete hain. Har badlaav O(1) hai.
- **Agar room numbers zyada se zyada 10^6 hon?** 10^6 + 2 size ka boolean array set ki jagah le leta hai aur tez hai.
- **Agar kadam 1 ki jagah `k` ho?** `a[i] + k` check karo; baaki sab wahi.
- **Agar ginne wale students input order me print karne hon?** Wahi loop rakho aur har haan par `i + 1` print karo. Set badalne ki zaroorat nahi; sirf output badalta hai.

**Revision card:** saari values ka hash set banao; list par loop (dohraav samet); jab `a[i] + 1` set me ho to 1 jodo; average O(n). Set par loop sirf tab jab dohraav nahi ginne.

**Pehle tay karo ki tum kya gin rahe ho, phir set ko haan-ya-nahi wala sawaal jawaab dene do aur list ko tay karne do ki tum kitni baar poochhte ho.**
