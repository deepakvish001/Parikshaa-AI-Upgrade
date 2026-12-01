## Samasya

**`t` test cases hain. Har ek me `n` numbers milte hain. Agar wo 1, 2, ..., `n` ka permutation hain (1 se `n` tak har number theek ek baar), to `YES` print karo, warna `NO`. Saare test cases ka `n` milakar zyaada se zyaada 2·10^5 hai.**

```
Input:
4
3
2 3 1
4
1 2 2 4
3
2 2 2
1
1

Output:
YES
NO
NO
YES
```

Pehli list me 1, 2 aur 3 ek-ek baar hain. Doosri me 2 do baar hai aur 3 nahi hai. Teesri ka sum sahi hai, 6, par wo permutation nahi hai. Chauthi, akela 1, sabse chhota permutation hai.

## Samasya samjho

**Statement padhna.** Ye problem hal karne me aasaan hai aur galat karne me bhi aasaan. Idea 1 line ka hai. Saare jaal shabdon aur limits me hain, isliye ye chapter unhe dheere padhta hai, waise hi jaise tumhe har contest statement padhna chahiye.

Ek aam contest statement ke 5 hisse hote hain: ek kahaani, input format, output format, limits, aur examples. Kahaani task ko asli jaisa banane ke liye hai: Indore ka eye camp, ek volunteer, token slips. Use ek baar padho, phir kahaani chhod do aur sirf task rakho. Yahan task 1 sentence hai: kya ye list 1 se `n` ka permutation hai?

Ab wo shabd jo hal tay karte hain:

- **"Permutation of 1, 2, ..., `n`".** Statement iski definition deta hai: 1 se `n` tak har integer **theek ek baar** aata hai. Ye ek saath 2 shartein hain. Koi value gayab nahi, aur koi value repeat nahi. 1..`n` ke bahar ki value bhi ise tod deti hai.
- **"`t` test cases".** Input 1 list nahi hai. Ye `t` lists hain, 1 ke baad ek, aur har 1 ka jawab apni alag line par dena hai.
- **"The sum of `n` over all test cases does not exceed 2·10^5".** Ye line statement ki sabse zaroori line hai. Ye kehti hai ki 1 test bada ho sakta hai, ya kai test chhote ho sakte hain, par tum kul milakar zyaada se zyaada 2·10^5 values padhoge.
- **"In any case".** `yes`, `Yes` aur `YES` sab maane jaate hain. Capital letters ki chinta nahi, par har test ke liye theek 1 word print karna hai.

Phir limits, 1-1 karke:

- `t` 10^4 tak hai. To jo kaam tum har test me ek baar karte ho, test kitna bhi chhota ho, wo 10^4 baar tak hota hai.
- `n` 2·10^5 tak hai, aur `n` ka sum bhi. Program kul milakar zyaada se zyaada 2·10^5 values padhta hai.
- `a_i` 10^7 tak hai. Ye `n` se bahut bada hai. Ek value 1..`n` se bahut bahar ho sakti hai.

Har galat solution ke peeche ki galat padhaai ye hai:

- "Permutation" ko "numbers milkar 1 + 2 + ... + `n` banate hain" padhna. Sum permutation ki ek property hai, par doosri lists ka bhi wahi sum hota hai.
- "`t` test cases" ko "1-test wala program `t` baar chalao, wahi memory ke saath, aur ummeed karo" padhna. Pichhle test ke marks array me reh jaate hain.
- "`a_i ≤ 10^7`" ko "mujhe 10^7 size ka array chahiye" padhna, aur phir har test me poora array saaf karna.

> **Note:** Constraints line by line padho, aur har ek par poochho: "ye number kya allow karta hai, aur kya mana karta hai?" "Sum of `n` ≤ 2·10^5" 10^4 tests allow karta hai. "`t ≤ 10^4`" har test me bada kaam mana karta hai.

Hal pata nahi, par dhaancha pata hai:

```
read t -> for each test: read n and the list -> decide YES or NO -> print 1 line
```

## Hal tak pahuncho

Pehle chhote examples haath se karte hain, edge cases list karte hain, brute force likhte hain, aur phir use tez aur safe banate hain.

**Example 1:** `2 3 1` → `YES`.

