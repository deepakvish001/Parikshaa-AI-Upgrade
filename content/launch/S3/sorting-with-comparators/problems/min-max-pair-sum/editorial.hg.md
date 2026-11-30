## Samasya

**`2n` job times diye hain; unhe `n` jodiyon me aise baanto ki sabse bada jodi sum jitna ho sake chhota ho, aur wo sum print karo.**

```
Input:
3
4 9 1 7 3 6

Output:
10
```

Sorted times hain 1, 3, 4, 6, 7, 9. Sabse chhote job ko sabse lambe ke saath rakho, 2nd chhote ko 2nd lambe ke saath, aur aise hi: 1 + 9, 3 + 7 aur 4 + 6. Har machine 10 par khatam hoti hai. Koi baantwaara isse behtar nahi kar sakta, kyunki 9 wale job ko saathi chahiye, aur sabse chhota saathi, 1, bhi 10 banata hai.

## Samasya samjho

Turant code par mat koodo. Jawab 1 number hai, par uske peeche bahut saare baantwaaron me se ek chunaav hai. Hume jaanna hai ki kaunsa baantwaara best hai, aur **kyun**. Chalo statement dheere padhte hain.

Statement ko tod kar dekho:

- **Har machine theek 2 jobs chalati hai.** To hum `2n` jobs ko `n` jodiyon me baant-te hain. Har job theek ek baar use hota hai.
- **Machine apne 2 times ke sum ke baad khatam hoti hai.** Saari machines saath shuru hoti hain, to team **sabse bade** jodi sum ka intezaar karti hai.
- **Jodiyan hum chunte hain.** Lakshya us sabse bade sum ko jitna ho sake chhota karna hai: ek "maximum ko minimise karo" kaam.
- **Hum sirf value print karte hain.** Jodiyan nahi. Kai baantwaare same best value tak pahunch sakte hain; wo theek hai.

Hal pata nahi, par dhaancha pata hai:

```
read the times -> decide which job goes with which -> print the largest pair sum of that choice
```

> **Note:** "Sabse bade ko jitna ho sake chhota karo" ko **minimax** lakshya kehte hain. Aise kaamon me achha pehla kadam hai sabse extreme item ko dekhna, yahan sabse lamba job, aur poochhna ki uske liye kya best hai. Isse aksar baaki tay ho jaata hai.

### Input ke sawaal

- Kitni machines? **1 se 4 · 10^4 tak**, to 8 · 10^4 tak jobs.
- Job kitna lamba? **1 se 2 · 10^9 microseconds tak.** Har time 32-bit `int` me aata hai, jiski sabse badi value 2147483647 hai. Par 2 times ka **sum** 4 · 10^9 ho sakta hai, aur wo nahi aata.
- Kya times repeat ho sakte hain? **Haan.**

### Output ke sawaal

- Kitne numbers? **1**: sabse achha mumkin sabse bada jodi sum.
- Wo kitna bada ho sakta hai? **4 · 10^9 tak**, to use 64-bit type chahiye: C++ me `long long`, Java me `long`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain.

**Example 1:** times `4 9 1 7 3 6` → `10`.

**Kyun ye example?** Ye pattern saaf dikhata hai: sort ke baad 1 + 9, 3 + 7 aur 4 + 6 sab 10 hain. Ye ye bhi dikhata hai ki neighbours jodne wala "natural" baantwaara kitna bura hai: 1 + 3, 4 + 6, 7 + 9 16 deta hai, kyunki ye 2 sabse lambe jobs ko 1 machine par rakh deta hai.

**Example 2:** times `1500000000 2000000000 1000000000 1700000000` → `3200000000`.

**Kyun ye example?** Sort karne par jodiyan hain 1000000000 + 2000000000 = 3 · 10^9 aur 1500000000 + 1700000000 = 3.2 · 10^9. Dono sums 2147483647 se bade hain. Jo program 32-bit `int` me jode, use yahan 2 negative numbers milte hain. Ye example us bug ko dikha deta hai.

