## Samasya

**Patang ke rangon ki ek string `s` di hai. Sabse kam patang utaaro taaki rack par bache kisi bhi 2 rangon ki patang ki ginti same na ho. Ek rang apni saari patang kho sakta hai. `t` racks ka jawab do.**

```
Input:
2
aaabbbcc
ppqqrrs

Output:
2
4
```

Rack 1 me `a` ki 3, `b` ki 3 aur `c` ki 2 patang hain. Hum `a` ki 3 rakhte hain, `b` ko 2 tak kaatte hain, aur phir `c` 2 par nahi reh sakta, to wo 1 par utarta hai. Ye 1 + 1 = 2 patang utarna hai, aur dikhti gintiyan 3, 2 aur 1 hain. Rack 2 me `p`, `q`, `r` me se har ek ki 2 aur `s` ki 1 patang hai. Sirf 1 rang 2 dikha sakta hai aur sirf 1 rang 1, to 2 rang poori tarah rack se hat jaate hain: 1 + 2 + 1 = 4 patang.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki niyam ki nazar me rack asal me kaisa dikhta hai.

Niyam sirf **har rang ki kitni patang hain** iski baat karta hai. Patang kahan latki hai, iski baat kabhi nahi karta. To string `aaabbbcc` aur string `abcabcab` is problem ke liye ek hi rack hain: dono ki gintiyan `a = 3`, `b = 3`, `c = 2` hain. Input ke saath pehla kaam hai **string ko 26 gintiyon me badalna**, har letter ki ek. Uske baad string khud bilkul maayne nahi rakhti.

Doosri cheez dhyaan se padhni hai 0 wala vaakya. "0 patang wala rang rack par hai hi nahi." To 0 khaas hai: ye akeli ginti hai jo **kai rang share kar sakte hain**. 1 se upar ki har ginti zyada se zyada 1 rang use kar sakta hai.

Teesri cheez hai chaal. Hum sirf **patang utaar sakte hain**. 5 patang wala rang 5, 4, 3, 2, 1 ya 0 par khatam ho sakta hai, 6 par kabhi nahi. To har rang ki final ginti uski shuruaati ginti se zyada nahi hoti.

Sab milaakar task ye hai:

```
counts c[1..m] (m <= 26 colours that appear)
choose final f[i] with 0 <= f[i] <= c[i]
all f[i] > 0 must be different
minimise sum of (c[i] - f[i])
```

Jo utaarte hain use kam karna wahi hai jo **bachta hai use zyada karna**. Ye kehne ka tareeka aage kaam aata hai.

### Input ke baare me sawaal

- Kitne racks? **10^4 tak,** aur kul length zyada se zyada 2 · 10^5. To zyaadatar racks chhote hain, aur kuch lambe ho sakte hain.
- Kitne rang? **Zyada se zyada 26,** kyunki rang chhote letters hain. Yahi chhota number hai jo dikh jaane ke baad problem ko aasaan banata hai.
- Ek ginti kitni badi ho sakti hai? **2 · 10^5 tak,** jab poora rack 1 rang ka ho.

### Output ke baare me sawaal

- Kya jawab hamesha tay hai? **Haan.** 1 rang ki patang ke alawa sab utaar dena hamesha kaam karta hai, to minimum maujood hai.
- Kya ye 0 ho sakta hai? **Haan,** jab gintiyan pehle se alag hon, jaise `sssssmmm` (5 aur 3).
- Ye kitna bada ho sakta hai? **Zyada se zyada 0 + 1 + 2 + ... + 25 = 325** jab patang bahut hon, kyunki pehle ke baad har rang zyada se zyada kram me apni jagah jitna khota hai. Chhoti strings par ye kam hai.

> **Note:** Jab problem kahe "inme se koi 2 barabar nahi ho sakte, par 0 kai baar allowed hai", to 0 ko "chale jaana" padho. Bahut se galat jawab 0 ko ek aur unique ginti maanne se, ya 0 ko bilkul allow na karne se aate hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `aaabbbcc` → gintiyan 3, 3, 2 → jawab 2.

**Kyun ye example?** Ye ek chain dikhata hai. Pehla takraav (3 aur 3) theek karne se naya takraav (2 aur 2) banta hai. Jo hal sirf shuru me dikhe takraav theek karta hai wo doosra chhod deta hai.

