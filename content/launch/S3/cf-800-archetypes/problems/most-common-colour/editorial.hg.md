## Samasya

**`t` test cases hain. Har ek me `n` patang hain, aur patang `i` ka rang `c_i` hai. Kam se kam patang dobara rango taaki saari patang ek hi rang ki ho jaayen. Sabse kam repaints print karo, aur ye bhi ki kitne alag rang is sabse kam repaints ke saath aakhri rang ban sakte hain.**

```
Input:
3
6
4 7 4 2 4 9
5
3 3 3 3 3
4
10 20 30 40

Output:
3 1
0 1
3 4
```

Pehle test me rang 4 3 baar aata hai, kisi bhi doosre rang se zyaada. Rang 4 rakhne ka matlab baaki 3 patang dobara rangna, aur koi doosra rang isse behtar nahi, to jawab `3 1` hai. Doosre test me saari patang pehle se match karti hain: 0 repaints, aur sirf rang 3 chalta hai. Teesre test me har rang ek baar aata hai. Jo bhi rang rakho, 3 patang badalti hain, to saare 4 rang mumkin hain: `3 4`.

## Samasya samjho

Kahaani: Ahmedabad me Uttarayan se pehle ek kite club chahta hai ki uski `n` patang show ke liye 1 rang me udein. Har patang ka pehle se ek rang hai, code `c_i` ke roop me. 1 patang dobara rangna 1 brush ka kaam hai. Kahaani ke bina: numbers ki list me kam se kam entries badlo taaki saari entries barabar ho jaayen, aur batao kitni target values us minimum tak pahunchti hain.

Ye ek **counting** problem hai, is chapter ka teesra archetype. Counting problem me input ka order maayne nahi rakhta; sirf ye maayne rakhta hai ki har value kitni baar aati hai.

Wo shabd jo problem tay karte hain:

- **"The same colour".** Aakhri rang har patang ke liye 1 value hai. Ye pehle se use hua rang ho sakta hai ya ek naya 1.
- **"Fewest repaints".** Hum badalne wali patang ginte hain, badalne wale rang nahi.
- **"How many different colours could be the final colour".** Ye tie ka rule hai. Agar 2 rang dono sabse kam repaints dete hain, to doosra number 2 hai.
- **`1 ≤ c_i ≤ 10^6`, `t ≤ 10^4`, sum of `n` ≤ 10^5.** Rang 10^6 tak ke codes hain, par ek test bahut chhota ho sakta hai. `t` ki limits utni hi maayne rakhti hain jitni `n` ki.

> **Note:** Counting problem me pehle poocho: agar main input ko shuffle kar doon, to kya jawab badlega? Yahan nahi badalta. Ye batata hai ki positions ke baare me sochna band karo aur counts ke baare me socho.

Hal ka dhaancha:

```
read t -> for each test: read n and the colours -> count each colour -> repaints and ties -> print 2 numbers
```

## Hal tak pahuncho

Counting problem me **pehla sawaal jo poochna hai**: *kya jawab sirf is par depend karta hai ki har value kitni baar aati hai?* Yahan patang kisi bhi order me ho sakti hain; patang 1 ya patang 5 ko rangna ek hi kaam hai. To haan. Hum pehle ginte hain aur phir counts ke baare me sochte hain.

**Example 1:** `4 7 4 2 4 9` → `3 1`.

**Kyun ye example?** Counts ye hain: rang 4 teen baar, rang 7, 2 aur 9 ek-ek baar. Agar hum rang 4 rakhein, to baaki 3 patang badalti hain. Agar rang 7 rakhein, to baaki 5 patang badalti hain. Sabse common rang rakhna best hai, aur sirf rang 4 sabse common hai.

**Example 2:** `1 6 6 1 5 1 6` → `4 2`.

