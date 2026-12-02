## Samasya

**`n` scores `x[1..n]` diye hain, har ek ko kitni bhi baar 2 se ya 3 se guna kiya ja sakta hai (har guna 1 booster hai). Sabse kam boosters print karo jo saare scores barabar kar dein, ya -1 agar ye kabhi na ho sake.**

```
Input:
4
6 2 9 4

Output:
9
```

Saare 4 scores 36 ban sakte hain: `6 · 2 · 3`, `2 · 2 · 3 · 3`, `9 · 2 · 2` aur `4 · 3 · 3`. Isme 2 + 3 + 2 + 2 = 9 boosters lagte hain, aur koi common score isse sasta nahi.

## Samasya samjho

Statement ek game ki baat karta hai, par andar ye guna ka sawaal hai. Pakka karte hain ki booster kya karta hai aur "same score" ka matlab kya hai.

2x booster score `s` ko `2s` bana deta hai. 3x booster use `3s` bana deta hai. Player kai boosters laga sakta hai, to kuch boosters ke baad score `s · 2^p · 3^q` hai, jahan `p` 2x boosters ki ginti hai aur `q` 3x boosters ki. Kram se fark nahi padta: `s · 2 · 3` aur `s · 3 · 2` dono `6s` hain. **To player ke chunaav bas 2 ginti hain, `p` aur `q`, aur kharcha `p + q` hai.**

Lakshya ek common score `T` hai jahan har player `T` tak pahunch sake. Scores sirf badhte hain, to `T` kam se kam sabse bada score hai, aur har `x[i]` ko `T` ko divide karna chahiye.

Details jo output tay karti hain:

- **Common score diya nahi gaya.** Use hume chunna hai, aur hume wo chunaav chahiye jisme kul sabse kam boosters lagein.
- **Ho sakta hai koi common score ho hi nahi.** Tab hum -1 print karte hain.
- **Common score khud kabhi print nahi hota.** Sirf boosters ki ginti hoti hai. Ye ek ishaara hai: shayad score compute karna hi na pade.
- **1 player, ya barabar scores, ka kharcha 0 hai.**

Hal ka dhaancha, hal jaanne se pehle:

```
read x -> decide if a common score exists -> if not, print -1 -> else count the cheapest boosters
```

### Input ke baare me sawaal

- Kitne players? **1 se 10^5 tak.**
- Score kitna bada? **1 se 10^9 tak.** Score kabhi 0 nahi, to hum kabhi 0 se divide nahi karte, aur "jab tak even hai 2 se bhaag do" wala loop hamesha rukta hai.
- Ek score me kitne 2 ho sakte hain? **Zyada se zyada 29**, kyunki 2^30 10^9 se zyada hai. Kitne 3? **Zyada se zyada 18**, kyunki 3^19 10^9 se zyada hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **Har player ko zyada se zyada lagbhag 29 + 18 = 47 boosters chahiye**, to total zyada se zyada lagbhag 4.7 · 10^6 hai. Ye `int` me aata hai, par hum phir bhi 64-bit total rakhte hain, kyunki isme kuch kharcha nahi.
- Common score kitna bada ho sakta hai? **Bahut bada.** `536870912 = 2^29` aur `387420489 = 3^18` ke liye sabse sasta common score `2^29 · 3^18` hai, lagbhag 2 · 10^17. Ye 32 bits me nahi aata. Hum pakka karenge ki iski kabhi zaroorat na pade.

> **Note:** Jab statement kehta hai "kadmon ki ginti print karo" aur "result print karo" nahi, to poochho ki kya result khud bahut bada ho sakta hai. Aksar socha hua hal result banaaye bina kadam ginta hai, aur result hi wo jagah hai jahan overflow chhupa hota hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Statement kisi tool ka naam nahi leta. Clues: **"2 se ya 3 se guna karo" aur "aakhir me same number"**. Fixed chhote numbers se guna sirf kuch prime factors badalta hai. Ye S4 ke number theory basics chapter ki taraf ishaara hai: numbers ko unke prime factors se likho, aur dekho kya same rehta hai.

Chalo pehle examples nikaalte hain.

