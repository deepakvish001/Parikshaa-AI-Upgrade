## Samasya

**`t` classes hain. Har ek me `n` scores `a_i` aur ek target `k` hai. 2 alag students ke wo pairs `i < j` gino jinke scores milakar kam se kam `k` hon. Ginti `n` se kahin zyaada badi ho sakti hai.**

```
Input:
3
5 10
3 8 5 2 7
4 100
1 2 3 4
3 6
3 3 3

Output:
6
0
3
```

Pehli class me pairs `2+8`, `3+7`, `3+8`, `5+7`, `5+8` aur `7+8` 10 tak pahunchte hain: 6 pairs. 5 wala student khud se pair nahi ban sakta. Doosri class me koi 2 scores 100 tak nahi pahunchte. Teesri class me 3 me se koi bhi 2 students 6 tak pahunchte hain, aur unme se 2 chunne ke 3 tareeke hain.

## Samasya samjho

**Statement padhna.** Ye A4 hai. Lagbhag 20 minutes ka plan rakho. Idea chhota hai, par points khone ki 3 jagahein hain: speed, jawab ka size, aur "pair" theek kya hai. 4 phrases ise tay karte hain: **2 different students**, **`i < j`**, **at least `k`**, aur **the count can be much larger than `n`**.

Kahaani: Nagpur ka ek school inter-school quiz me students ke pairs bhejta hai. Pair qualify karta hai agar 2 practice scores milakar kam se kam `k` hon. Teacher har class me mumkin pairs ki ginti chahti hain. Kahaani ke bina: alag positions ke wo unordered pairs gino jinki values ka sum kam se kam `k` ho.

Phrases, 1-1 karke:

- **"2 different students".** Student kabhi khud se pair nahi banta, chahe `2 · a_i ≥ k` ho. `k = 10` ke saath `3 8 5 2 7` me 5 `5+5` ki tarah nahi ginta.
- **"`i < j`".** Pair (`i`, `j`) aur pair (`j`, `i`) ek hi pair hain aur ek baar ginte hain.
- **"2 students with equal scores are still different students".** `k = 6` ke saath `3 3 3` me 3 pairs hain, 1 nahi.
- **"At least `k`".** Sum `k` ke barabar ho sakta hai. `k = 10` par `2+8 = 10` ginta hai.
- **"The count can be much larger than `n`".** `n` = 2·10^5 students ke saath `n(n − 1) / 2` = 19999900000 pairs hain. Ye lagbhag 2·10^10 hai, sabse bade 32-bit `int` 2147483647 se kaafi upar.

Galat solutions ke peeche ki galat padhaai:

- Har pair check karna, kyunki "pairs gino" sunne me "pairs par chalo" jaisa lagta hai.
- Ginti `int` me rakhna, kyunki har score `int` me fit hota hai.
- Student ko uska khud ka partner ginna, ya har pair do baar gin kar phir galat tareeke se theek karna.

> **Note:** Jab problem pairs ginti hai, type chunne se pehle sabse bada mumkin jawab nikaalo: `n` = 2·10^5 ke liye `n(n − 1) / 2` lagbhag 2·10^10 hai. Yahi ek line C++ me `long long` aur Java me `long` tay karti hai.

Hal ka dhaancha:

```
read t -> for each class: read n, k, a -> sort -> 2 pointers from both ends -> print a 64-bit count
```

## Hal tak pahuncho

> **Note:** Set A, problem A4. Suggested time: 20 minutes. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho. Agar tum yahan ek ghanta bacha kar pahunche ho, to tumhari raftaar achchi hai; submit se pehle in minutes me se 2 jawab ke type par lagao.

Pehle, ek muft chaal: jawab students ke order par nirbhar nahi karta. Pair qualify karta hai ya nahi ye sirf uske 2 scores par nirbhar hai, aur students ko kisi aur order me likhne se pairs ki ginti nahi badalti. To hum scores **sort** kar sakte hain. Maan lo `a` chhote se bade sorted hai.

