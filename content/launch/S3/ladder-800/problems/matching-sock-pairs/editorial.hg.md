## Samasya

**Socks ke bundles ke har shipment ke liye, jahan bundle `i` me colour `c_i` ke `a_i` socks hain, print karo ki Farhan same colour ke kitne pairs bana sakta hai, aur kam se kam kitne extra socks use khareedne padenge taaki koi sock bina partner ke na bache.**

```
Input:
3
3
1 5
2 4
1 2
1
3 1
4
4 3
5 3
4 3
5 1

Output:
5 1
0 1
5 0
```

Pehle shipment me colour 1 ke 5 + 2 = 7 socks hain aur colour 2 ke 4. Isse 3 + 2 = 5 pairs bante hain, aur colour 1 ka 1 sock akela bachta hai, to Farhan 1 aur khareedta hai. Doosra shipment ek akela sock hai: 0 pairs, 1 sock khareedna. Teesre shipment me colour 4 ke 6 socks hain aur colour 5 ke 4: 3 + 2 = 5 pairs, aur kuch nahi bachta.

## Samasya samjho

Apne shabdon me: ek mill Farhan ko socks ke bundles bhejti hai. Har bundle ka 1 colour aur ek ginti hai. Same colour ke bundles ek se zyaada baar aa sakte hain, aur list me wo paas-paas nahi hote. Farhan same colour ke socks ka pair banata hai. Har shipment ke liye hum 2 numbers print karte hain: pairs ki ginti, aur kitne socks bina partner ke bache. Har akele sock ko apne colour ka theek 1 khareeda hua sock chahiye, to akele socks ki ginti hi kam se kam khareedne wale socks hain.

Jo phrases maayne rakhte hain:

- **"Kai bundles ka colour same ho sakta hai".** Yahi problem ka dil hai. Pehle sample ke 2 bundles `1 5` aur `1 2` dono colour 1 ke hain. Akele, har bundle 1 akela sock chhodta hai. Saath me wo 7 socks banate hain, yaani 3 pairs aur sirf 1 akela sock. To pehle har colour ke socks jodne hain, aur pair baad me banane hain.
- **"`1 ≤ c_i ≤ 100`".** Zyaada se zyaada 100 colours hain. Ye bahut chhota number hai. Hum har colour ka 1 counter size 101 ke simple array me rakh sakte hain.
- **"`1 ≤ a_i ≤ 10^9`" aur "`n` ka sum zyaada se zyaada `2 · 10^5` hai".** Ek bundle 32-bit `int` me fit hota hai. Par ek colour kai bundles me aa sakta hai. 10^9 socks wale 2 · 10^5 bundles milkar 2 · 10^14 socks banate hain. Ye number `int` me fit nahi hota.
- **"`t` shipments".** Har shipment khaali godown se dobara shuru hota hai. Shipment 1 ke socks shipment 2 ke socks se kabhi pair nahi bante.

Kam se kam kitne socks khareedne hain? Jis colour ka total even hai, uske saare socks pair ho jaate hain. Jis colour ka total odd hai, uska theek 1 sock akela bachta hai, aur us colour ka 1 sock khareedna use theek kar deta hai. Isse kam kaam nahi karega, kyunki us akele sock ka koi partner nahi. To jawab un colours ki ginti hai jinka total odd hai.

Ye raha sample 1 ka teesra shipment ek chhoti table me. Ye dikhata hai ki 2 jawab har colour ke total se aate hain, bundles se nahi:

| colour | bundles | total | pairs | lonely |
|---|---|---|---|---|
| 4 | 3 aur 3 | 6 | 3 | 0 |
| 5 | 3 aur 1 | 4 | 2 | 0 |
| all | 4 bundles | 10 | 5 | 0 |

4 me se har bundle ki ginti odd hai, phir bhi aakhir me koi sock akela nahi. 1 bundle ka akela sock same colour ke doosre bundle me apna partner dhoondh leta hai.

