## Samasya

**Ek teacher `n` attendance slips jama karti hai. Har slip par 1 se 10^6 tak ka ek roll number hai, aur koi student galti se 2 slips de sakta hai. Sabse chhota positive roll number print karo jo kisi slip par nahi hai.**

```
Input:
6
4 2 7 1 2 5

Output:
3
```

Roll 1 aur 2 slips par hain (2 to 2 slips par hai), par kisi slip par 3 nahi hai. Isliye jawab 3 hai, bhale hi 4, 5 aur 7 maujood hain.

Hum ise is chapter ke 4 steps se hal karenge: samjho, plan karo, code karo, jaancho.

## Samasya samjho

**Step 1: samjho.** Pehle kaam ko seedhe shabdon me dobara bolo.

> **Note:** Restatement: "1, 2, 3, … me se pehla number dhoondho jo list me nahi hai". "Sabse chhota" shabd batata hai ki candidates ko order me, 1 se shuru karke, try karo.

Statement ko tod kar dekho:

- **Roll repeat ho sakte hain.** 2 slips par ek hi roll ho sakta hai. Repeat koi gap nahi bharta.
- **Roll bade ho sakte hain.** Sirf 4 slips hon tab bhi kisi slip par 10^6 ho sakta hai.
- **Ek jawab.** Ek number print karo.

### Input ke sawaal

- Kitni slips? **1 se 10^5.**
- Roll kitna bada? **1 se 10^6.** Kabhi 0 ya negative nahi.
- Kya slips sorted hain? **Nahi.** Kisi bhi order me aati hain.

### Output ke sawaal

- Kya jawab slips ke har roll se bada ho sakta hai? **Haan.** Slips 1, 2 aur 3 hon to jawab 4 hai.
- Jawab kitna bada ho sakta hai? Yahi asli sawaal hai, aur step 2 iska jawab deta hai.

## Hal tak pahuncho

**Step 2: plan karo.** Chhote examples, edge cases, brute force, aur phir ek observation.

**Example 1:** slips `3 1 2 5 4` → 6.

**Kyun ye example?** 1 se 5 tak har roll maujood hai. Jawab 6 hai, jo kisi slip par nahi. Jo program sirf list ke andar dekhta hai, wo ise chook jaata hai.

**Example 2:** slips `2 2 3 1 1` → 4.

**Kyun ye example?** 5 slips hain par sirf 3 alag roll. Jo program maan le ki "5 slips matlab roll 1 se 5", wo galat hota hai.

**Example 3:** slips `9 9 12 1000000` → 1.

**Kyun ye example?** Roll 1 hi gayab hai. Bade roll ka koi asar nahi.

Is step me mile edge cases:

- 1 se `n` tak har roll maujood: jawab n + 1 hai.
- Repeats: slips lete hain par koi gap nahi bharte.
- Roll 1 gayab: jawab 1 hai.
- Sirf 1 slip: jawab 1 ya 2 hai.

### Brute force

1 try karo, phir 2, phir 3, aur aage. Har candidate ke liye saari slips scan karo:

```
c = 1
while c is on some slip:     // a scan of all n slips
    c = c + 1
print c
```

Ye sahi hai: hum pehle us candidate par rukte hain jo kisi slip par nahi. Par har jaanch `n` slips tak scan karti hai. Agar slips 1 se 10^5 hon, to 10^5 candidates jaanchne padte hain, aur har scan lamba hai. Ye lagbhag n²/2 = 5 · 10^9 comparisons hain, bahut dheema.

### Optimal

**Observation 1:** jawab zyada se zyada n + 1 hai. Slips sirf `n` hain, isliye wo `n + 1` numbers 1, 2, …, n + 1 me se zyada se zyada `n` ko cover kar sakti hain. Un numbers me se kam se kam 1 gayab hai. To n + 1 se bada koi roll jawab kabhi nahi badalta.

**Observation 2:** scan baar baar ek hi sawaal poochhta hai: "kya `c` kisi slip par hai?" Hum har roll ke liye iska jawab ek hi baar nikaal sakte hain. n + 2 size ka array `seen` banao, sab false. Har slip ke roll `r ≤ n + 1` ke liye `seen[r]` ko true karo. Phir `c = 1, 2, 3, …` chalo jab tak `seen[c]` true hai.