**Example 1:** `6 2 9 4` → 9.

**Kyun ye example?** Sabse sasta common score, 36, har score se bada hai, aur ye sabse bada score 9 nahi hai. Har player ko dono tarah ke boosters ya 1 tarah ke kai boosters chahiye. Ye "sab sabse bade score tak badho" wala idea khatam kar deta hai.

**Example 2:** `5 10 15` → 4.

**Kyun ye example?** Scores ek factor 5 share karte hain jo koi booster na bana sakta hai na hata sakta hai. Common score 30 hai, phir se 2 ki sabse badi power (10 me) aur 3 ki sabse badi power (15 me) se bana.

**Example 3:** `4 6 7` → -1.

**Kyun ye example?** 7 me ek factor hai jo koi booster 4 ya 6 ke liye nahi bana sakta. Ye "namumkin" wala case hai, aur jo hal sirf boosters ginta hai wo yahan ek number print karta hai.

Chalo Example 1 par index 0 se shuru karke har score ko primes ke guna ki tarah likhte hain:

- `6 = 2 · 3`
- `2 = 2`
- `9 = 3 · 3`
- `4 = 2 · 2`

Booster aise guna me sirf ek 2 ya ek 3 jodta hai. To boosters ke baad player ka score uska purana guna hai, extra 2s aur extra 3s ke saath. Saare 4 barabar hon, iske liye aakhri gunon me 2s ki ginti same, 3s ki ginti same, aur baaki sab bhi same hona chahiye.

"Baaki sab" kya hai? Ye wo hai jo har 2 aur har 3 hataane ke baad bachta hai. Ise **core** kehte hain. 6, 2, 9 aur 4 ke cores saare 1 hain. 5, 10 aur 15 ke cores saare 5 hain. 4, 6 aur 7 ke cores 1, 1 aur 7 hain.

Observations:

- **Booster core kabhi nahi badalta.** 2 ya 3 se guna sirf 2s aur 3s ki ginti badalta hai.
- **To agar 2 players ke cores alag hain, wo kabhi nahi mil sakte.** Jaise hi 1 core pehle se alag ho, jawab -1 hai.
- **Agar saare cores barabar hain, to har score ko `core · 2^a · 3^b` likho.** `a` twos wala player twos ki koi bhi ginti `≥ a` tak pahunch sakta hai, aur threes ke liye bhi wahi.
- **Common score me kam se kam sabse bada `a` aur kam se kam sabse bada `b` hona chahiye.** Inhe `A` aur `B` kaho. Sabse sasta chunaav theek `core · 2^A · 3^B` hai: koi bhi extra 2 ya 3 har player se extra boosters lega.
- **Tab player `i` ko `(A - a[i]) + (B - b[i])` boosters chahiye.**

Chalo Example 1 check karte hain. Jode `(a, b)` hain `(1, 1)`, `(1, 0)`, `(0, 2)` aur `(2, 0)`. To `A = 2` aur `B = 2`. Kharche hain `(2 - 1) + (2 - 1) = 2`, `(2 - 1) + (2 - 0) = 3`, `(2 - 0) + (2 - 2) = 2` aur `(2 - 2) + (2 - 0) = 2`. Total 9, aur common score `1 · 2^2 · 3^2 = 36` hai. Match karta hai.

### Brute force

Core idea ke bina bhi hum khoj sakte hain. Har common score aisa score hona chahiye jahan player 1 pahunch sake, to uska roop `x[1] · 2^p · 3^q` hai. Har aise candidate ke liye har player check karo: kya `x[i]` use divide karta hai, aur kya quotient sirf 2s aur 3s se bana hai? Agar haan, to un 2s aur 3s ki ginti us player ka kharcha hai.

```
best = none
for p = 0 to 40:
    for q = 0 to 40:
        target = x[1] * 2^p * 3^q
        total = 0
        for each score v:
            if target % v != 0: this target fails
            q2 = target / v; count and remove its 2s and 3s
            if what is left is not 1: this target fails
            total = total + count
        if the target did not fail: best = min(best, total)
print best, or -1 if no target worked
```