**Statement me chhupa ishaara.** Statement ki 3 chhoti baatein tool ki taraf ishaara karti hain. Pehli, "same colour kai bundles me aa sakta hai": hume colour ke hisaab se group karna hai, yaani har colour ki ek ginti. Doosri, "colours 1 se 100 tak": colour khud array ka index ban sakta hai, to na map chahiye na sorting. Teesri, "har bundle me 10^9 tak socks" ke saath "2 · 10^5 tak bundles": totals 2 · 10^9 se aage badh sakte hain, to har counter 64-bit hona chahiye. Jab statement chhote labels aur bade counts de, to socho "64-bit counters ka frequency array".

> **Note:** Labels ki chhoti range, jaise colours 1 se 100, label se index hone wale array ka ishaara hai. Har item ki badi ginti, jaise 10^9, ishaara hai ki un counts ke sums ko C++ me `long long` aur Java me `long` chahiye.

## Hal tak pahuncho

**Pehla sawaal:** kya bundles ka order maayne rakhta hai? Nahi. Pairs ko sirf colour se matlab hai. To hum har colour ke socks ko 1 dher me jama kar sakte hain, aur uske baad hi pair bana sakte hain. Chalo is idea ko chhote cases par test karte hain.

**Example 1:** bundles `1 5`, `2 4`, `1 2` → `5 1`.

**Kyun ye example?** Ye pehla sample hai, aur ye dikhata hai ki colour ke hisaab se merge kyun karna hai. Colour 1 ke 5 + 2 = 7 socks hain: 3 pairs aur 1 akela sock. Colour 2 ke 4 socks hain: 2 pairs. Total: 5 pairs, 1 sock khareedna. Agar hum har bundle ko alag pair karte, to bundle `1 5` 2 pairs aur 1 akela sock deta, aur `1 2` 1 pair deta. Yahan bhi 2 + 2 + 1 = 5 pairs hi hain, par colour 1 ke 2 akele socks, jisse hum 1 ki jagah 2 socks khareedte.

**Example 2:** bundles `4 3`, `5 3`, `4 3`, `5 1` → `5 0`.

**Kyun ye example?** Yahan har bundle ki ginti odd hai. 1 bundle ek baar me pair karne par wo 1 + 1 + 1 + 0 = 3 pairs aur 4 akele socks dete. Merge karne par colour 4 ke 6 socks hain aur colour 5 ke 4. Yaani 5 pairs aur 0 akele socks. Farak bada hai: merge karna chhoti baat nahi, ye dono numbers badal deta hai.

**Example 3:** bundle `3 1` → `0 1`.

**Kyun ye example?** Ye sabse chhota shipment hai. 1 sock se 0 pairs bante hain, aur us sock ko 1 partner chahiye. Hamari ginti ko total 1 wale colour ko sahi sambhaalna chahiye: 1 / 2 0 hai aur 1 % 2 1 hai.

**Example 4:** bundles `7 1000000000` aur `9 999999999` → `999999999 1`.

**Kyun ye example?** Counts bahut bade hain. Colour 7 se 500000000 pairs milte hain aur colour 9 se 499999999 pairs aur 1 akela sock. Total, 999999999, abhi bhi `int` me fit hota hai, jo 2147483647 se neeche hai. Ab sochiye yahi shipment colour 7 ke 5 bundles ke saath, har ek me 10^9 socks. Total 5 · 10^9 socks hai, yaani 2500000000 pairs. Ye `int` me fit nahi hota. Samples limit ke theek neeche ruk jaate hain; hidden tests nahi rukte.