**Example 3:** times `5 5 5 5 1 1 1 1` → `6`.

**Kyun ye example?** Sirf 2 alag times. Best plan har machine ko 1 chhota aur 1 lamba job deta hai: har ek 6. Agar 5 wale 2 jobs ek machine share karein, to us machine ko 10 chahiye. Ye example dikhata hai ki "lambe jobs ko faila do" hi samasya ka dil hai.

Har baar haath se humne kya kiya? Humne **sabse lamba** job dekha aur use hamare paas ka **sabse chhota** saathi diya. Phir jo bacha uske saath bhi wahi kiya: bacha hua sabse lamba job bache hue sabse chhote ke saath. Har baar humne ek lambe job ko ek chhote se "balance" kiya.

Observations:

- Sabse lamba job ek farsh tay karta hai: jawab kam se kam longest + shortest hai, kyunki sabse lambe job ko koi saathi chahiye, aur koi saathi sabse chhote job se chhota nahi.
- Sabse lambe job ko sabse chhota saathi dena sahi lagta hai. Par kya ye hamesha sahi hai? Koi doosra chunaav baaki machines ki madad kar sakta hai. Hume proof chahiye.
- Sort ke baad "bacha hua sabse chhota aur bacha hua sabse lamba" bas array ke 2 sire hain, andar ki taraf badhte hue.
- Farsh longest + shortest hamesha jawab nahi. `1 8 9 10` ke liye jodi 1 + 10 11 hai, par doosri machine ko 8 + 9 = 17 milta hai. To hume har jodi dekhni hai, sirf bahar wali nahi.

### Brute force

Seedha tareeka har baantwaara try karna hai. Pehla job lo, use har doosre job ke saath try karo, aur baaki ko isi tarah hal karo.

```
best_of(jobs):
    if jobs is empty: return 0
    take the first job f
    answer = infinity
    for each other job g:
        worst = max(f + g, best_of(jobs without f and g))
        answer = min(answer, worst)
    return answer
```

Ye saaf taur par sahi hai: ye har mumkin baantwaara dekhta hai. Par kitne hain? Pehle job ke 2n − 1 chunaav hain, agle khaali job ke 2n − 3, phir 2n − 5, aur aise hi. 12 jobs ke liye ye 11 · 9 · 7 · 5 · 3 · 1 = 10395 baantwaare hain. 40 jobs ke liye lagbhag 3 · 10^23. Hum ise sirf zyada se zyada 12 jobs wale tests par use karte hain.

Ab lalchaane wala galat mod. "Times sort karo aur neighbours jodo: a[0] ke saath a[1], a[2] ke saath a[3], aur aise hi. Milte julte jobs saath, saaf suthra lagta hai." **Lekin ye galat jawab deta hai!** Example 1 me ye 7 ko 9 ke saath jodta hai, aur us machine ko 16 chahiye. Neighbours jodna jodi sums ko ek doosre se **alag** banane ka sabse achha tareeka hai; ye 2 sabse lambe jobs ko saath rakhta hai, jo sabse bade sum ke liye sabse buri baat hai.

Doosra, zyada baareek galat mod: sorted list ko chhote half aur lambe half me todo, aur unhe same order me jodo, a[i] ke saath a[n + i]. `1 2 3 4` ke liye ye 1 + 3 aur 2 + 4 = 6 deta hai, par best hai 1 + 4 aur 2 + 3 = 5. Sabse lambe job ko chhote jobs me se **sabse lamba** mila. Halves ko ulti dishaon me jodna hoga.

### Optimal

Plan: **sort karo, phir 2 siron se andar ki taraf jodo**: a[0] ke saath a[2n − 1], a[1] ke saath a[2n − 2], …, a[n − 1] ke saath a[n]. Jawab in n sums me sabse bada hai.