**Example 2:** `kite` → gintiyan 1, 1, 1, 1 → jawab 3.

**Kyun ye example?** Har rang ki 1 patang hai, aur ginti 1 sirf 1 rang dikha sakta hai. Baaki 3 rangon ko rack chhodna padega. Jo hal ginti ko kabhi 0 tak nahi jaane deta wo ise sambhaal nahi sakta.

**Example 3:** `ooooyyyyrrrrbbb` → gintiyan 4, 4, 4, 3 → jawab 5.

**Kyun ye example?** Gintiyan paas-paas hain, to har neeche ka kadam pehle se li hui ginti par girta hai, aur rang ko chalte rehna padta hai. Aakhri rang, jo 3 se shuru hua tha, 1 par khatam hota hai.

Chalo Example 3 par index 0 se shuru karte hain aur haath se karte hain. Gintiyon ko badi se chhoti tak sort karo: `4 4 4 3`.

- Pehla 4 khaali hai. 4 rakho. Li hui: {4}. Hati: 0.
- Doosra 4 takraata hai. 3 aazmao: khaali. 3 rakho. Li hui: {4, 3}. Hati: 1.
- Teesra 4 takraata hai. 3 aazmao: li hui. 2 aazmao: khaali. 2 rakho. Li hui: {4, 3, 2}. Hati: 1 + 2 = 3.
- 3 takraata hai. 2 aazmao: li hui. 1 aazmao: khaali. 1 rakho. Li hui: {4, 3, 2, 1}. Hati: 3 + 2 = 5.

Jawab 5 hai. Dikhti gintiyan 4, 3, 2 aur 1 hain, sab alag.

Observations:

- **Sirf gintiyan maayne rakhti hain.** String zyada se zyada 26 numbers ban jaati hai.
- **Har rang ko jitna kam ho sake utna neeche utarna chahiye,** us sabse badi ginti tak jo wo abhi bhi le sake.
- **Badi gintiyan pehle chunein.** Badi ginti ke paas neeche utarne ki zyada jagah hai, aur chhoti ginti ke paas kam choice.
- **Humein jaldi pata hona chahiye ki kaunsi gintiyan li ja chuki hain.** Ye "kya ye value pehle dekhi?" wala sawaal hai, set ka kaam.

### Brute force

Seedha tareeka har rang ke liye har mumkin final ginti aazmata hai.

```
best_kept = 0
for every choice f[1] in 0..c[1], f[2] in 0..c[2], ..., f[m] in 0..c[m]:
    if all f[i] > 0 are different:
        best_kept = max(best_kept, f[1] + ... + f[m])
answer = |s| - best_kept
```

Ye saaf taur par sahi hai: ye har wo rack dekhta hai jis par bechne wala khatam ho sakta hai aur sabse accha rakhta hai.

Kitna slow hai? Choices ki ginti `(c[1] + 1) · (c[2] + 1) · ... · (c[m] + 1)` hai. Lagbhag 7,700 patang wale 26 rangon ke saath ye lagbhag 7,700^26 hai, 100 se zyada digits wala number. 50 patang wale 4 rangon ke saath bhi ye `51^4` hai, ek rack ke liye lagbhag 6.8 · 10^6, aur hazaaron racks ho sakte hain. Hamara `brute.py` (rang, li hui gintiyon ka set) par memo use karta hai taaki chhote tests check kar sake, par ye phir bhi exponential hai aur sirf bahut chhoti gintiyon par chalta hai.

> **Note:** "Har final haalat aazmao" chhoti paheli ke liye sahi pehla khayal hai, aur accha checker hai. Asli hal ki taraf kadam ye poochhna hai: kya koi kram hai jisme choices ek-ek karke, bina pachhtaave ke, li ja sakti hain?

### Optimal

Ye raha kram. Rangon ko **sabse badi ginti se sabse chhoti tak** lo. Har rang **sabse badi aisi ginti leta hai jo uski apni ginti se zyada nahi aur abhi li nahi gayi**, ya 0 agar uski apni ginti se 1 tak har ginti li ja chuki hai.

