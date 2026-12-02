## Samasya

**Har `n` ke liye `n` alag integers print karo, jinme koi 0 na ho, har ek `-10^9` aur `10^9` ke beech ho, aur jinka jod theek 0 ho. Agar aisi koi list nahi ban sakti, to `-1` print karo. `n` ki `t` values hain.**

```
Input:
4
4
1
5
3

Output:
1 -1 2 -2
-1
1 2 -3 4 -4
1 2 -3
```

`n = 4` ke liye list `1 -1 2 -2` me 4 alag entries hain, koi 0 nahi, aur `1 - 1 + 2 - 2 = 0`. `n = 1` ke liye sirf 1 entry hai, wo 0 nahi hai, to jod 0 nahi: jawab `-1` hai. `n = 5` ke liye list `1 2 -3 4 -4` chalti hai, aur `n = 3` ke liye list `1 2 -3`.

Ye ek **construction** problem hai. Kai lists sahi hain. `n = 3` ke liye `5 -2 -3` bilkul accha jawab hai. Checker rules jaanchta hai, hamare exact numbers nahi.

## Samasya samjho

Chalo 3 rules ek baar phir padhte hain aur har ek ko aisi cheez me badalte hain jo program test kar sake.

- **Theek `n` entries.** Na `n - 1`, na `n + 1`.
- **Koi entry 0 nahi.** To har entry ya positive hai (aaya paisa) ya negative (gaya paisa).
- **Koi 2 entries barabar nahi.** `3` aur `3` saath me allowed nahi. `3` aur `-3` theek hain: wo alag numbers hain.
- **Jod theek 0 hai.**
- **Har entry `-10^9` aur `10^9` ke beech hai.** Ye ek maasoom detail lagti hai. Ise yaad rakhna: aage chalkar ye ek natural idea ko maar deti hai.

Solution ka dhaancha, use jaanne se pehle:

```
read n -> is a ledger possible at all? -> no: print -1 -> yes: write n entries that follow the rules
```

> **Note:** "Koi bhi jawab print karo" wale task me sample output **ek** valid jawab dikhata hai, jo problem setter ne chuna. Tumhara program bilkul alag list print karke bhi Accepted le sakta hai. Agar tum sample ke exact numbers dobara banane ki koshish kar rahe ho, ruko aur rules phir se padho.

### Input ke baare me sawaal

- Kitne ledgers? **10^4 tak.**
- `n` kitna bada? **1 se 10^5 tak,** aur saare ledgers ke `n` milakar zyada se zyada 10^5 hain. To hum kul 10^5 tak numbers print kar sakte hain.
- Kya `n` hamesha kam se kam 1 hai? **Haan.** Koi khaali ledger nahi.

### Output ke baare me sawaal

- Kya jawab unique hai? **Nahi,** har `n ≥ 2` ke liye kai hain.
- `-1` kab sahi hai? **Ye humein dhoondhna hai.** Ye theek un `n` ke liye hona chahiye jinki koi list nahi. Jis `n` ki list ban sakti hai uske liye `-1` print karna wrong answer hai.
- Numbers kitne bade ho sakte hain? **Size me zyada se zyada `10^9`.** To aisi construction jo `n` ke saath numbers ko tezi se badhaye, khatarnaak hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Construction problem ke liye sabse accha pehla kadam hai **sabse chhote cases haath se solve karna** aur pattern dekhna.

**Example 1:** `n = 1` → `-1`.

**Kyun ye example?** Ye akela case hai jo fail hota hai. 1 entry ke saath, jod **wahi** entry hai. Balance ke liye use 0 hona chahiye, par 0 mana hai. To koi list nahi banti. `-1` ka poora rule yahi hai.

**Example 2:** `n = 4` → `1 -1 2 -2`.

**Kyun ye example?** Ye sabse natural idea dikhata hai: **pairs jo cancel hote hain.** `k` aur `-k` alag hain (kyunki `k ≠ 0`), aur unka jod 0 hai. Aise 2 pairs saath rakho aur poori list ka jod 0.