**Lalchaane wala galat mod.** Bahut log sahi idea `int` counters ke saath likhte hain. Colour totals aur pair count sab `int` variables me rehte hain, kyunki har `a_i` fit hota hai. Code saare samples pass karta hai. **Lekin ye galat jawab deta hai!** Colour 1 ke 3 bundles lo, har ek me 10^9 socks. Sahi total 3 · 10^9 hai. Ek `int` zyaada se zyaada 2147483647 rakh sakta hai, to sum ghoom kar negative number ban jaata hai, aur program negative ya bahut chhoti pairs ki ginti print karta hai. Check "har value `int` me fit hai" sahi tha. Jo check chhoot gaya wo hai "kya sum fit hota hai?".

### Brute force

Brute force wahi karta hai jo Farhan haath se karta. Har ek sock ko uske colour ki tarah bichha do. List sort karo, taaki same colour ke socks paas-paas khade hon. Left se chalo: agar agla sock same colour ka hai, to ye 2 socks pair bante hain aur hum dono ko chhod dete hain; warna sock akela hai aur hum use ginte hain.

```
socks = []
for each bundle (c, a): add a copies of c to socks
sort socks
i = 0
while i < len(socks):
    if i + 1 < len(socks) and socks[i] == socks[i + 1]:
        pairs += 1; i += 2
    else:
        lonely += 1; i += 1
answer: pairs, lonely
```

Ye saaf taur par sahi hai: ye jitne padosi pair ho sakte hain utne pair karta hai, aur sorted list me 1 colour ke saare socks padosi hain. Par ye har sock ke liye list ki 1 entry banata hai. Ek bundle me 10^9 socks ho sakte hain, to is list ko 2 · 10^14 entries chahiye ho sakti hain. Brute force ko hum sirf chhote tests ke liye rakhte hain, har bundle me zyaada se zyaada 6 socks, taaki apna fast solution check kar sakein.

### Optimal

Hume socks ek-ek karke kabhi nahi chahiye. Hume sirf har colour ka total chahiye.

**Step 1: gino.** 101 counters ka array `cnt` rakho, har shipment ki shuruaat me sab 0. Har bundle `(c, a)` ke liye `cnt[c] += a` karo.

**Step 2: pair banao.** 1 se 100 tak har colour `c` ke liye pairs ki ginti `cnt[c] / 2` hai (integer division), aur akele socks ki ginti `cnt[c] % 2` hai. Inhe saare colours par jodo.

```
for each shipment:
    cnt[1..100] = 0
    for each bundle (c, a): cnt[c] += a
    pairs = sum of cnt[c] / 2
    extra = sum of cnt[c] % 2
    print pairs, extra
```

**Ye sahi kyun hai?** `s` socks wale 1 colour se hum zyaada se zyaada `s / 2` pairs bana sakte hain, kyunki har pair 2 socks leta hai. Aur hum hamesha theek utne bana sakte hain, har baar 2 socks lekar. Jo bachta hai wo `s % 2` socks hain: `s` even ho to 0, odd ho to 1. Alag colours ke socks kabhi pair nahi bante, to colours ek doosre se independent hain, aur totals bas jud jaate hain. Extra socks ke liye: har akele sock ko apne colour ka 1 naya sock chahiye, aur 1 naya sock sirf 1 akele sock ko bacha sakta hai. To kam se kam extra socks theek akele socks ki ginti hai.

**Numbers kitne bade ho sakte hain?** Ye solution ka doosra hissa hai, aur C++ aur Java me ye optional nahi.

- 1 colour shipment ke saare bundles jama kar sakta hai: zyaada se zyaada 2 · 10^5 bundles, har ek me zyaada se zyaada 10^9 socks. To `cnt[c]` 2 · 10^14 tak pahunch sakta hai.
- Pairs ki ginti saare socks ke aadhe se zyaada nahi: zyaada se zyaada 10^14.
- Extra socks ki ginti zyaada se zyaada 100 hai, har colour ka 1.

Ek `int` 2147483647 tak rakhta hai, lagbhag 2.1 · 10^9. C++ ka `long long`, ya Java ka `long`, lagbhag 9.2 · 10^18 tak rakhta hai. To `cnt` aur `pairs` 64-bit hone chahiye. Variable `extra` `int` me fit ho jaata, par yahan 4 bytes bachaane ki koi wajah nahi.