Ab sorted array ka khaas fact. Kisi range ka sabse chhota score `a[l]` aur sabse bada `a[r]` lo. Agar `a[l] + a[r] ≥ k`, to `l` aur `r − 1` ke beech har `m` ke liye `a[m] ≥ a[l]`, to `a[m] + a[r] ≥ k` bhi. Ye `a[r]` ko bada partner maan kar `r − l` pairs hain, 1 step me mile.

Agar iske bajaye `a[l] + a[r] < k`, to `a[l]` range ke sabse bade score ke liye bhi bahut chhota hai. To `a[l]` range me kisi ke saath pair nahi banta, aur hum use hata sakte hain.

**Example 1:** `3 8 5 2 7`, `k = 10` → 6.

**Kyun ye example?** Isme `2 · a_i ≥ k` wale scores hain: 5, 7 aur 8. Jo program student ko khud se pair banne deta hai wo 3 extra "pairs" ginta hai. Sorted ye `2 3 5 7 8` hai. 6 asli pairs `2+8`, `3+7`, `3+8`, `5+7`, `5+8`, `7+8` hain.

**Example 2:** `3 3 3`, `k = 6` → 3.

**Kyun ye example?** Barabar scores alag students hain. 3 me se har 2 students theek 6 tak pahunchte hain, to saare 3 pairs ginte hain. Jo program positions ki jagah alag *values* ginta hai wo 0 ya 1 print karta hai.

**Example 3:** `4 5 4 5 1 9`, `k = 9` → 10.

**Kyun ye example?** Duplicates `k / 2` ke dono taraf baithe hain. 4 wale 2 students me se har ek 5 wale 2 students me se har ek ke saath pair banata hai: 4 pairs. 5 wale 2 students aapas me pair banate hain: 1. 9 wala student baaki saare 5 ke saath pair banata hai: 5. Kul 10. `4+4 = 8` aur `1+5 = 6` chook jaate hain.

**Example 4:** 1 student, koi bhi `k` → 0.

**Kyun ye example?** Koi pair hai hi nahi. `l = 0` aur `r = n − 1 = 0` wala loop ek baar bhi nahi chalna chahiye.

Edge cases, kisi bhi code se pehle:

- `n = 1`: 0.
- `k` 2 sabse bade scores ke jod se bada: 0.
- `k` 2 sabse chhote scores ke jod jitna ya kam: har pair, `n(n − 1) / 2`.
- `2 · a = k` wale bahut se barabar scores: `c` barabar students me `c(c − 1) / 2` pairs, koi self pair nahi.

### Brute force

Har pair check karo:

```
count = 0
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        if a[i] + a[j] >= k: count = count + 1
```

Ye sahi hai: `j` `i + 1` se shuru hota hai, to koi self pair nahi aur koi pair do baar nahi dikhta. Par ye `n(n − 1) / 2` checks karta hai, `n` = 2·10^5 ke liye lagbhag 2·10^10. Humne C++ version naapa: aisi 1 class ke liye 8 seconds se zyaada.

### Optimal

**Pehle ek behtar tareeka: binary search.** Sort ke baad har `i` ke liye hume `j > i` ki ginti chahiye jinka `a[j] ≥ k − a[i]` ho. Sorted array me wo `j` ek suffix banate hain. **Range `i + 1 .. n − 1` me** lower-bound search se pehla aisa `j` dhoondho, aur `n − j` jodo. Ye O(`n log n`) hai, kaafi tez. Shabd "range `i + 1 .. n − 1` me" zaroori hain: poore array me dhoondhne se `i` khud aur `i` se pehle ki positions bhi mil jaati hain.

**2-pointer tareeka.** Ye khaas fact ko seedha use karta hai aur kisi search ki zaroorat nahi:

```
sort a
count = 0, l = 0, r = n - 1
while l < r:
    if a[l] + a[r] >= k:
        count = count + (r - l)      // a[l..r-1] all pair with a[r]
        r = r - 1
    else:
        l = l + 1                    // a[l] pairs with nobody left
print count
```