**Example 3:** `n = 5` → `1 2 -3 4 -4`.

**Kyun ye example?** Sirf pairs odd sankhya ki jagah nahi bhar sakte. Humein **3** entries ka ek chhota group chahiye jo khud cancel ho, aur phir aise pairs jo un 3 me se koi value repeat na karein.

Index 0 se shuru karke 1 se 6 tak har `n` haath se karte hain:

- `n = 1`: namumkin, jaise upar.
- `n = 2`: `1 -1`. Jod 0. `n = 2` ki har list `a, -a` jaisi dikhti hai.
- `n = 3`: kya pair use kar sakte hain? `1 -1` 2 jagah leta hai, aur teesri entry ko 0 hona padega. Allowed nahi. To humein 3 entries chahiye jo **bina** pair ke cancel hon, jaise `1 + 2 - 3 = 0`. Ye chalta hai: `1 2 -3`.
- `n = 4`: `1 -1 2 -2`.
- `n = 5`: `1 2 -3`, plus 1 pair. Pair `1 -1` 1 ko repeat karega, `2 -2` 2 ko, aur `3 -3` -3 ko. Pehla surakshit pair `4 -4` hai. To `1 2 -3 4 -4`.
- `n = 6`: `1 -1 2 -2 3 -3`.

Observations:

- **Sirf `n = 1` fail hota hai.** Har `n ≥ 2` ke liye humein list mil gayi.
- **Even `n`:** `n / 2` pairs.
- **Odd `n ≥ 3`:** 1 triple jo cancel ho, plus `(n - 3) / 2` pairs.
- **Pairs ko triple ki values se bachna hai.** Triple `1`, `2` aur `-3` use karta hai, to absolute values 1, 2 aur 3 le li gayi hain. Pairs ko 4 se shuru karna hamesha surakshit hai.

### Brute force

Seedha tareeka: list dhoondho. Kyunki hum (haath se chalaakar) jaante hain ki chhote numbers kaafi hain, `-n` se `n` tak ki `n` alag non-zero values ka har set aazmao, aur pehla set jiska jod 0 ho print karo.

```
pool = [-n, ..., -1, 1, ..., n]
for every set S of n values from pool:
    if sum(S) == 0: print S, stop
print -1
```

Ye chhote `n` ke liye sahi hai: agar list maujood hai, to hamari haath se bani list `-n..n` me fit hoti hai, to search koi na koi list dhoondh legi; `n = 1` ke liye pool `{-1, 1}` hai, koi akeli value 0 nahi, aur ye `-1` print karta hai. Yahi hamara `brute.py` hai.

Ye kitna slow hai? Pool me `2n` values hain, aur hum unme se `n` chunte hain: `C(2n, n)` sets. `n = 10` ke liye ye 184756 hai, theek. `n = 20` ke liye lagbhag 1.4 · 10^11. `n = 10^5` ke liye ye lagbhag 60000 digits wala number hai. Search lagbhag 10 tak ke `n` ke liye ek checking tool hai, isse zyada kuch nahi.

Aur har search ki tarah, ye nahi batata ki `n = 1` **kyun** fail hota hai. Humein ek rule aur ek recipe chahiye.

### Optimal

**`-1` ka rule.** `n = 1` ke liye jod akeli entry hai, jo 0 nahi hai. To **`n = 1` ka koi jawab nahi.** Har `n ≥ 2` ke liye hum list denge, to bas yahi ek `-1` hai.

**Construction.**

- **`n` even:** likho `1 -1 2 -2 ... (n/2) -(n/2)`.
- **`n` odd, `n ≥ 3`:** likho `1 2 -3`, phir `4 -4 5 -5 ...` jab tak `n` entries na ho jaayein. Pairs `k, -k` hain `k = 4, 5, ..., 3 + (n - 3) / 2` ke liye.

**Ye valid kyun hai?** Har rule check karte hain.