> **Note:** "Har value `int` me fit hai" ka matlab "sum `int` me fit hai" nahi. Type chunne se pehle sabse badi value ko terms ki sabse badi ginti se guna karo: yahan 10^9 guna 2 · 10^5 yaani 2 · 10^14.

**C++ details.** Shipments wale loop ke andar `long long cnt[101] = {0};` likho, taaki ye har baar fresh ho. `a` ko bhi `long long` me padho; akele `a` ke liye zaroori nahi, par isse types mix nahi hote. `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karo, aur output 1 string me banao. `int cnt[101]` mat likho: C++ me signed overflow undefined behaviour hai, aur practice me total bina kisi error message ke galat number ban jaata hai.

**Java details.** Loop ke andar `long[] cnt = new long[101];` likho. Java naye array ko 0 se bharta hai, to yahi reset bhi hai. Java me `int` overflow defined hai: wo chupchaap ghoom jaata hai, jo hamare liye utna hi bura hai. Fast byte reader ya `StreamTokenizer` se padho, aur `StringBuilder` se ek baar print karo.

**Python aur JavaScript.** Python integers zaroorat ke hisaab se badhte hain, to Python yahan overflow nahi kar sakta. JavaScript me har number 64-bit floating point value hai, jo poore numbers ko 2^53 tak, lagbhag 9 · 10^15, exact rakhti hai. Hamare totals 2 · 10^14 se neeche rehte hain, to simple numbers exact hain.

**Kharcha.** Hum har bundle ko ek baar dekhte hain, aur phir har shipment me 100 colours ko. `t` 10^4 tak hone par colours ke liye zyaada se zyaada 10^6 steps, aur bundles ke liye 2 · 10^5. Har shipment me 101 counters saaf karna sasta hai, aur isiliye colours 100 tak seemit hain.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya C++ aur Java me counters 64-bit hain?
- Kya counter array har shipment ke liye fresh hai?
- Kya hum pair karne se pehle same colour ke bundles merge karte hain?
- Kya hum har line me 2 numbers, 1 space se alag, har shipment ki 1 line print karte hain?

[[code-tabs]]

Python version array ki jagah dictionary use karta hai, taaki dry run sirf wahi colours dikhaye jo aate hain. Idea same hai: har colour ka 1 counter, har shipment ke liye naya bana. C++, Java aur C versions 101 `long long` ya `long` counters ka array use karte hain aur index 0 chhod dete hain.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: 3 shipments, 3, 1 aur 4 bundles ke saath.

[[visual:sock-pairs-dry-run]]

Pehle shipment me colour 1 5 par jaata hai, phir colour 2 4 par, phir colour 1 7 par. Jawab 3 + 2 = 5 pairs aur 1 extra sock hai. Doosre shipment me dictionary phir khaali se shuru hoti hai, colour 3 ko 1 sock milta hai, aur jawab `0 1` hai. Teesre shipment me colour 4 6 par khatam hota hai aur colour 5 4 par, to jawab `5 0` hai. 3 lines expected output se milti hain.

Pehle samples chalao. Phir haath se kuch cases check karo jo har galat idea ko todne ke liye chune gaye hain:

- `1 1000000000`, `1 1000000000`, `1 1000000000`: 3 · 10^9 socks wala 1 colour. Jawab `1500000000 0` hai. `int` total yahan toot jaata hai.
- Same colour wale 2 shipments, jaise `2 3` aur phir dobara `2 3`: har shipment akele `1 1` deta hai. Jo counter saaf nahi hota wo doosre ke liye `3 0` deta hai.
- `6 1` aur `6 1`: 1 sock wale 2 bundles. Merge karke wo 1 pair aur 0 extra banate hain. Bundle-dar-bundle pair karne par 0 pairs aur 2 extra.

Phir stress test: bahut saare chhote random shipments par brute force vs hamara solution, colours 1 se 4 aur har bundle me 1 se 6 socks, taaki same colour baar-baar aaye.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Saare 300 rounds match hue. Chhote tests overflow kabhi nahi pakad sakte, kyunki unke totals chhote hain. Uske liye bade tests chahiye: sirf 3 colours aur 10^9 ke paas counts wale shipments, jahan har colour ka total 2^31 se aage jaata hai. Un par `int` version kachra print karta hai, jabki brute force chalne ke liye bhi bahut slow hai. To hum unhe ek doosre sahi solution se check karte hain, jaise Python wala, jo overflow nahi kar sakta.

> **Note:** Chhoti random values wala stress test galat logic pakadta hai, par overflow kabhi nahi pakadta. Kam se kam 1 test aisa jodo jisme values maximum par hon aur ginti badi ho, aur use aise solution se compare karo jo overflow nahi kar sakta.

**Time complexity:** har shipment par O(n + 100), to kul O(sum of `n` + 100 · `t`).

**Space complexity:** input ke alawa counters ke liye O(100).

Dilchasp baatein:

- **Pehle merge, phir pair.** Pairs sirf har colour ke total par nirbhar hain, kabhi is par nahi ki socks bundles me kaise bante the.
- **"Kam se kam kharido" ka jawab parity ki ginti hai.** Ek colour ko theek tab 1 extra sock chahiye jab uska total odd ho.
- **Labels ki chhoti range map ko array bana deti hai.** Colours 1 se 100 ke saath colour hi index hai.

Aam galtiyan:

- Har bundle ko alag pair karna, same colour ke bundles merge kiye bina.
- Poore input ke liye 1 counter array rakhna aur shipments ke beech kabhi saaf na karna.
- 1 shipment ke jawab 2 lines me print karna, ya unke beech space na dena.
- Colour total ya pair count ko 32-bit `int` me rakhna.

**Ye problem jo jaal sikhata hai: total ka int overflow.** Har `a_i` `int` me fit hota hai, to `int` counter safe lagta hai, aur har sample pass hota hai. Par 10^9 ke 3 bundles ka sum hi 3 · 10^9 hai, aur `int` bina kisi chetaavni ke ghoom jaata hai, to hidden test ko pairs ki galat ginti milti hai. Har submit se pehle sabse badi value aur terms ki sabse badi ginti dhoondho, unhe guna karo, aur 2 · 10^9 se compare karo. Agar bada hai, to sum ke liye C++ me `long long` aur Java me `long` use karo.

Related problems: is chapter ka `handshake-total` bhi ek ginti rakhta hai jo `int` range se aage badhti hai, aur S3 ka pehle wala `same-badge-pairs` barabar labels ke pairs ginta hai, isi 64-bit jaal ke saath.

Interview follow-ups:

- **Agar colours 10^9 tak jaayein?** 10^9 counters ka array bahut bada hai. Colour se count tak hash map use karo, ya bundles ko colour se sort karke barabar colours ke runs jodo. Baaki sab same rehta hai.
- **Agar Farhan khareedne ki jagah socks phenk bhi sakta ho?** Tab har akele sock ke liye ya to partner khareeda jaata hai ya wo phenka jaata hai; akele socks ki ginti, yaani odd colours ki ginti, dono cases me actions ki ginti hai.
- **Agar pair koi bhi 2 socks ho sakte hain jinke colours me zyaada se zyaada 1 ka farak ho?** Tab colours independent nahi rehte, aur merge-phir-pair idea ko 1 se 100 tak colours par ek greedy walk chahiye, jo akele sock ko agle colour tak le jaaye.

**Har shipment ke liye fresh array ke saath colour se group karo, phir har total ke liye 64-bit counters use karo: bahut saari `int` values ka sum `int` nahi hota.**