Har pair theek ek baar kyun ginta hai? Har pair (`m`, `r`) jisme `m < r`, us pal gina jaata hai jab `r` right pointer ho aur test safal ho: tab `l` se `r − 1` tak ke saare `m` jude jaate hain, aur `r` retire hota hai, to wahi `r` phir kabhi use nahi hota. Hataya gaya `l` tabhi hatta hai jab wo bache hue sabse bade score ke saath bhi fail ho, to khel me bache scores me uska koi partner nahi; aur right se pehle retire hue scores uske saath tab gine gaye the jab wo retire hue, agar wo qualify karte the. Loop ke andar hamesha `l < r` hai, to student kabhi khud se pair nahi banta.

Chalo ise Example 3 par chalate hain, sorted `1 4 4 5 5 9`, `k = 9`. `l = 0`, `r = 5`: 1 + 9 = 10 ≥ 9, 5 − 0 = 5 jodo, `r = 4`. 1 + 5 = 6 < 9: `l = 1`. 4 + 5 = 9 ≥ 9: 4 − 1 = 3 jodo, kul 8, `r = 3`. 4 + 5 = 9: 3 − 1 = 2 jodo, kul 10, `r = 2`. 4 + 4 = 8 < 9: `l = 2`, jo `r` se milta hai. Jawab 10.

Har step `l` ko daayen ya `r` ko baayen chalata hai, to loop zyaada se zyaada `n − 1` baar chalta hai. Sort O(`n log n`) leta hai; scan O(`n`).

**Galat mod 1: har pair check karo.** Ye upar wala brute force hai, waise ka waisa submit kiya hua. Ye dono samples aur har chhota test pass karta hai, aur phir 2·10^5 students ki 1 class lagbhag 2·10^10 checks karwati hai. Contest me ye ek TLE hai jo ek penalty aur dobara likhne ke 5 minutes khaata hai.

**Galat mod 2: `int` ginti.** 2-pointer code sahi hai, par `count` `int` declare hai, kyunki har score `int` me fit hota hai. **Lekin ye galat jawab deta hai!** Jab lagbhag har pair qualify kare, asli ginti lagbhag 2·10^10 hai. `int` zyaada se zyaada 2147483647 rakhta hai, to ginti wrap ho jaati hai aur program aisa number print karta hai jo negative bhi ho sakta hai. Samples me ginti 10 ya kam hai, to wo pass hote hain. Humare hidden tests me 2·10^5 students ki ek class hai jahan har pair qualify karta hai: 19999900000 pairs.

**Galat mod 3: har jagah dhoondho, phir aadha karo.** Ek lubhaane wala shortcut: har student ke liye **poori** sorted list me `k − a_i` ya zyaada score wale partners gino, sab jodo, aur 2 se bhaag do kyunki har pair do baar dikha. Aadha karna 2 alag students ke pairs ke liye sahi hai, par poori list me student khud bhi hai. Jab bhi `2 · a_i ≥ k`, wo apna partner gina jaata hai, ek baar, aur aadha karna use nahi hataata. Example 1 par sum 2 · 6 + 3 = 15 hai, aur 15 / 2 = 7, 6 ki jagah. Sirf `i` ke daayen dhoondho, ya 2 pointers use karo.

**Contest me kaunsa 1 likho?** Binary search aur 2 pointers dono aaraam se pass hote hain. Binary search aksar jaldi sahi ho jaata hai, kyunki har student alag se handle hota hai aur dhyaan sirf range ki shuruaat, `i + 1`, ka rakhna hai. 2 pointers chhote hain aur sort ke baad linear, par `r − l` jodne ki wajah dimaag me saaf honi chahiye, warna tum `r − l + 1` jodoge aur ek self pair ginoge. Wo 1 likho jiska proof tum 1 sentence me bol sako.

**Submit se pehle 2 minutes me kaise check karo.** 3 chhote inputs chalao jinke jawab tumhe zubaani yaad hain: `k = 10` ke saath `5 5 5 5` (6, self pairs pakadta hai), `1` student (0, khaali loop check karta hai), aur `k = 2` ke saath score 1 ke 6 students (15, har pair). Phir `count` ka type 64 bits karo agar pehle se nahi hai.