- **Ginti:** even `n` ko `n / 2` pairs milte hain, yaani `n` entries. Odd `n` ko 3 entries plus `(n - 3) / 2` pairs milte hain, yaani `3 + (n - 3) = n` entries.
- **Koi 0 nahi:** har pair `k ≥ 1` use karta hai, aur triple `1, 2, -3` hai. Koi 0 nahi.
- **Sab alag:** pairs ke andar absolute values `k` sab alag hain, aur `k ≠ -k`. Odd case me triple ki absolute values 1, 2, 3 hain, aur pairs 4 se shuru hote hain, to koi pair triple ki value repeat nahi kar sakta.
- **Jod 0:** har pair ka jod 0 hai, aur `1 + 2 - 3 = 0`.
- **Range:** sabse badi absolute value zyada se zyada `n / 2 + 3` hai, jo zyada se zyada 50003 hai. Ye `10^9` se bahut neeche hai.

To rule poora hai: **`-1` theek tab jab `n = 1`; warna recipe chalti hai.**

Example 3, `n = 5`, chalaate hain. Ye odd hai, to hum `1 2 -3` likhte hain (3 entries, jod 0). 2 aur chahiye. `k = 4` se shuru: `4 -4` likho. Ab 5 entries hain. Check: `1 + 2 - 3 + 4 - 4 = 0`; values 1, 2, -3, 4, -4 sab alag hain; koi 0 nahi. Ho gaya.

Ab lalchaane wale galat mod. Inme se har ek asli program hai jo humne dekha hai.

Pehla galat mod: "pairs cancel hote hain, aur odd `n` ke liye mujhe 1 aur entry chahiye jo kuch na badle, to main 0 jod deta hoon." Jod ab bhi 0 hai. **Par isse galat jawab aata hai!** Rule 1 kehta hai koi entry 0 nahi ho sakti. `n = 5` ke liye ye `1 -1 2 -2 0` print karta hai. Checker har entry padhta hai aur 0 ko reject karta hai. Seekh: jab construction ko ek "kuch mat karo" element chahiye, check karo ki rules use allow karte hain ya nahi. Yahan nahi karte, aur isiliye odd `n` ko triple chahiye.

Doosra galat mod: "cancel karne ka ek hi tareeka pairs hai, to odd `n` namumkin hai." Ye proof jaisa lagta hai, par ye andaaza hai. `1 + 2 - 3 = 0` 3 entries se cancel hota hai, bina kisi pair ke. Is andaaze par bana program `n = 3`, `5`, `7`, ... ke liye `-1` print karta hai aur har ek par fail hota hai. Seekh: namumkin hone ke daave ke liye asli invariant chahiye, jaise `n = 1` ke liye "akeli entry hi jod hai". "Mujhe koi tareeka nahi sujha" invariant nahi hai.

Teesra galat mod ek repetition hai. Odd `n` ke liye `1 2 -3` likho, phir even case ki tarah pairs `k = 1` se shuru karo. `n = 5` ke liye ye `1 2 -3 1 -1` hai: 1 do baar aata hai. `n = 3` ke liye bug chhupa rehta hai (koi pair nahi chahiye), isiliye aisa program `n = 3` wala sample paas kar leta hai aur baad me fail hota hai. Seekh: jab construction ke 2 tukde jodte ho, check karo ki unki values share na hon.

Chautha galat mod sabse dilchasp hai. Ek chatur idea: `1, 2, ..., n - 1` likho, sab alag aur positive, aur phir 1 aakhri entry jo unke jod ka minus ho, `-(1 + 2 + ... + (n - 1)) = -(n - 1) · n / 2`. Jod 0 hai, kuch repeat nahi hota (aakhri entry negative hai, baaki positive), `n ≥ 2` ke liye kuch 0 nahi. Chhote `n` ke liye ye chalta hai! `n = 4` ke liye ye `1 2 3 -6` print karta hai. **Par bade `n` ke liye aakhri entry bahut badi hai.** `n = 10^5` ke liye ye `-4999950000` hai, lagbhag 5 · 10^9, `-10^9..10^9` ke bahar. Seema tab paar hoti hai jab `(n - 1) · n / 2 > 10^9`, jo lagbhag `n = 44722` par hai. C++ ya Java me 32-bit `int` ke saath product `(n - 1) · n` pehle hi overflow hokar kachra print karega. Seekh: **construction ko statement ki har seema maanni chahiye, sirf main property nahi.** Hamare pairs har value ko `n / 2` ke aas-paas rakhte hain.