**Kyun ye example?** Isme top par tie hai. Rang 1 aur 6 dono 3 baar aate hain, rang 5 ek baar. 1 rakhne se teeno 6 aur 5 dobara rangte hain: 4 repaints. 6 rakhne se bhi 4. 5 rakhne se 6. To sabse kam 4 hai, aur 2 rang wahan pahunchte hain.

**Example 3:** `10 20 30 40` → `3 4`.

**Kyun ye example?** Har count 1 hai. Jo bhi rang rakho, 3 patang rangni bachti hain, to saare 4 rang tie karte hain.

**Example 4:** `3 3 3 3 3` → `0 1`.

**Kyun ye example?** Kuch karna hi nahi. 0 repaints aur 1 mumkin rang. Ye wo case hai jahan "hamesha kam se kam 1 patang rangta hai" wala program toot jaata hai.

Ab counts ko ek table me jodte hain aur rule dhoondhte hain:

| Rang | `n` | Sabse bada count | Us count wale rang | Jawab |
|---|---|---|---|---|
| `4 7 4 2 4 9` | 6 | 3 | 1 | `3 1` |
| `1 6 6 1 5 1 6` | 7 | 3 | 2 | `4 2` |
| `10 20 30 40` | 4 | 1 | 4 | `3 4` |
| `3 3 3 3 3` | 5 | 5 | 1 | `0 1` |

**Guess.** Maan lo `top` kisi bhi rang ka sabse bada count hai. Sabse kam repaints `n - top` hain, aur doosra number ye hai ki kitne rang theek `top` baar aate hain.

Chapter ki seekh ye hai ki fit hone wali table ek guess hai, solution nahi. To ye raha proof.

**Proof.** Koi bhi aakhri rang `X` chuno, aur `cnt(X)` ho kitni patang ka rang pehle se `X` hai (koi nahi to 0).

- Har wo patang jo pehle se `X` nahi, dobara rangni padegi, warna uska rang alag rahega. Ye `n - cnt(X)` patang hain, to hume kam se kam `n - cnt(X)` repaints chahiye.
- Theek unhi patang ko rangna kaam karta hai. To `X` chunne ki keemat theek `n - cnt(X)` hai.

Keemat sabse kam tab hai jab `cnt(X)` sabse bada ho, yaani jab `cnt(X) = top`. To sabse kam repaints `n - top` hain, aur jo rang wahan pahunchte hain wo theek `top` count wale rang hain.

Bilkul naye rang ka kya, 1 jo kisi patang ke paas abhi nahi? Uska count 0 hai, to wo `n` repaints leta hai. Kyunki `n ≥ 1`, koi rang kam se kam ek baar aata hai, to `top ≥ 1` aur `n - top < n`. Naya rang kabhi best choices me nahi hota, aur doosra number sirf input me aane wale rang ginta hai.

> **Note:** Proof ke 2 hisse hain: ek lower bound ("kam se kam itne chahiye") aur ek construction ("itne kaafi hain"). Is level ke zyaadatar counting aur greedy proofs ka theek yahi roop hai. Agar tum sirf 1 hissa dikha sako, to tumhe abhi jawab nahi pata.

### Brute force

Har us rang ke liye jo aata hai, saari patang par chal kar gino kitni patang ka wo rang pehle se hai. Uski keemat `n` minus wo count hai. Sabse chhoti keemat rakho aur kitne rang wahan pahunchte hain.

```
for each kite i:
    same = 0
    for each kite j: if c[j] == c[i]: same = same + 1
    cost of colour c[i] = n - same
answer = smallest cost, and how many different colours have it
```

Ye seedha proof follow karta hai, to sahi hai. Har patang ek poori walk shuru karti hai, to iski keemat `n^2` steps hai: `n = 10^5` par 10^10. Chhote tests check karne ke liye theek hai aur asli limits ke liye bahut dheema.

### Optimal

Hume har rang ka count chahiye. 2 standard tareeke ye lagbhag O(`n`) ya O(`n log n`) me karte hain.