> **Note:** "Pairs `i < j`" me 2 milte-julte jaal hain: (`i`, `i`) ginna aur (`i`, `j`) aur (`j`, `i`) dono ginna. Baad me total theek karne ke bajaye loop ka dhaancha hi dono ko bahar rakhe, jaise `j > i` ya `l < r` karte hain.

**C++.** `long long count` declare karo. Expression `r - l` ek `int` hai, aur `count += r - l` use `long long` me badalta hai, jo theek hai. Scores aur `k` `int` me fit hote hain, aur `a[l] + a[r]` zyaada se zyaada 2·10^9 hai, jo abhi bhi fit hota hai; humara reference phir bhi har jagah `long long` use karta hai. Binary-search tareeke ke liye `lower_bound(a.begin() + i + 1, a.end(), k - a[i])` sirf `i` ke daayen dhoondhta hai.

**Java.** `long count` declare karo. `Arrays.binarySearch` ke saath saavdhaan: duplicates ke saath ye **koi** milta index lauta deta hai, pehla 1 nahi, aur gaayab value ke liye negative code lautata hai. Ginti ke liye tumhe `x` ya zyaada value wala pehla index chahiye, to ek chhota lower-bound loop khud likho. Input byte buffer se padho; 2·10^5 numbers ke liye `Scanner` bahut dheema hai.

**Python.** Integers kabhi overflow nahi hote, to galat mod 2 nahi ho sakta. `bisect_left(a, k - a[i], i + 1)` sirf `i` ke daayen dhoondhta hai. 2·10^5 numbers ke liye 2-pointer loop kaafi tez hai.

**JavaScript.** Numbers 2^53 tak sateek hain, aur 2·10^10 usse kaafi neeche hai, to ginti ke liye saada number theek hai.

## Code likho

Type karne se pehle check karo:

- Kya array sorted hai?
- Kya loop `while l < r` hai, taaki koi student khud se pair na bane?
- Kya `count` 64-bit (`long long`, `long`) hai?
- Kya har class ke liye `count` reset hota hai?

[[code-tabs]]

Saare 5 versions scores sort karte hain aur 2 pointers ko ek doosre ki taraf chalate hain. Jab bache hue sabse chhote aur sabse bade score `k` tak pahunchte hain, to unke beech ke saare scores sabse bade ke saath pair bante hain, to `r − l` judta hai aur sabse bada retire hota hai. Warna sabse chhota retire hota hai. C, C++ aur Java me ginti 64-bit hai; Python aur JavaScript ko yahan kuch khaas nahi chahiye.

## Jaancho aur seekho

Chalo Python version ko sample 2 par dekhte hain: `k = 9` ke saath `4 5 4 5 1 9`, phir 1 student ki class.

[[visual:pairs-dry-run]]

Class 1 me pehla step ek saath 5 pairs jodta hai: sab 9 ke saath pair bante hain. Phir 1 retire hota hai, kyunki 1 + 5 bhi bahut chhota hai. 5 wale 2 students 1-1 karke retire hote hain, pehle 3 aur phir 2 jodte hue. Aakhir me 4 + 4 = 8 fail hota hai, `l` `r` se milta hai, aur ginti 10 hai. Class 2 me loop kabhi nahi chalta: 0.

Edge cases haath se:

- `k = 10` ke saath `5 5 5 5`: har step safal, 3, 2, 1 jodta hai: 6 pairs, jo 4 · 3 / 2 hai.
- `k = 11` ke saath `5 5 5 5`: har step fail, 0.
- `k = 1` ke saath `1 1 1 1 1`: 4 + 3 + 2 + 1 = 10, har pair.
- `k = 7` ke saath `1 2 3`: 1 + 3 fail, 2 + 3 fail, 0.

Phir brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests 1 se 20 tak ke scores aur 1 se 40 tak `k` use karte hain, to barabar scores aur theek `k` ke sums aam hain. Humara solution saare 300 par match hua. "Har jagah dhoondho, phir aadha karo" wala version zyaadatar par alag tha. `int` aur all-pairs versions saare 300 par match hue, kyunki chhote tests ki ginti chhoti hoti hai aur wo tez chalte hain; unhe sirf bade tests pakadte hain.