> **Note:** Kisi bhi construction ke liye, sabse bada number jo wo print karti hai `n` ke formula ke roop me likho, aur use limit se milao. "Values zyada se zyada `10^9`" aksar theek isi liye hota hai ki "sab kuch aakhri element me daal do" wali chaal band ho.

**C++: `n = 1` ke liye `-1`, phir odd `n` ke liye triple, phir pairs.**

```cpp
if (n == 1) { out += "-1\n"; continue; }
vector<int> vals;
int k = 1;
if (n % 2 == 1) {
    vals = {1, 2, -3};
    k = 4;
}
while ((int) vals.size() < n) {
    vals.push_back(k);
    vals.push_back(-k);
    k++;
}
for (int i = 0; i < n; i++) {
    out += to_string(vals[i]);
    out += (i + 1 < n ? ' ' : '\n');
}
```

Loop ek baar me 2 entries jodta hai. Even `n` ke liye ye khaali list se shuru hota hai; odd `n` ke liye 3 entries se. Dono cases me `n - vals.size()` even hai, to loop theek `n` par rukta hai.

**Java: wahi, ArrayList ke saath.**

```java
if (n == 1) { out.append("-1\n"); continue; }
List<Integer> vals = new ArrayList<>();
int k = 1;
if (n % 2 == 1) {
    vals.addAll(Arrays.asList(1, 2, -3));
    k = 4;
}
while (vals.size() < n) {
    vals.add(k);
    vals.add(-k);
    k++;
}
for (int i = 0; i < n; i++) out.append(vals.get(i)).append(i + 1 < n ? ' ' : '\n');
```

Saara output 1 StringBuilder me jaata hai aur aakhir me ek baar print hota hai. 10^5 tak numbers ke saath, unhe ek-ek karke `System.out.println` se print karna yahan bhi paas ho jaayega, par buffer wali aadat banani chahiye.

## Code likho

Pehle sanity checks:

- Kya `n = 1` `-1` print karta hai, aur sirf `n = 1`?
- Odd `n` ke liye, kya triple pehle aata hai aur pairs 4 se shuru hote hain?
- Kya loop dono parities ke liye theek `n` entries par rukta hai?
- Kya har printed value `-10^9` aur `10^9` ke beech hai? (Hamari 50004 se neeche rehti hain.)
- Kya output har ledger ki 1 line hai, single spaces ke saath?

[[code-tabs]]

Saare 5 programs ek hi recipe maante hain. C version numbers store karne ki jagah seedha print karta hai. Python version ek list `vals` banata hai aur use spaces se join karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain, 4 ledgers `4, 1, 5, 3`, aur har list ko badhte dekhte hain.

[[visual:ledger-dry-run]]

`n = 4` 2 pairs leta hai. `n = 1` turant mana ho jaata hai. `n = 5` triple aur pair `4 -4` leta hai. `n = 3` sirf triple hai.

**Time complexity:** har ledger ke liye O(n), kul milakar O(total of `n`), likhne ke liye zyada se zyada 10^5 numbers.

**Space complexity:** list ke liye O(n), ya O(1) agar hum chalte-chalte print karein, jaise C version.

**Checker kaise likhoge?** Ye hai wo plan jo hamara `checker.py` maanta hai, aur har "koi bhi jawab print karo" problem ke liye jaanne laayak hai:

1. Har `n` ke liye khud tay karo ki jawab maujood hai ya nahi: `n ≥ 2`. Contestant ke `-1` par yakeen mat karo.
2. Agar jawab maujood nahi, to agla token `-1` hona chahiye.
3. Warna theek `n` tokens padho. Har ek integer ho, 0 na ho, `-10^9..10^9` ke andar ho.
4. Unhe ek set me daalo: set me `n` elements hone chahiye (sab alag).
5. Jod 0 hona chahiye. Python integers overflow nahi hote; C++ me is jod ke liye `long long` use karo.
6. Aakhri ledger ke baad koi bhi extra token galti hai.