**Kyun ye example?** Ye seedha case hai. Values 1, 2 aur 3 hain, ek-ek baar, mile-jule order me. Permutation ke liye order maayne nahi rakhta. Sirf ye ki kaunsi values aati hain, aur kitni baar.

**Example 2:** `2 2 2`, `n = 3` ke saath → `NO`.

**Kyun ye example?** Iska sum 6 hai, 1 + 2 + 3 jitna hi. Agar tum sirf sum check karo, to `YES` print hoga. Par value 2 poore 3 baar aati hai, aur 1 aur 3 gayab hain. Ye 1 example "sum" waale idea ko khatam kar deta hai.

**Example 3:** `5 1 10000000 2 3`, `n = 5` ke saath → `NO`.

**Kyun ye example?** Isme 10^7 ki value hai, `n` se bahut badi. `n` se badi value 1..`n` ke permutation me kabhi nahi ho sakti, isliye use dekhte hi jawab `NO` hai. Ye hume chetaavni bhi deta hai: agar hamara code value ko array index ki tarah use karta hai, to 10^7 se crash nahi hona chahiye.

**Example 4:** 2 tests `3 1 2` aur phir `1 3 3`.

**Kyun ye example?** Pehla test permutation hai, doosra nahi: 3 repeat hai aur 2 gayab hai. Akele me har test aasaan hai. Saath me, ye us program ko pakadte hain jo pehle test ke marks rakh leta hai. Doosra test ek 2 "dhoondh" leta hai jo asal me pehle test me tha.

Edge cases, kisi bhi code se pehle likhe hue:

- `n = 1`: ek hi permutation hai, `1`. Akela `2` `NO` hai.
- `n + 1` ke barabar value: range ke theek bahar.
- 10^7 ki value: bahut bahar, aur chhote array ke liye bahut badi.
- Repeat ho aur kuch gayab na ho, ye namumkin hai: `n` values, 1 repeat, to 1..`n` me se koi value zaroor gayab hogi. (Ye hum use karenge.)
- 10^4 tiny tests: wo case jo har test ke kaam ki saza deta hai.

### Brute force

Bilkul wahi karo jo definition kehti hai. List ko sort karo aur `1, 2, ..., n` se compare karo. Sorted permutation theek yahi list hai, aur jo list permutation nahi hai wo kahin na kahin isse alag hogi.

```
for each test:
    sort a
    if a == [1, 2, ..., n]: print YES
    else: print NO
```

Ye saaf taur par sahi hai. Yahan ye kaafi tez bhi chalta hai: sorting har test me lagbhag `n log n` leti hai, aur `n` ka sum sirf 2·10^5 hai. To is problem me brute force ek theek jawab hai. Phir bhi hum linear tareeka dhoondhte hain, kyunki wo 2 aadatein sikhata hai jinke baare me ye chapter hai: shart ko prove karna, aur tests ke beech memory ko sahi reset karna.

### Optimal

Chalo bina sorting ke ek check dhoondhte hain. Definition phir dekho: 1 se `n` tak har value, theek ek baar.

**Claim.** `n` numbers 1..`n` ka permutation tabhi aur sirf tabhi hain jab (a) har number 1 aur `n` ke beech ho, aur (b) koi number do baar na aaye.

**Kyun.** Agar permutation hai, to (a) aur (b) saaf taur par sach hain. Ab ulta. Maan lo (a) aur (b) sach hain. To hamare paas `n` alag numbers hain, sab set {1, ..., `n`} ke andar, jisme theek `n` elements hain. `n` elements ke set me `n` alag numbers poora set bhar dete hain. To 1 se `n` tak har value aati hai, aur (b) se theek ek baar. Ye pigeonhole idea hai: `n` kabootar `n` ghonslon me, kisi ghonsle me 2 kabootar nahi, to koi ghonsla khaali nahi.

To hume gayab value kabhi dhoondhni nahi padti. Bas `n` se badi value aur repeat pakadna hai. **Seen-array** yahi karta hai: `seen[v]` true hai jab `v` is test me pehle aa chuka ho.

```
for each value v of the test:
    if v > n or seen[v]: answer NO, stop
    seen[v] = true
answer YES
```

`if` ke andar ka order dekho. Hum pehle `v > n` test karte hain. Agar `v` 10^7 hai, to hum `seen[v]` dekhne se pehle hi ruk jaate hain. Isliye array ko sirf `n + 1` cells chahiye, 10^7 + 1 nahi.