Badi pehle kyun? 2 rang socho jinki gintiyan `x ≥ y` hain aur dono ek hi value `v` chahte hain. Jo `v` leta hai wo doosre ko neeche dhakelta hai. Agar chhota rang `y` value `v` le le, to bade rang `x` ko `v` se neeche utarna padta hai, jabki uske paas upar zyada jagah thi. Agar bada pehle le, to chhota neeche utarta hai, aur use waise bhi utarna padta kyunki wo `y` se upar nahi ja sakta. 2 choices ki adla-badli kabhi rakhe gaye total ko chhota nahi karti. Badi se chhoti chalne ka matlab hai har rang theek wahi gintiyan dekhta hai jo bade rang le chuke, aur wo jo sabse accha kar sakta hai wo hai sabse badi khaali ginti.

Har rang ke liye "sabse badi khaali ginti" kyun? Abhi zyada patang rakhna baad ke rangon ko jitna fayda deta hai usse zyada nuksaan kabhi nahi karta: baad ke har rang ki ginti iski ginti se zyada nahi, to neeche ke khaali slot wahi rehte hain chahe ye rang badon me se koi bhi slot chune. To har choice akele lena surakshit hai.

Sabse badi khaali ginti kaise dhoondhein? `c` se shuru karo aur tab tak neeche utro jab tak ginti li hui gintiyon ke set me hai. Har kadam 1 hati patang hai. Zyada se zyada 26 rang hain, to zyada se zyada 25 gintiyan li hui hain, aur ek rang khaali ginti ya 0 milne se pehle zyada se zyada 25 baar utarta hai. Har "kya ye li hui hai?" ek set lookup hai.

```
counts = the nonzero letter counts, sorted largest first
taken = empty set
removed = 0
for c in counts:
    keep = c
    while keep > 0 and keep in taken:
        keep = keep - 1
    removed = removed + (c - keep)
    if keep > 0: add keep to taken
print removed
```

Chalo Example 1, `aaabbbcc`, chalaate hain. Sort ki hui gintiyan `3 3 2` hain.

- `c = 3`: 3 khaali hai. keep 3, removed 0, li hui {3}.
- `c = 3`: 3 li hui hai, 2 khaali hai. keep 2, removed 1, li hui {3, 2}.
- `c = 2`: 2 li hui hai, 1 khaali hai. keep 1, removed 2, li hui {3, 2, 1}.

Hum 2 print karte hain. Aur rack `ppqqrrs`, gintiyan `2 2 2 1`:

- `c = 2`: keep 2. Li hui {2}.
- `c = 2`: 2 li hui, 1 khaali. keep 1, removed 1. Li hui {2, 1}.
- `c = 2`: 2 li hui, 1 li hui, 0 tak pahunche. keep 0, removed 1 + 2 = 3. Kuch nahi joda jaata: 0 dikhti ginti nahi hai.
- `c = 1`: 1 li hui, 0 tak pahunche. keep 0, removed 3 + 1 = 4.

Hum 4 print karte hain, expected output.

Ab lalchaane wale galat mod.

Pehla hai takraav ek baar ginna. "Agar 3 rang ginti 2 share karte hain, to unme se 2 rangon se 1 patang hatao." Kya ye `aaabbbcc` par sahi lagta hai? Nahi: ye `b` ke liye 1 hatata hai aur ruk jaata hai, 1 print karta hai, kyunki shuru me sirf ginti 3 share hai. **Par ye galat jawab deta hai!** Ek takraav theek karna agla takraav banata hai, aur 3 barabar gintiyon ke saath teesre rang ko 2 kadam utarna padta hai, 1 nahi. Seekh: neeche ka kadam li hui ginti par gir sakta hai, to loop ko kadam lete rehna chahiye, sirf 1 kadam nahi.

Doosra galat mod hai 0 ko mana karna. Koi "rack par har rang" padhta hai aur tay karta hai ki har rang ko rehna hai. Wo `while keep > 1 and keep in taken` likhta hai. `kite` par saare 4 rang 1 par baithe hain, koi neeche nahi utar sakta, aur program 0 print karta hai. Statement saaf kehta hai ki 0 patang wala rang rack par nahi hai. Seekh: kahani me seema wali value ka matlab padho. Yahan 0 ka matlab "ye rang chala gaya", aur jitne rangon ke liye chahiye utne ke liye allowed hai.