**Ye sahi kyun hai: exchange argument.** Times sort karo. Maan lo `m` sabse chhota job hai aur `x` sabse lamba. **Koi bhi** baantwaara lo, shayad best wala. Usme `x` kisi job `y` ke saath juda hai, aur `m` kisi job `z` ke saath. (Agar `x` pehle se `m` ke saath hai, to kuch karna nahi.) Ab saathi badlo: jodiyan (x, m) aur (y, z) banao. 2 naye sums dekho:

- x + m ≤ x + y, kyunki m sabse chhota hai, to m ≤ y.
- y + z ≤ y + x, kyunki x sabse lamba hai, to z ≤ x.

Dono naye sums zyada se zyada x + y hain, jo purane baantwaare me pehle se ek sum tha. Baaki jodiyan nahi badli. To sabse bada sum **nahi** badha. Matlab: hamesha ek best baantwaara hai jisme sabse lamba job sabse chhote ke saath hai.

Chalo Example 1 par 1 swap dekhte hain. Maan lo koi jodta hai (9, 3), (1, 7) aur (4, 6). Sums hain 12, 8 aur 10, to aakhri machine 12 par khatam hoti hai. Yahan x = 9 y = 3 ke saath hai, aur m = 1 z = 7 ke saath. Saathi badlo: (9, 1) aur (3, 7). Naye sums 10 aur 10 hain, aur (4, 6) abhi bhi 10 hai. Sabse bada sum 12 se 10 par gira. Swap kabhi nuksaan nahi karta, aur yahan to madad bhi karta hai.

Ties argument nahi todti. Agar kai jobs ka time sabse chhota hai, to `m` unme se koi bhi ho sakta hai, aur m ≤ y phir bhi sach hai. Sabse lambe ke liye bhi yahi.

Ab `x` aur `m` hatao. Jo bacha wo 1 machine kam ke saath wahi samasya hai, aur wahi argument kehta hai: bache hue sabse lambe job ko bache hue sabse chhote ke saath jodo. Ise n baar dohraane se theek a[i] ke saath a[2n − 1 − i] milta hai. To hamara baantwaara best jitna achha hai: ye optimal hai.

> **Note:** "Koi bhi best jawab lo aur 2 cheezein bina use bura kiye badlo" wala proof **exchange argument** kehlata hai. Ye dikhane ka standard tareeka hai ki koi greedy chunaav safe hai. Sorting par based greedy problems me tum ise baar baar use karoge.

**C++: sort aur uska comparator.**

```cpp
sort(a.begin(), a.end(), [](int x, int y) { return x < y; });
```

Lambda kehta hai "x y se pehle jaata hai jab x chhota ho": chhote se lambe. Ye strict hai, `x < y`, to 2 barabar times dono dishaon me ek doosre se "pehle nahi" hain, jaisa `sort` ko chahiye. Tab a[0] sabse chhota job hai aur a[2n − 1] sabse lamba, aur jodiyan 2 siron se padhi jaati hain. Barabar times kisi bhi order me nikal sakte hain, par usse koi sum nahi badal sakta, to yahan stable sort nahi chahiye.

**Sum 64-bit hona chahiye.**

```cpp
long long s = (long long)a[i] + a[2 * n - 1 - i];
```

Cast plus se **pehle** aata hai, to jodna 64 bits me hota hai. `(long long)(a[i] + a[2 * n - 1 - i])` likhna bahut der hai: `int` jodna pehle hi ghoom chuka hai. Example 2 ke liye 32 bits me 1500000000 + 1700000000 hai 3200000000 − 4294967296 = −1094967296. Java me bhi same: `long s = (long) a[i] + a[2 * n - 1 - i];`. Jo Java program sum ko `int` me rakhe wo Example 2 ke liye −1094967296 print karta hai, ek negative finishing time.

**Java: `int[]` par `Arrays.sort`.** Ye chhote se bade sort karta hai aur koi comparator nahi leta. Hume bilkul yahi order chahiye, to `Arrays.sort(a)` hi poora sort hai. Agar kabhi lambe jobs pehle chahiye, to sort karke array doosre sire se padho; `int[]` ke liye koi reverse comparator nahi, aur yahan uski zaroorat bhi nahi.