Ye sahi hai kyunki asli jawab ka common score candidates me hai (`p ≤ 29` aur `q ≤ 18` ke saath), aur har candidate theek se check hota hai. Par ye dheema aur bhadda hai: 41 · 41 = 1681 candidates, har ek saare `n` players ke saath check, to lagbhag `1681 · 10^5`, kareeb 1.7 · 10^8 divisions aur andar ke loops, aur targets lagbhag 10^9 · 2^40 · 3^40 tak ke numbers hain, jinhe big integers chahiye. C++ ya Java me wo turant overflow hote hain. Ye chhote tests ke liye hamara `brute.py` hai, jahan Python ke big integers ise safe rakhte hain.

### Optimal

Core idea khoj ko 1 pass me badal deta hai.

Har score ko jab tak even hai 2 se bhaag do, `a` ginte hue. Phir jab tak 3 se divide hota hai 3 se bhaag do, `b` ginte hue. Jo bacha wo core hai. Har core ko pehle wale se compare karo. Agar koi alag hai, to -1 print karo. Warna sabse bada `a` aur sabse bada `b` track karo, aur `(A - a[i]) + (B - b[i])` jodo.

Chalo Example 2, `5 10 15`, chalaate hain:

- 5: odd, 3 se divide nahi. `a = 0`, `b = 0`, core 5.
- 10: `10 / 2 = 5`, to `a = 1`; 5 3 se divide nahi, `b = 0`. Core 5, same.
- 15: odd, `a = 0`; `15 / 3 = 5`, `b = 1`. Core 5, same.

`A = 1`, `B = 1`. Kharche: 5 ko `1 + 1 = 2`, 10 ko `0 + 1 = 1`, 15 ko `1 + 0 = 1`. Total 4. Common score `5 · 2 · 3 = 30` hota, aur humne use kabhi compute nahi kiya.

Aur Example 3, `4 6 7`: 4 core 1 deta hai, 6 core 1, 7 core 7. Alag, to hum -1 print karte hain.

**Ye sahi kyun hai?** Booster 2 ya 3 se guna karta hai, to core rakhta hai, number ka wo hissa jisme 2 ya 3 ka factor nahi. To barabar aakhri scores ke liye barabar cores chahiye: agar 2 cores alag hain, -1 sahi hai. Agar saare cores barabar hain, to pahunchne layak common score `core · 2^P · 3^Q` hai jahan har `i` ke liye `P ≥ a[i]` aur `Q ≥ b[i]`, to `P ≥ A` aur `Q ≥ B`. Uska kul kharcha `(P - a[i]) + (Q - b[i])` ka jod hai, jo `P` aur `Q` ke saath badhta hai, to sabse chhota chunaav `P = A`, `Q = B` sabse sasta hai. Hamara jod theek wahi kharcha hai.

Ab lubhaane wale galat mod.

Pehla hai "common score sabse bada score hai". Ye natural andaaza hai: scores sirf badhte hain, to sabko leader tak badhne do. Example 2 par ye kareeb bhi lagta hai: sabse bada 15 hai. Par 10 15 nahi ban sakta, kyunki `15 / 10` poora number nahi. **Par ye galat jawab deta hai!** Andaaza `5 10 15` aur `6 2 9 4` ke liye -1 print karta hai, jabki dono ke jawab hain. `2 3` bhi ise tod deta hai: koi doosra nahi ban sakta, phir bhi dono 6 ban jaate hain. Seekh: target wo sabse chhota number hai jise **har** score divide kare aur sirf 2s aur 3s se pahunche, aur wo sabse bada ho sakta hai.

Doosra galat mod target banana hai. Core, `A` aur `B` milne ke baad learner `target = core · 2^A · 3^B` ek `int` me compute karta hai, phir har score ke liye `target / x[i]` me 2s aur 3s ginta hai. Idea sahi hai. Par input me `2^29` aur `3^18` ke saath target lagbhag 2 · 10^17 hai, aur 32-bit `int` usse bahut pehle ghoom jaata hai. Phir ginti galat number se aati hai. Yahan `long long` bhi bas kaafi hai (target lagbhag 10^18 ke neeche rehta hai, kyunki `core · 2^A ≤ 10^9` aur `core · 3^B ≤ 10^9`), aur problem me ek chhota badlaav, jaise 5x booster, ise tod dega. `A - a[i]` ginna kabhi guna karta hi nahi.