Chhote `n` par brute force se check karna construction ki ek doosri, alag jaanch hai. Brute shayad `-3 1 2` print kare jahan hum `1 2 -3` print karte hain; checker dono accept karta hai.

Dilchasp observations:

- **Akela namumkin case 1 line ki soch se tay hota hai:** 1 entry ke saath, jod wahi entry hai.
- **Pairs even sizes sambhaalte hain, aur 1 odd gadget odd sizes.** Ye "pairs plus 1 fix-up group" pattern construction problems me baar-baar lautta hai.
- **Tukde jodne ke liye disjointness check chahiye.** Triple aur pairs ki values share nahi honi chahiye.
- **Seemaayein problem ka hissa hain.** "Jod ka minus" wali chaal soch me sahi hai aur bade `n` ke liye galat.

Humne kaise test kiya:

- `n = 1` wale ledgers, akele aur 10^4 baar, `-1` ka rule check karte hain.
- 3 se 99999 tak ke odd `n` 0 wali bharti aur "odd namumkin hai" wali soch pakadte hain.
- `n = 5`, 10^4 baar, triple ke baad 1 se dobara shuru hone wale pairs pakadta hai.
- `n = 10^5` aur `n = 99999` "jod ka minus" wali chaal pakadte hain, jiski aakhri entry range se bahar jaati hai.
- Random mixes check karte hain ki har parity ke liye har line sahi hai.

Aam galtiyan:

- Odd ledger ko 0 se bharna.
- Har odd `n` ke liye `-1` print karna.
- Triple ke baad pairs 1 se shuru karna, jisse values repeat hoti hain.
- `n = 1` ke liye `0` print karna.
- `1, 2, ..., n - 1, -(sum)` use karna aur bade `n` par value range se bahar jaana.
- Check karte waqt jod 32-bit `int` me nikaalna.

Is chapter ki related problems: `palindrome-from-letter-counts` (phir se pairs, `-1` ke liye parity invariant ke saath), `array-with-mex-k` (aisi list jo theek 1 number chhod de), aur `coprime-seat-pairs` (numbers ke aise pairs banana ki har pair me ek property ho).

Interview follow-ups:

- **Agar saari entries `-n` aur `n` ke beech honi chahiye?** Hamari construction pehle se fit hai: uski sabse badi value lagbhag `n / 2 + 3` hai, jo `n ≥ 6` ke liye zyada se zyada `n` hai, aur `n = 3, 5` haath se check kar sakte ho.
- **Agar jod 0 ki jagah `s` hona chahiye?** `n - 1` entries ki 0-jod wali list banao aur aakhri entry `s` jodo, agar `s` pehle se use nahi hua aur 0 nahi; warna 1 pair khiskaao.
- **Agar saari entries positive honi chahiye?** Tab jod positive hai aur kabhi 0 nahi ho sakta: hamesha `-1`. Ye signs se aaya invariant hai.
- **Agar absolute values bhi sab alag honi chahiye?** Tab pairs allowed nahi. `1, 2, ..., n - 1` aur unke jod ka minus use karo jab wo range me fit ho, aur jab na ho to koi chatur fix-up dhoondho.
- **Sabse badi absolute value kam se kam kitni ho sakti hai?** Ye mushkil sawaal hai: values ko barabar faila ke dekho, `1..m` aur `-1..-m` ko jitna ho sake balanced rakhte hue.

**Revision card:** `n = 1` → `-1`; even `n` → `1 -1 2 -2 ...`; odd `n` → `1 2 -3` phir `4 -4 5 -5 ...`; ginti, koi 0 nahi, alag, jod 0, range check karo.

**Namumkin case ko asli invariant se saabit karo, baaki ko chhote dobara use hone wale tukdon se dhako, aur tukdon par bharosa karne se pehle check karo ki wo kabhi takraate nahi aur kabhi koi seema nahi todte.**