**Galat mod 1: sum check karo.** 1..`n` ka permutation milkar `n(n + 1)/2` banata hai. To list jod kar compare karna lalach bhara lagta hai. **Lekin ye galat jawab deta hai!** `2 2 2` milkar 6 hai, 1 + 2 + 3 jitna, aur program `YES` print karta hai. Sum ek **zaroori** shart hai: har permutation me hoti hai. Ye **kaafi** shart nahi hai: doosri lists me bhi hoti hai. Tum jitni chaaho bana sakte ho. Kisi bhi permutation se shuru karo, 1 value ko 1 se badhao aur doosri ko 1 se ghatao. Sum wahi rehta hai, aur aksar ab koi value repeat hoti hai. Hamare tests me aisi hazaaron lists hain.

> **Note:** Jab statement "permutation", "distinct" ya "exactly once" kahe, to kisi jaldi wale formula se savdhaan raho. Poochho: kya mera check definition se nikalta hai, ya definition sirf mere check se nikalti hai? Sirf pehla safe hai.

**Ab multi-test wala hissa.** Upar ka program 1 test sambhaalta hai. `t` tests ke saath, seen-array har test ke liye saaf shuru hona chahiye. Iske 3 tareeke hain, aur unme se sirf 1 bura hai.

**Galat mod 2: kabhi saaf mat karo.** Pichhle test ke marks reh jaate hain. 2 tests `3 1 2` aur `1 3 3` lo. Maan lo program test ki values mark karta hai aur phir check karta hai ki 1..`n` sab marked hain (likhne ka ek aam tareeka). Pehla test 1, 2 aur 3 mark karta hai: `YES`. Doosra test 1 aur 3 mark karta hai. Phir 1, 2, 3 check karta hai: sab marked, kyunki 2 abhi bhi pehle test se marked hai. Ye `YES` print karta hai, aur sahi jawab `NO` hai. Ye bug chupchaap rehta hai. Jo bhi test tum akele chalao, pass hota hai. Ye tabhi dikhta hai jab 2 tests sahi order me ek doosre ke paas hon, aur judge ke tests aise jodon se bhare hote hain.

**Galat mod 3: har test me poora array saaf karo.** Log sabse pehle yahi fix karte hain. Kyunki `a_i ≤ 10^7`, wo `int seen[10000001]` declare karte hain aur har test ki shuruaat me `memset(seen, 0, sizeof seen)` bulaate hain. Ab jawab sahi hain. Par kaam gino. Har `memset` 4·10^7 bytes likhta hai. 10^4 tests ke saath ye 4·10^11 bytes hai. Hamare tests me 20 values ke 10^4 tests hain, aur hamari machine par ye program 15 seconds se zyaada chala. Time limit 1 second hai.

Yahan 2 limits ek doosre ke khilaaf kaam karti hain. `n` ka sum chhota hai, par tests ki ginti badi hai. Har test me "poore array" jitna koi bhi kaam 10^4 se guna ho jaata hai. 2·10^5 cells ka array bhi, 10^4 baar saaf kiya jaaye, to 2·10^9 writes hain. `memset` itna tez hai ki ye hamare yahan lagbhag 0.2 seconds me chal gaya, par ye bekaar kaam hai, aur 10^7 wale array se sirf 1 kadam door hai jo pass nahi hota.

**Sahi tareeka: sirf wahi saaf karo jo test ne chhua.** `n` size ka test sirf cells 1..`n` mark karta hai (`n` se badi values kabhi store nahi hoti). To test ke baad hum cells 1..`n` saaf karte hain aur kuch nahi. Iska kharcha har test me `n` hai. Saare tests par ye `n` ka sum hai, zyaada se zyaada 2·10^5. Array khud ek baar banta hai, sabse bade `n` ki jagah ke saath.

```
seen = array of 200001 false values      // once, for all tests
for each test:
    read n and the list
    ok = true
    for each v: if v > n or seen[v]: ok = false, stop; else seen[v] = true
    for v = 1 .. n: seen[v] = false        // reset only n cells
    print YES if ok else NO
```

Dhyaan do ki hum cells 1..`n` tab bhi saaf karte hain jab hum jaldi ruk gaye. Jo cell kabhi set nahi hua use saaf karna nuksaan nahi karta, aur ye yaad rakhne se aasaan hai ki kaunse cells set kiye.