> **Note:** Jis value se sirf compare ya ginti karni hai, agar wo bahut badi ho sakti hai to use mat banao. `A - a[i]` seedha extra 2s ki ginti deta hai. Pehle `2^A` banana aur baad me bhaag dena wahi jaankari hai, upar se overflow ka khatra.

Teesra galat mod -1 case bhoolna hai. Ginti wala hissa chalta hai, to sab-haan wale tests par program pass hota hai, aur `4 6 7` ke liye 5 print karta hai. Jis problem me -1 allowed hai use hamesha ek aisa test chahiye jahan -1 jawab ho; submit se pehle apne code par check karo.

**C++: 2s aur 3s chheelo, cores compare karo, gaps jodo.**

```cpp
vector<int> two(n), three(n);
long long core = 0;
for (int i = 0; i < n; i++) {
    long long v = x[i];
    int a = 0, b = 0;
    while (v % 2 == 0) { v /= 2; a++; }
    while (v % 3 == 0) { v /= 3; b++; }
    two[i] = a;
    three[i] = b;
    if (i == 0) {
        core = v;
    } else if (v != core) {
        cout << -1 << "\n";
        return 0;
    }
}
int big2 = *max_element(two.begin(), two.end());
int big3 = *max_element(three.begin(), three.end());
long long runs = 0;
for (int i = 0; i < n; i++) runs += (big2 - two[i]) + (big3 - three[i]);
cout << runs << "\n";
```

**Java: wahi.**

```java
int[] two = new int[n], three = new int[n];
long core = 0;
for (int i = 0; i < n; i++) {
    long v = x[i];
    int a = 0, b = 0;
    while (v % 2 == 0) { v /= 2; a++; }
    while (v % 3 == 0) { v /= 3; b++; }
    two[i] = a;
    three[i] = b;
    if (i == 0) {
        core = v;
    } else if (v != core) {
        System.out.println(-1);
        return;
    }
}
```

Java program ka baaki hissa `Math.max` se `big2` aur `big3` nikaalta hai aur gaps ko ek `long` me jodta hai. Cores primitive `long` values ki tarah `!=` se compare hote hain. Agar tum unhe `List<Long>` me rakhte, to `!=` object references compare karta, aur 127 se upar ke 2 barabar cores alag dikh sakte the: is stage ka `Integer ==` jaal.

## Code likho

Pehle sanity checks:

- Kya loops pehle har 2 aur phir har 3 bhaag karte hain, aur rukte hain kyunki score kabhi 0 nahi?
- Kya har core pehle core se compare hota hai, aur kya fark par turant -1 print hota hai?
- Kya `A` aur `B` sabse badi ginti hain, sabse bade score ki ginti nahi?
- Kya jawab gaps ka jod hai, kahin bhi `2^A` ya `3^B` banaaye bina?
- Kya `n = 1` 0 print karta hai?

[[code-tabs]]

Saare 5 programs har score chheelte hain, cores check karte hain, aur `(A - a) + (B - b)` jodte hain. Python aur C++ alag core par jaldi return karte hain. C aur JavaScript pehle padhna khatam karte hain aur phir tay karte hain. Totals har language ke number type me aaraam se aate hain. Java `In` reader se padhta hai, jo 10^5 numbers tez rakhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har score kaise apne core tak sikudta hai aur phir apne gaps chukaata hai.

[[visual:booster-dry-run]]

`6 2 9 4` ka har score core 1 tak chheela jaata hai. 2s ki sabse badi ginti 2 hai (4 me) aur 3s ki sabse badi ginti 2 hai (9 me). Phir gaps jud kar 9 bante hain.

**Time complexity:** O(n · log x). Har score zyada se zyada 29 baar 2 se aur 18 baar 3 se bhaag hota hai, to har score par lagbhag 47 kadam, kul zyada se zyada lagbhag 4.7 · 10^6 kadam.