Teesra galat mod `t` racks ke baare me hai. Ek C++ hal `int cnt[26]` ko global array rakhta hai, pehle rack ke liye bharta hai, aur kabhi saaf nahi karta. Pehla rack sahi hai. Doosra rack apni patang aur pehle rack ki saari patang ginta hai. Sample `kite` / `patang` par ye 3 aur phir `kitepatang` ka jawab print karega. Kai test cases wale S3 chapter ki seekh: **jo bhi state ek case ki hai wo cases ke loop ke andar banao ya saaf karo.**

Chautha galat mod hai 0 ko li hui gintiyon ke set me jodna. Phir 0 tak pahunchne wala agla rang dekhta hai "0 li hui hai" aur `while keep in taken` jaise loop ke saath -1 tak utarta hai aur chalta rehta hai. Isiliye reference ginti ko set me sirf tab jodta hai jab `keep > 0` ho.

**C++: gintiyan, sort aur ek `set<int>`.**

```cpp
int cnt[26] = {0};
for (char ch : s) cnt[ch - 'a']++;
vector<int> counts;
for (int i = 0; i < 26; i++)
    if (cnt[i] > 0) counts.push_back(cnt[i]);
sort(counts.rbegin(), counts.rend());
set<int> used;
long long removed = 0;
for (int c : counts) {
    int keep = c;
    while (keep > 0 && used.count(keep)) keep--;
    removed += c - keep;
    if (keep > 0) used.insert(keep);
}
cout << removed << "\n";
```

Array `cnt` racks ke loop ke andar declare hai, to har rack ke liye 0 se shuru hota hai. Set me zyada se zyada 26 values ke saath `set<int>` kaafi hai; `unordered_set` bhi chalega.

**Java: wahi ek `HashSet<Integer>` ke saath.**

```java
int[] cnt = new int[26];
for (int i = 0; i < s.length(); i++) cnt[s.charAt(i) - 'a']++;
List<Integer> counts = new ArrayList<>();
for (int i = 0; i < 26; i++)
    if (cnt[i] > 0) counts.add(cnt[i]);
counts.sort(Collections.reverseOrder());
Set<Integer> used = new HashSet<>();
long removed = 0;
for (int c : counts) {
    int keep = c;
    while (keep > 0 && used.contains(keep)) keep--;
    removed += c - keep;
    if (keep > 0) used.add(keep);
}
out.append(removed).append('\n');
```

`used.contains(keep)` `keep` ko box karta hai aur `equals` se compare karta hai, to `Integer ==` wala jaal yahan nahi kaatta. Strings ko `In` reader se padhna aur 1 `StringBuilder` se print karna 10^4 racks ko tez rakhta hai.

## Code likho

Agar haath wale run saaf hain, to code chhota hai. Pehle sanity checks:

- Kya 26 gintiyan har rack ke liye nayi hain?
- Kya sirf nonzero gintiyan sort hoti hain, badi pehle?
- Kya neeche utarne wala loop 0 par rukta hai, aur kai li hui gintiyon ke paar utarta rehta hai?
- Kya ginti set me sirf tab judti hai jab wo 0 se upar ho?
- Kya jawab `c - keep` ka jod hai, utaari patang, rakhi patang nahi?

[[code-tabs]]

Saare 5 programs letters ginte hain, nonzero gintiyon ko badi se chhoti sort karte hain, aur har rang ko sabse badi khaali ginti tak utarne dete hain. C ek chhota `used` array use karta hai jiska index ginti hai, aur sirf wahi gintiyan saaf karta hai jo usne mark ki, taaki 10^4 racks har baar 2 · 10^5 khaane saaf karne ki keemat na chukaayein. Java `In` reader se padhta hai; Python saara input ek saath padhta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur dekhte hain har rang apni ginti kaise dhoondhta hai.

[[visual:kite-dry-run]]

Rack 1 me gintiyan 3, 3, 2 ban jaati hain 3, 2, 1, aur 2 patang jaati hain. Rack 2 me gintiyan 2, 2, 2, 1 ban jaati hain 2, 1, 0, 0, aur 4 patang jaati hain.