Aur bhi sahi tareeke hain, aur sabka kharcha same hai:

- Har test ke andar `n + 1` size ka naya array banao: C++ me `vector<bool> seen(n + 1)`, Java me `new boolean[n + 1]`, Python me `[False] * (n + 1)`. Ye har test me `n + 1` kaam hai, to sum theek hai.
- true/false ki jagah ek "version" rakho: test number `tc` ke liye `seen[v] = tc`, aur "is test me dekha" ka matlab `seen[v] == tc`. Phir tum kabhi kuch saaf nahi karte.

> **Note:** Multi-test problems ka niyam: har test me jo kaam karo wo us test ke size par depend kare, kabhi maximum size par nahi. `n` cells reset karo, `MAXN` cells nahi.

**C++.** Global `static bool seen[200001]` theek hai. Values `int` me padho: 10^7 aaraam se aa jaata hai. `v > n` check karne se pehle `seen[v]` index mat karo; `v = 10^7` ke saath wo array se bahut bahar hai, aur program crash ho sakta hai ya chupchaap kachra padh sakta hai. `ios::sync_with_stdio(false)` lagao aur output 1 string me banao.

**Java.** `boolean[] seen = new boolean[200001]` ek baar. Har test me poore array par `Arrays.fill(seen, false)` se bacho: ye wahi `memset` wala jaal hai. `BufferedReader` aur `StringTokenizer` se padho, aur jawab `StringBuilder` me jama karo.

**Python aur JavaScript.** Saare tokens ek saath padho. Python me ek baar bani list `[False] * 200001` jo 1..`n` par saaf ho, kaam karti hai; har test me naya `[False] * (n + 1)` bhi. Har test me 200001 size ki list mat banao: 10^4 tests ke saath ye 2·10^9 cells hain, aur hamare test me sirf unhe banane me lagbhag 1.7 seconds lage. JavaScript me `Uint8Array` ek compact seen-array hai.

## Code likho

Plan pehle se hi code hai. Type karne se pehle kuch checks:

- Kya `v > n` ko `seen[v]` se **pehle** test kiya?
- Kya array ek baar, test loop ke bahar bana?
- Kya har test ke baad sirf cells 1..`n` saaf hue, tab bhi jab test jaldi ruka?
- Kya har jawab jama hokar end me ek baar print hua?

[[code-tabs]]

Saare 5 versions ek hi plan follow karte hain. Har ek `t` padhta hai, phir har test ke liye `n` aur `n` values. Ek loop values mark karta hai aur pehli aisi value par rukta hai jo bahut badi ho ya pehle se marked ho. Doosra loop cells 1..`n` saaf karta hai. Phir word output me jaata hai. C++ code output ko ek `string` me rakhta hai, Java `StringBuilder` me, aur Python aur JavaScript ek list me jo end me join hoti hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain, jisme 4 tests hain.

[[visual:perm-dry-run]]

Test 1 `2 3 1` hai, `n = 3` ke saath. Values 2, 3 aur 1 har ek 3 se chhoti ya barabar aur nayi hain, to sab 3 mark hoti hain. Jawab `YES` hai, aur cells 1 se 3 saaf hote hain. Test 2 `1 2 2 4` hai, `n = 4` ke saath. 1 aur 2 mark hote hain. Agla 2 pehle se marked hai, to `ok` false ho jaata hai aur loop ruk jaata hai. Jawab `NO` hai. Test 3 `2 2 2` hai: pehla 2 mark hota hai, doosra 2 repeat hai, `NO`. Test 4 `1` hai, `n = 1` ke saath: 1 mark hota hai, `YES`. Har test saaf array se shuru hota hai kyunki usse pehle wale test ne apne cells khud saaf kiye.

Ab step 2 ke edge cases, haath se:

- `1`, `n = 1` ke saath: marked, `YES`. `2`, `n = 1` ke saath: 2 1 se bada hai, `NO`.
- `5 1 10000000 2 3`: 5 aur 1 mark hote hain, phir 10^7 5 se bada hai, `NO`. Hum `seen[10000000]` ko kabhi nahi chhoote.
- `3 1 2` phir `1 3 3`: pehla test cells 1 se 3 saaf karta hai. Doosra test 1 aur 3 mark karta hai, phir 3 dobara milta hai: `NO`. Sahi.