**Space complexity:** 2 count arrays ke liye O(n). Inhe hataaya ja sakta hai agar sirf `a` aur `b` ke running maxima aur jod rakho: jawab `n · A - sum(a) + n · B - sum(b)` hai.

Dilchasp observations:

- **Jo operation fixed primes se guna karta hai wo baaki sab rakhta hai.** Core invariant hai, aur invariants compare karna "mumkin ya nahi" tay karta hai.
- **Sabse sasta target har prime ka sabse bada exponent use karta hai.** Ye lcm wala hi idea hai: har prime ke liye sabse oonchi power lo.
- **Sabse bada score aksar target nahi hota.** `2 3` sabse chhota saboot hai.
- **Kadam gino, bada result kabhi mat banao.**

Humne kaise test kiya:

- Brute force ne, har target `x[1] · 2^p · 3^q` aazma kar, har chhota test check kiya.
- `2 3` aur `12 18 8` jaise tests "target sabse bada score hai" pakadte hain.
- `2^29` aur `3^18` wale tests common score ko lagbhag 2 · 10^17 banate hain, jo 32-bit target pakadta hai.
- Jin tests me 1 alag core pehli jagah, aakhri jagah ya random jagah par hai, wo chhoota hua -1 check pakadte hain, ya aisa check jo sirf padosiyon ko galat compare karta hai.
- Saare barabar scores wale tests, aur `n = 1`, jawab 0 check karte hain.
- Bade random scores ke cores lagbhag hamesha alag hote hain, to wahan -1 aam hai.

Aam galtiyan:

- **Maan lena ki target sabse bada score hai.** Use sabse bade exponents se banana chahiye.
- **Target banana.** Ye `int` ko turant overflow karta hai aur problem ke chhote badlaav par `long long` ko bhi: is stage ki 10 galtiyon ki list wali overflow galti.
- **-1 bhoolna.** Alag cores jawab ko namumkin banate hain.
- **Java me boxed `Integer` ya `Long` cores ko `==` se compare karna,** is stage ki list ki `Integer ==` galti. Primitive types use karo, ya `.equals`.
- **Pehle 3 se aur baad me 2 se bhaag dena** theek hai, par inme se ek bhoolna nahi: jis core me abhi bhi 2 ya 3 bacha hai wo comparison tod deta hai.

Ye problem S4 ke number theory basics chapter ka factor chheelne wala loop use karti hai, wahi loop jo smallest prime factor dhoondhta hai, bas primes 2 aur 3 ke baad ruka hua.

Is ladder ki related problems: `and-beats-xor-pairs` (jahan sabse oonchi bit wo invariant hai jo pair tay karta hai) aur `same-parity-coach-split` (jahan akeli parity tay karti hai ki jawab hai ya nahi).

Interview follow-ups:

- **Agar 5x booster bhi hota?** 2s, 3s aur 5s chheelo; core aur gaps ka jod 3 exponents ke saath waise hi chalta hai.
- **Agar boosters ke daam alag hote?** Sabse sasta target phir bhi `core · 2^A · 3^B` hai, kyunki koi bhi extra 2 ya 3 har player ko mehenga padta hai. Har gap ko uske daam se guna karo.
- **Agar score ko aadha bhi kar sakte (jab wo even ho)?** Tab player apni 2s ki ginti upar ya neeche le ja sakta hai, aur 2s ki sabse acchi common ginti `a[i]` ka **median** hai, maximum nahi.
- **Agar common score modulo 10^9 + 7 print karna hota?** Modulus ke andar fast power se `core · 2^A · 3^B` compute karo. Asli value kabhi nahi chahiye.
- **Agar scores ek stream me aate?** Pehla core, running maxima aur `a` aur `b` ke running jod rakho. Jawab `n · A - sum(a) + n · B - sum(b)` hai.

**Revision card:** har score ko `core · 2^a · 3^b` tak chheelo; saare cores barabar, warna -1; jawab = `(A - a) + (B - b)` ka jod, jahan `A`, `B` sabse badi ginti; target kabhi mat banao.

**Jab operation sirf kuch fixed primes se guna kar sakta hai, number me baaki sab jam jaata hai: jame hue hisse compare karo, phir gayab primes gino.**