**Time complexity:** har rack par O(|s| + 26^2). Ginna string par 1 pass hai. Zyada se zyada 26 numbers sort karna bahut chhota hai. Zyada se zyada 26 rangon me se har ek zyada se zyada 25 baar utarta hai, har kadam 1 set lookup. Saare racks par sabse bure bantwaare me ye lagbhag 2 · 10^5 + 10^4 · 26 · 25 basic kadam hain, ek second se bahut kam. Brute force exponential hai.

**Space complexity:** har rack par O(26): gintiyan aur set.

Dilchasp observations:

- **Gintiyon ke baare me string problem 26 numbers ki problem hai.** Letters ko frequency table me badalna kai string tasks ki pehli chaal hai.
- **Badi pehle, sabse paas ki khaali value tak utro** ek surakshit kram hai jab bhi value sirf neeche ja sakti ho.
- **0 "chale jaao" wali value hai,** aur akeli value jo dohra sakti hai.
- **Set "kya ye value pehle se use hui?"** 1 kadam me batata hai, aur neeche utarne wale loop ko bas yahi chahiye.
- **Jawab chhota hai** (zyada se zyada 325), par gintiyan badi ho sakti hain; in 2 ko mat milao.

Humne kaise test kiya:

- Brute force, memo ke saath har final ginti aazmaakar, har chhota test check karta hai.
- 3 ya zyada barabar gintiyon wale racks "har takraav par 1 hatao" wala khayal pakadte hain.
- Jin racks me kai rangon ki 1 patang hai, jaise `kite` aur 26 alag letters, wo 0 tak kabhi na jaane wala loop pakadte hain.
- Kuch hi rangon ke hazaaron chhote racks wali files saaf na hone wala count array pakadti hain.
- 26 barabar rangon me 2 · 10^5 patang ka 1 rack sabse bada jawab, 325, deta hai.

Aam galtiyan:

- Free hone tak utarne ki jagah har takraav par 1 patang hatana. Ye hashing patterns wale S4 chapter ka frequency-count pattern hai: pehle gino, phir gintiyon par socho, aur yahan gintiyan ek doosre par asar daalti hain.
- Ginti ko 0 tak na jaane dena.
- 0 ko set me jodna, ya loop ko 0 se neeche jaane dena.
- Test cases ke beech gintiyan saaf karna bhoolna (S3 ki multi-test aadat).
- Chhoti pehle sort karna: tab chhota rang wo value pakad sakta hai jo bade ko chahiye thi, aur bada zyada patang khota hai.

Is ladder ke related problems: `same-slope-saplings` (ek aur problem jahan har item ki ek quantity ginne ki key banti hai), `letter-block-swaps` (2 strings unki letter gintiyon se compare hoti hain), aur `repeat-free-playlist-tail` (ek set jo batata hai "pehle dekha?").

Interview follow-ups:

- **Agar har patang ki keemat ho aur sabse kam paisa khona ho?** Tab rang barabar nahi rehte, aur problem ko alag greedy ya matching ka idea chahiye; sirf gintiyan kaafi nahi.
- **Agar alphabet bahut bada ho, maan lo 10^5 alag ids?** Tab neeche utarne wala loop lamba ho sakta hai. Gintiyon ko badi pehle sort karo aur har ek ko value `min(c, previous kept - 1)` do, 0 par roko. Ye O(m log m) hai aur set nahi chahiye.
- **Agar patang jodna bhi allowed ho?** Tab har rang upar ya neeche ja sakta hai, aur kharcha doori hai; ye sabse kam kul hilne ke saath alag values baantne ka sawaal ban jaata hai.
- **Agar barabar gintiyan allowed hon, par har ginti par zyada se zyada 2 rang?** Wahi idea ginti se uske rangon ki ginti tak ke map ke saath chalta hai.

**Revision card:** 26 letters gino; nonzero gintiyan badi pehle sort karo; har ek tab tak utarta hai jab tak uski ginti set me khaali na ho ya 0 na ho; `c - keep` jodo; 0 dohra sakta hai; har test case me reset.

**Jab sirf "kitne" maayne rakhe, pehle gino; jab gintiyan alag honi chahiye, badon ko pehle chunne do aur har ek ko sabse paas ki khaali value tak utaaro.**