**Python aur JavaScript.** Python ka `sorted` aur uske bade integers code ko 3 lines ka bana dete hain: sort, phir `max(a[i] + a[2 * n - 1 - i] for i in range(n))`. JavaScript ko `a.sort((x, y) => x - y)` chahiye; function ke bina wo times ko text ki tarah sort karta hai. Uske numbers 4 · 10^9 ko exact rakhte hain.

Chalo plan ko Example 3 par check karte hain. Sorted: 1, 1, 1, 1, 5, 5, 5, 5. Jodiyan hain a[0] + a[7] = 6, a[1] + a[6] = 6, a[2] + a[5] = 6, a[3] + a[4] = 6. Sabse bada 6 hai. Sahi.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- Kya jodne se pehle array chhote se bade sort hua?
- Kya a[i] ka saathi a[2n − 1 − i] hai, a[i + 1] nahi aur a[n + i] nahi?
- Kya loop i par 0 se n − 1 tak hai, theek n jodiyan?
- Kya sum `long long` (C++) ya `long` (Java) hai, cast plus se pehle?
- Kya hum sums me **sabse bada** print karte hain, sabse chhota ya total nahi?
- Kya input tez padha ja raha hai? 8 · 10^4 tak numbers ho sakte hain.

[[code-tabs]]

C++ aur Java code milte hain: 2n times padho, sort karo, i ko 0 se n − 1 tak chalao, sabse bada jodi sum rakho, print karo. C++ reader poora input 1 `fread` se leta hai; Java reader har number `DataInputStream` ke bytes se banata hai. C me `qsort` ek compare function use karta hai jo `(x > y) - (x < y)` lautata hai, aur sum `long long` hai, `%lld` se print.

Loop i = n − 1 par kyun rukta hai? Har i 2 jobs use karta hai: chhote sire se a[i] aur lambe sire se a[2n − 1 − i]. i = n − 1 par saathi a[n] hai, theek uske baad wala job, aur 2 sire mil gaye. Aage jaane se wahi jobs phir se jud jaate, ulti disha me.

Yahi loop 2 pointers se bhi likha ja sakta hai, `lo = 0` aur `hi = 2n − 1`, ek doosre ki taraf badhte hue jab tak mil na jaayen. Jodiyan wahi hain; jo roop padhne me aasaan lage wo chuno.

> **Note:** Jawab ka ek tez check hai: wo hamesha kam se kam longest + shortest hai, aur kam se kam total time bata n, kyunki n machines milkar har job chalati hain. Agar tumhara output kabhi in dono me se kisi se neeche ho, to tumhara baantwaara ya sum galat hai.

## Jaancho aur seekho

Chalo code ko 8 times par chalate hain: `9 2 8 10 1 7 4 9`. Hum sort, 2 siron se har jodi, aur har baar sabse bade sum ka badhna dekhte hain.

[[visual:pairs-dry-run]]

Sort deta hai 1, 2, 4, 7, 8, 9, 9, 10. Machine 1 ko milta hai 1 + 10 = 11, pehla best. Machine 2 ko 2 + 9 = 11, koi badlaav nahi. Machine 3 ko 4 + 9 = 13, naya best. Machine 4 ko 7 + 8 = 15, phir naya best. To aakhri machine 15 par khatam hoti hai. Dhyan do ki yahan sabse bada sum **beech** wali jodi se aata hai, sabse lambe job se nahi: isiliye hume saari n jodiyan check karni hain, sirf a[0] + a[2n − 1] nahi.

**Time complexity:** 2n times sort karne ke liye O(n log n), 8 · 10^4 times par lagbhag 1.3 · 10^6 comparisons. Jodne wala loop O(n) hai. Padhna O(n) hai.

**Space complexity:** times ke liye O(n).

Dilchasp observations:

- **Sorting batati hai ki kaunsi jodiyan banani hain.** Sort ke baad best baantwaara bas "2 sire, andar ki taraf" hai.
- **Greedy ko proof chahiye.** Exchange argument "sahi lagta hai" ko "sahi hai" me badal deta hai.
- **Sums range ko dugna karte hain.** Times 32 bits me aate hain; unke sums ko 64 chahiye.

Humne kaise test kiya:

- Brute force ne zyada se zyada 12 jobs wale har test par har baantwaara try kiya.
- Random aur sorted tests neighbours jodna pakadte hain.
- `1 2 3 4` jaise chhote tests halves ko same order me jodna pakadte hain.
- Jin tests me har time 1.5 · 10^9 aur 2 · 10^9 ke beech hai, aur 3 · 10^9 aur usse zyada ke sums wale samples, 32-bit sum pakadte hain.

Aam galtiyan:

- Sort ke baad neighbours jodna.
- a[i] ko a[n + i] ke saath jodna.
- 2 `int`s jodna aur baad me cast karna.
- Sirf a[0] + a[2n − 1] print karna: sabse bada sum beech ki jodi se aa sakta hai.
- JavaScript me compare function bhool jaana.

Is chapter ki related problems: `closest-gap-pairs` (sorting se tay karna ki kaunsi jodiyan maayne rakhti hain) aur `kth-after-sort` (ek baar sort karo, phir positions padho).

Interview follow-ups:

- **Agar lakshya sabse chhote jodi sum ko jitna ho sake bada karna ho to?** Wahi baantwaara chalta hai. Exchange argument doosri taraf se chalao: sabse chhote job ki sabse zyada madad sabse lamba saathi karta hai.
- **Agar jodiyan bhi print karni hon to?** Har i ke liye a[i] aur a[2n − 1 − i] print karo. Agar input positions chahiye, to times padhne wale comparator ke saath index array sort karo, `[&](int i, int j) { return t[i] < t[j]; }`, aur indices ko 2 siron se jodo.
- **Agar machine zyada se zyada 2 jobs chala sake, par machines ki ginti free ho, aur har machine ko deadline T tak khatam hona ho to?** Sort karo, phir 2 pointers use karo: agar bacha hua sabse chhota aur sabse lamba T ke andar saath fit ho jaayen, to unhe jodo; warna sabse lamba akela chalta hai. Har kadam 1 machine use karta hai. Ye greedy, jo exchange argument se hi prove hota hai, sabse kam machines deta hai.
- **Agar 2n + 1 jobs hon, to 1 machine sirf 1 job chalaye?** Sabse lambe job ko akela chalne do, phir baaki ko 2 siron se jodo. Wahi swap ise prove karta hai: agar sabse lamba job x y ke saath juda hai jabki koi job w akela chal raha hai, to x ko akela chalao aur w ko y ke saath jodo. Tab x ≤ x + y aur w + y ≤ x + y, to kuch bura nahi hota.
- **Agar har machine 3 jobs chalaye to?** 2 siron wala idea ab seedhe kaam nahi karta, aur aam taur par samasya bahut mushkil ho jaati hai. Interview me safe jawab ye kehna hai, phir chhote inputs ke liye brute force par baat karna.
- **Agar jobs ek ek karke aayein aur jawab ko up to date rakhna ho to?** Times ko ek sorted structure me rakho, par dhyan do ki 1 naya job har jodi ko khiska deta hai, to jawab ek saath kai jodiyon me badal sakta hai. Har insert ke baad 1 pass se dobara banana O(n) hai.

**Revision card:** chhote se bade sort karo, a[i] ko a[2n − 1 − i] ke saath jodo, jawab = un sums me sabse bada, 64 bits me (`(long long)a[i] + …`, Java `(long)`); O(n log n). Proof: saathi badlo taaki sabse lamba job sabse chhote ke saath ho, maximum kabhi nahi badhta. Neighbours kabhi mat jodo, halves ko same order me kabhi mat jodo, `int` me kabhi mat jodo.

**Sabse buri jodi ko chhota rakhne ke liye extremes ko balance karo: sabse lamba job hamesha sabse chhote ke saath jaata hai.**