Phir stress test: random tiny inputs, brute force ke saamne tez code, pehle fark par ruko.

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Har input me 8 values tak ke 6 tests tak hain, lagbhag aadhe permutations, aur baaki 3 me se 1 tareeke se toote hue: `n` se theek upar ki value, ek repeat, ya ek value range ki kisi doosri value me badli hui. Hamara solution har baar brute force se mila. Jo version apna array kabhi saaf nahi karta, wo seed 5 par fail hua. Sirf-sum wala version saare 300 pass kar gaya, aur yahi use khatarnaak banata hai: wo sirf sahi sum wali khaas lists par fail hota hai, aur random todna lagbhag kabhi 1 bhi nahi banata. Hamare generator ka ek alag mode unhe jaan-boojh kar banata hai.

> **Note:** Multi-test problem ke liye, har input me sirf 1 test wala stress test har reset bug miss karta hai. Hamesha 1 input me kai tests rakho, taaki tests ek doosre ko pareshaan kar sakein.

**Time complexity:** saare tests milakar O(`n` ka sum). Har value ek baar padhi aur ek baar check hoti hai, aur har test sirf apne `n` cells saaf karta hai.

**Space complexity:** seen-array ke liye O(max `n`), 200001 cells, plus current test ki values.

Dilchasp baatein:

- **Ek shart aur uska proof.** "`n` tak aur koi repeat nahi" kaafi hai, pigeonhole ki wajah se. Gayab value kabhi dhoondhni nahi padti.
- **Zaroori, kaafi nahi.** Sum, maximum aur length, ye sab permutation me hote hain. Inme se koi akela ye prove nahi karta ki list permutation hai.
- **2 limits saath me.** "Sum of `n` ≤ 2·10^5" aur "`t ≤ 10^4`" saath me hi samajh aate hain. Har test ka kaam `n` ke hisaab se ho, maximum ke nahi.

Humne kaise test kiya:

- Brute force ne har chhota random input check kiya.
- Sahi sum par repeat wali lists sum check ko pakadti hain.
- Tests ke jode, jahan doosre me wo value gayab hai jo pehle me thi, missing reset pakadte hain.
- 20 values ke 10^4 tests bade array ka poora clear pakadte hain.
- 10^7 tak ki values check karti hain ki badi value kabhi index na bane.

Aam galtiyan:

- Sum check karna, ya sum aur maximum.
- Tests ke beech seen-array saaf na karna.
- Har test me bade array ka poora clear.
- `v ≤ n` check karne se pehle `seen[v]` use karna.

Is chapter ki related problems: `many-tests-light-reset` (wahi reset niyam ek doosre task par) aur `yes-in-any-case` (output words kisi bhi case me).

Interview follow-ups:

- **Agar values 0 se `n - 1` hon?** Shift karo: `0 ≤ v ≤ n - 1` check karo aur `seen[v]` use karo. Kai statements 0 se index karte hain; padho ki tumhara statement kahan se shuru karta hai.
- **Agar extra memory allowed na ho?** Agar list badal sakte ho, to swap karke har value `v` ko position `v - 1` par rakho. Jab value bahut badi ho ya uski jagah pehle se wahi value ho, jawab `NO` hai. Ye O(`n`) time aur O(1) extra space hai.
- **Agar jawab ye bhi bataaye ki kaunsi value gayab hai?** Upar ke claim se, agar repeat hai to koi value gayab hai. Mark karne ke baad, 1..`n` me pehla unmarked cell dhoondho. Scan ka kharcha `n` hai, to ye abhi bhi linear hai, aur ye 1..`n` ka scan hai, poore array ka nahi.

**Revision card:** `n` values 1..`n` ka permutation theek tab hain jab har value `n` tak ho aur koi repeat na ho (pigeonhole). `v` ko index banane se pehle `v > n` check karo. Multi-test problem me saare tests ke liye 1 array rakho aur har test ke baad sirf cells 1..`n` saaf karo, taaki kul kaam `n` ka sum ho.

**`n` ka sum chhota hai, par tests ki ginti nahi: har test ka har kaam `n` ke hisaab se rakho, aur sirf wahi saaf karo jo tumne chhua.**