**Tareeka 1: sort karo, phir runs gino.** Sort ke baad barabar rang ek doosre ke paas runs me baithte hain. Ek baar chalo, aur jab run khatam ho, uski length us rang ka count hai:

```
sort c
top = 0, ways = 0, run = 0
for i = 0 .. n-1:
    run = run + 1
    if i == n-1 or c[i+1] != c[i]:      // the run of c[i] ends here
        if run > top: top = run, ways = 1
        else if run == top: ways = ways + 1
        run = 0
print n - top, ways
```

Sort O(`n log n`) leta hai, walk O(`n`). Ye hamara reference hai.

**Tareeka 2: count table.** Rang zyaada se zyaada 10^6 hain, to 10^6 + 1 size ka array `cnt` har count rakh sakta hai. Har patang ke liye `cnt[c[i]]` me 1 jodo. Phir sirf is test ke rang dekho `top` aur `ways` ke liye (har rang ek baar gino). Agle test se pehle sirf wahi cells 0 karo jo is test ne chhuye, iske rangon par dobara chal kar. Tab har test O(`n`) leta hai.

Example 2 sorted: `1 1 1 5 6 6 6`. 1s ka run length 3 par khatam hota hai: `top = 3`, `ways = 1`. 5 ka run length 1 ka hai: kuch nahi badalta. 6s ka run length 3 ka hai, `top` ke barabar: `ways = 2`. Jawab `7 - 3 = 4` aur 2 hai.

Wahi Example 2 Tareeka 2 se: walk `cnt[1]` me teen baar 1 jodti hai, `cnt[6]` me teen baar aur `cnt[5]` me ek baar. Phir hum is test ke rangon par dobara chalte hain. Jab kisi rang se pehli baar milte hain to uska count `top` se compare karte hain; har rang ko sirf ek baar ginne ke liye, padhte hi uska cell 0 kar dete hain. Yahi ek trick agle test ka reset bhi kar deti hai. Rang 1 `top = 3`, `ways = 1` deta hai. Rang 6 tie deta hai, `ways = 2`. Rang 5 chhota hai. Kisi rang par baad ki har visit 0 paati hai aur skip hoti hai. Jawab phir `4 2` hai, aur table agle test ke liye saaf hai.

Kaun sa tareeka chuno? Sorting ko rang codes par koi limit nahi chahiye, to codes 10^9 tak jaayen tab bhi kaam karta hai. Table linear hai par codes itne chhote chahiye ki indices ban sakein. Yahan dono theek hain; reference me hum sorting use karte hain kyunki dry run me uska loop padhna aasaan hai.

**Galat mod 1: "rangon ki ginti minus 1".** Samples phir dekho. `4 7 4 2 4 9` me 4 rang hain aur jawab 3 hai. `3 3 3 3 3` me 1 rang hai aur jawab 0 hai. `10 20 30 40` me 4 rang hain aur jawab 3 hai. Har sample "repaints = rang - 1" par fit hota hai, aur ye samajhdaar bhi lagta hai: "har doosre rang ko 1 repaint chahiye". **Lekin ye galat jawab deta hai!** Ye rang ginta hai, par hum patang rangte hain. Example 2 me 3 rang hain, to ye 2 print karta hai, jabki asli jawab 4 hai: teeno 6 ko apna-apna repaint chahiye. Pattern sirf tab chalta hai jab top wale 1 ke alawa har rang theek ek baar aaye, aur samples sanyog se aise hi hain.

**Galat mod 2: aakhri run bhoolna.** Runs ginne ka ek aam tareeka `c[i]` ko `c[i-1]` se compare karta hai aur alag hone par purana run band karta hai. Tab aakhri run kabhi band nahi hota, kyunki uske baad koi alag value nahi aati. Agar sabse common rang sabse badi value hai, to uska run kho jaata hai. `3 3 3 3 3` par ye version akela run kabhi band nahi karta aur `5 0` print karta hai. Hamara loop run tab band karta hai jab `i` aakhri index ho ya agli value alag ho, to aakhri run usi jagah handle hota hai jahan baaki har run.