> **Note:** Chhote random tests logic check karte hain; wo kabhi overflow ya TLE nahi dikha sakte. Har problem ke liye limits ke bilkul upar ka 1 test bhi chalao, yahan 2·10^5 students jahan har pair qualify kare, aur jawab aur time dono dekho.

**Time complexity:** sort ke liye har class O(`n log n`), plus 2 pointers ke liye O(`n`); kul O(sum of `n` · log).

**Space complexity:** scores ke liye O(`n`).

Dilchasp baatein:

- **Jab bhi jawab order ko nazarandaaz kare, sort allowed hai.** Pairs, sets aur ginti aksar aisa karte hain.
- **1 comparison kai pairs tay kar sakta hai.** Agar sabse chhota score `a[r]` ke saath chalta hai, to har bada 1 bhi chalta hai: ye O(`n^2`) ko O(`n`) bana deta hai.
- **Dhaanche se gino, sudhaar se nahi.** `l < r` ya `j > i` banaavat se hi self pairs aur double counts bahar rakhte hain.

Humne kaise test kiya:

- Brute force chhoti classes par har pair check karta hai.
- `2 · a = k` wale barabar scores self pairs pakadte hain.
- `k = 2` ke saath 2·10^5 chhote scores ki class 19999900000 pairs banati hai: ye `int` ginti aur O(`n^2`) loop pakadti hai.
- 10^9 tak ke scores aur 2·10^9 tak `k` wali classes range ke upar ke sums check karti hain.
- Hazaaron tak chhoti classes `count` ka reset check karti hain.

Aam galtiyan:

- Har pair check karna.
- `int` ginti.
- Student ko khud se ginna.
- Poore array me dhoondh kar aadha karna.
- Java me duplicates ke saath `Arrays.binarySearch`.

Live contest me yahan penalty dilane wali sabse sambhavit galti galat mod 2 hai: tareeka sahi hai, samples pass hote hain, aur bade test par verdict wrong answer aata hai kyunki `count` `int` hai. 10 seconds lagao: `n(n − 1) / 2` nikaalo aur `long long` chuno.

Is chapter ki related problems: `shelf-gap-groups` (ek aur sorted array jahan sahi comparison sab tay karta hai) aur, library chapter se, `two-list-budget-pairs` (2 lists se pairs jinka total budget se zyaada nahi).

Interview follow-ups:

- **Agar sum theek `k` hona chahiye?** Sort aur 2 pointers ab bhi chalte hain, par barabar values me dhyaan chahiye; counts ka hash map aasaan hai: har score `x` ke liye `k − x` ke barabar pehle wale scores ki ginti jodo.
- **Agar sum `L` aur `R` ke beech hona chahiye?** Kam se kam `L` sum wale pairs gino, aur kam se kam `R + 1` sum wale pairs ghatao. Dono ek hi function use karte hain.
- **Agar ek hi class ke liye `q` alag targets `k` aayein?** Ek baar sort karo, phir har target ka jawab 2-pointer scan se O(`n`) me do, ya har student par binary search se O(`n log n`) me.
- **Agar kam se kam `k` sum wale triples ginne hon?** Sabse chhota member `i` fix karo, aur `i` ke daayen wale hisse par target `k − a[i]` ke saath 2-pointer ginti chalao. Ye O(`n^2`) hai, triples ki aam keemat.

**Revision card:** sort karo; `l = 0`, `r = n − 1`; jab tak `l < r`: agar `a[l] + a[r] ≥ k`, to `r − l` jodo aur `r` baayen chalao, warna `l` daayen chalao. Ginti lagbhag 2·10^10 tak jaati hai: 64-bit. Jaal: har pair check karna (TLE), `int` ginti (overflow), self pairs ya dono orders (sirf daayen dhoondho, self pairs wale sum ko kabhi aadha mat karo).

**Sort karo, 1 comparison ko pairs ka poora block ginne do, aur judge ke karne se pehle ginti ko 64 bits do.**