Chalo sample `4 2 7 1 2 5` ko `n = 6` ke saath chalate hain:

- 4, 2, 1, 2 (dobara) aur 5 mark karo. Kya 7 itna bada hai ki farak na pade? Nahi: 7 = n + 1, to use bhi mark karte hain.
- Walk: `seen[1]` true hai, `seen[2]` true hai, `seen[3]` false hai. Jawab 3.
- Walk me 3 steps lage, aur marking me 6. Bas itna hi kharcha hai.

Ek lalchane wala shortcut hai: slips sort karo, phir 1, 2, 3, … expect karte hue chalo aur pehli aisi slip par ruko jo expected number nahi hai. **Lekin ye galat jawab deta hai!** `2 2 3 1 1` par, jo sort hokar `1 1 2 2 3` banta hai, doosra 1 expected 2 nahi hai, to ye ruk kar 2 print karta hai. Asli jawab 4 hai. Repeat gap nahi hota.

> **Note:** Observation 1 array ko chhota bhi rakhta hai: n + 2 cells, 10^6 + 1 nahi. Yahan dono size theek hain, par "jawab kitna bada ho sakta hai?" poochhne ki aadat mushkil problems me kaam aati hai.

## Code likho

**Step 3: code karo.** Pehle pseudocode:

```
read n and the rolls
seen = array of n + 2 falses
for each roll r:
    if r <= n + 1: seen[r] = true
c = 1
while seen[c]: c = c + 1
print c
```

Kaam ek helper `smallestMissing(n, rolls)` me rakho, taaki `main` sirf padhe aur print kare. Ye jaanch lo:

- Kya array ka size **n + 2** hai? Index n + 1 hona chahiye, aur walk wahan ruk sake.
- Kya n + 1 se bade roll **skip** ho rahe hain? Is jaanch ke bina `seen[1000000]` array ke bahar hai: C++ me crash, Java me exception.
- Kya walk **1** se shuru hoti hai, 0 se nahi?
- C++ me `cin` ko `ios::sync_with_stdio(false)` ke saath lo. Java me `StreamTokenizer` ya `BufferedReader` lo, `Scanner` nahi: yahan 10^5 numbers padhe jaate hain.

[[code-tabs]]

> **Note:** Yahan koi value 2^31 ke paas nahi aati, isliye C++ aur Java me `int` safe hai. Ye jaanch step 1 me hoti hai; ye andaaza nahi hai.

## Jaancho aur seekho

**Step 4: jaancho.** 3 samples chalao. Phir step 2 ke edge cases. Phir stress test: kai chhoti random lists banao, jaise 8 slips jinke roll 1 se 10 tak hon, aur marker array ko brute force se milao. Chhote roll se repeats aur gaps bahut aam ho jaate hain, isliye bug jaldi dikhte hain.

Chalo code ko slips `3 1 9 1 2` par dekhte hain.

[[visual:missing-roll-dry-run]]

**Time complexity:** O(n): mark karne ka ek pass, aur zyada se zyada n + 1 steps ki walk. Brute force O(n²) tha.

**Space complexity:** `seen` array ke liye O(n).

Har step se kya mila:

- **Samjho** ne dikhaya ki roll repeat hote hain aur bahut bade ho sakte hain.
- **Plan** ne edge case n + 1, repeat ka jaal, aur seema "jawab ≤ n + 1" dhoondhi.
- **Code** ne padhna aur logic alag rakha.
- **Jaancho** ne repeats se bhari chhoti lists par result ko brute force se milaya.

Aam galtiyan:

- Wo case bhoolna jahan 1 se `n` tak sab maujood hain.
- Repeat roll ko gap samajhna.
- Array chhota banana aur uske end ke bahar likhna.

Is chapter ke related problems: `handshake-count` (pehle limits padhna) aur `longest-flat-stretch` (list par ek aur single pass).

Interview follow-ups:

- Agar sirf O(1) extra memory use kar sako? Input array ko hi marker bana sakte ho, har value `r` ko position r − 1 par swap karke.
- Agar roll 0 ya negative ho sakein? Unhe ignore karo; wo kabhi koi positive gap nahi bharte.

**Jawab kabhi n + 1 se aage nahi jaata: ek seema ne dheemi khoj ko ek single pass bana diya.**