**Galat mod 3: har test me poori table saaf karna.** Tareeka 2 me chhota sa badlaav: har test se pehle `memset` se saare 10^6 + 1 cells saaf karo, phir `top` ke liye saare 10^6 rang scan karo. Ye sahi hai. Par `t` 10^4 ho sakta hai, aur har test 10^6 kaam deta hai chahe `n = 10` ho. Kul 10^10 operations. Hamari machine par ye lagbhag 9 seconds chala, 1 ki limit ke against. Fix hai sirf wahi rang saaf aur scan karna jo test use karta hai.

> **Note:** Jab problem me `t` test cases hon, to har test ki keemat us test ke `n` par depend honi chahiye, sabse badi mumkin value par nahi. "Sum of `n` ≤ 10^5" `n` ke baare me waada hai, aur us 10^6 table ke baare me kuch nahi kehta jise tum har baar dobara banate ho.

**C++.** `vector<int>` par `sort(c.begin(), c.end())`, phir run loop. Har count `int` me aata hai. Output 1 `string` me banao aur ek baar print karo. Agar count table use karo, to use `static` ya global banao (4 MB stack par nahi hona chahiye) aur sirf chhuye cells reset karo.

**Java.** Yahan `int[]` par `Arrays.sort` theek hai. Tez reader (`DataInputStream` ya `StreamTokenizer`) aur 1 `StringBuilder` use karo. `HashMap<Integer, Integer>` bhi chalta hai, par wo dheema hai aur har number ko box karta hai; sorted array zyaada simple hai.

**JavaScript.** Bina comparator ke `array.sort()` numbers ko text ki tarah sort karta hai: 10, 9 se pehle aata hai. `Int32Array.prototype.sort` use karo, jo numeric hai, ya `(x, y) => x - y` do. Is problem me text sort bhi barabar values ko saath rakhta, to counts bach jaate, par ye aadat agle problem me nuksaan karegi.

**Python.** `sorted` plus run loop, ya `collections.Counter`. Dono 10^5 numbers ke liye kaafi tez hain.

## Code likho

Type karne se pehle check karo:

- Kya run band hone par `run` 0 par reset hota hai?
- Kya aakhri run band hota hai (`i == n-1` wala check)?
- Kya tie `ways` me 1 jodta hai, aur naya bada count `ways` ko 1 par reset karta hai?
- Kya pehla number `n - top` hai, patang, rang nahi?
- Kya har test ka saara kaam lagbhag O(`n`) ya O(`n log n`) hai, bina poore 10^6 sweep ke?

[[code-tabs]]

Saare 5 versions rang sort karte hain aur runs par ek baar chalte hain. Run aakhri index par ya alag value se pehle band hota hai. Lamba run `top` badalta hai aur `ways` ko 1 par reset karta hai; barabar run `ways` me 1 jodta hai. Har test 1 line par `n - top` aur `ways` print karta hai, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par chalte dekhte hain.

[[visual:runs-dry-run]]

Pehle test me sorted rang `2 4 4 4 7 9` hain. 2 ka run `top = 1` deta hai. Teen 4s ka run `top = 3` aur `ways = 1` deta hai. 7 aur 9 ke runs chhote hain aur kuch nahi badalte. Jawab `6 - 3 = 3` aur 1 hai. Doosre test me length 5 ka 1 run hai: `0 1`. Teesre test me pehla run `top = 1` set karta hai, aur agle 3 runs me se har ek tie karta hai, to `ways` 4 tak badhta hai. Jawab `3 4` hai.

Edge cases haath se:

- `n = 1`: length 1 ka 1 run. Jawab `0 1`.
- Saari patang ek rang ki: `0 1`.
- Saare rang alag: `n - 1` aur `n`.
- Barabar counts wale 2 rang: `n / 2` aur 2.
- Sabse common rang sabse bada code hai: aakhri run jawab tay karta hai.

Phir brute force ke against stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests sirf rang 1 se 4 use karte hain, to ties aur lambe runs aam hain. Hamara solution har seed par brute force se match hua. "Rang minus 1" version hamare 12 chhote random tests me se 10 par fail hua, aur "last run" version 11 par.

**Time complexity:** har test sort ke liye O(`n log n`), kul O(sum of `n` log `n`). Chhuye cells reset karne wali count table har test O(`n`) hai.

**Space complexity:** rangon ke liye O(`n`).

Dilchasp baatein:

- **Order maayne nahi rakhta, to gino.** Jab dikh jaaye ki input shuffle karne se jawab nahi badalta, problem counts ka sawaal ban jaati hai.
- **Lower bound plus construction.** "Har patang jo `X` nahi, badalni padegi" aur "theek unhe badalna kaafi hai" milkar `n - cnt(X)` saabit karte hain.
- **Samples ek pattern chhupa sakte hain.** "Rang minus 1" saare 3 sample tests par fit hota hai aur phir bhi galat hai.
- **Har test ki keemat.** Bahut saare tests ke saath, har test ki fixed 10^6 keemat asli khatra hai, 1 test ka size nahi.

Humne kaise test kiya:

- Brute force ne sirf 4 rangon wale chhote tests check kiye.
- Jin tests me 2 ya zyaada rang top count share karte hain, wo tie rule check karte hain.
- Jin tests me sabse common rang sabse bada code hai, wo khoya hua aakhri run pakadte hain.
- 10 patang wale 10^4 tests poori table saaf karna pakadte hain.
- Jin tests me top rang bahut baar repeat hote hain, wo "rang minus 1" pakadte hain.

Aam galtiyan:

- Patang ki jagah rang ginna.
- Sort ke baad aakhri run kho dena.
- Har test ke liye 10^6 table saaf ya scan karna.
- Tie count ke liye hamesha 1 print karna.
- JavaScript me numbers ko text ki tarah sort karna.

Is chapter ke related problems: `count-to-balance` (ek aur counting problem jahan sirf 2 letters ke counts maayne rakhte hain) aur `single-out-odd-one` (wo 1 alag value dhoondhne ke liye ginti).

Interview follow-ups:

- **Agar patang `i` ko rangne ki keemat `w_i` rupees ho?** Rang `X` rakhne ki keemat un patang ka kul weight hai jo `X` nahi. Wo kul weight minus `X` par pehle se weight hai, to sabse bade kul weight wala rang chuno. Wahi ginti, 1s ki jagah weights ke saath.
- **Agar zyaada se zyaada `k` patang alag rang me bina rangi chhod sakte ho?** Tab keemat `max(0, n - top - k)` hai: lower bound aur construction dono `k` se khisakte hain.
- **Agar patang ek row me khadi hon aur tum sirf lagaataar patang ka ek block rang sako?** Ab order maayne rakhta hai, aur sirf ginti kaafi nahi. Pehla sawaal phir poocho: shuffle karne se jawab badalta hai, to ye ab pure counting problem nahi.
- **Agar rang 10^9 tak jaayen?** Table fit nahi hoti, par sorting tab bhi chalti hai, aur hash map bhi.

**Revision card:** har patang ko rang `X` banane ki keemat `n - cnt(X)` hai (lower bound plus construction). To jawab `n - top` aur `top` count wale rangon ki ginti hai; naya rang kabhi tie nahi karta. Sort karo aur runs gino, aakhri run bhi band karo. Jaal: rang minus 1, khoya aakhri run, har test 10^6 clear.

**Input ko dimaag me shuffle karo: agar jawab nahi hilta, to pehle gino, phir counts se formula saabit karo.**
