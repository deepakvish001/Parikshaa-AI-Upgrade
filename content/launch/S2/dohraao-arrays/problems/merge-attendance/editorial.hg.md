## Samasya

**Hume roll numbers ki do attendance sheets milti hain. Har sheet badhte kram me hai aur uske andar koi dohraav nahi. Har wo roll number print karna hai jo kam se kam ek sheet par hai, badhte kram me, har roll number ek baar, aur ye bina sorting ke karna hai.**

```text
Input              Output
5 3                2 3 5 8 9 12 15
3 5 8 12 15
2 5 9
```

Roll 5 dono sheets par hai, isliye wo ek baar print hota hai. 2 aur 9 sirf dopahar ki sheet par hain, aur 3, 8, 12 aur 15 sirf subah ki sheet par. Jawab dono sheets ko aise milata hai ki poori list badhti jaaye.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Do lists jo "pehle se badhte kram me" hain, ek bada ishaara hain: kram ek tohfa hai, aur hal ko use phenkne ki jagah use karna chahiye.

Chalo statement ko uske **key parts** me todte hain:

- Hume **do sheets** milti hain: `n` roll numbers wali `a` (subah) aur `m` roll numbers wali `b` (dopahar).
- Har sheet **strictly badhte kram** me hai. To ek sheet ke andar **koi dohraav nahi**.
- Ek roll number **dono sheets** par ho sakta hai. Tab use **ek baar** print karna hai. Ye zaroori hai.
- Jawab **badhte kram** me chahiye. "Pehle subah, phir dopahar" nahi. Dono sheets mil jaati hain.
- Roll numbers `10^9` tak jaate hain. Roll numbers ke count array ke liye ye bahut bada hai.
- Statement kehta hai ki list **ek walk** me banao, bina sorting ke.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain. Kaam ek helper function me jaata hai jo do sheets leta hai aur mili hui list lautata hai:

```cpp
vector<int> mergeLists(const vector<int>& a, const vector<int>& b) {
    vector<int> merged;
    // walk a and b together, push every roll number once, in order
    return merged;
}

int main() {
    // read n and m, read a, read b
    // print mergeLists(a, b) on one line with single spaces
    return 0;
}
```

Walk kaise chalegi, abhi nahi pata. Par input, output pata hai, aur ye bhi ki jawab ek **dynamic array** hai jiski lambai pehle se nahi pata: `max(n, m)` aur `n + m` ke beech kahin.

### Sheets ke baare me sawaal

- Kya koi sheet khaali ho sakti hai? **Nahi**. `n` aur `m` kam se kam 1 hain.
- Kya har sheet sorted hai? **Haan**, strictly badhte kram me.
- Kya ek sheet ke andar roll number dohra sakta hai? **Nahi**.
- Kya ek hi roll number dono sheets par ho sakta hai? **Haan**. Kai students dono sessions me aaye.
- Kya sheets ki lambai alag ho sakti hai? **Haan**. Ek me 1 number ho sakta hai aur doosri me `5·10^4`.

### Numbers ke baare me sawaal

- Roll number kitna bada hai? **`10^9` tak**. Ye 32-bit `int` me aa jaata hai. Hum roll numbers sirf milaate hain; kabhi jodte nahi, isliye overflow ka koi darr nahi.
- Kya roll number 0 ya negative ho sakta hai? **Nahi**. Wo 1 se shuru hote hain.

### Output ke baare me sawaal

- Jawab kitna lamba hai? **`max(n, m)` aur `n + m` numbers ke beech.** Ye `max(n, m)` hai jab ek sheet me doosri poori samaayi ho, aur `n + m` jab koi number saajha na ho.
- Kya jawab kabhi khaali hota hai? **Nahi**.
- Format? Ek line, single spaces, aakhir me koi space nahi.

> **Note:** Sawaal chhote dikhte hain, par har jawab code ko shakal deta hai. "Sorted" batata hai ki kaunsi walk use karni hai, "saajhe numbers" batata hai ki barabar wala case chahiye, aur "alag lambai" chetaata hai ki ek sheet doosri se bahut pehle khatam ho sakti hai.

Ab humare paas ek achhi buniyadi tasveer hai. Chalo hal ki taraf badhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 1 3 5      b = 2 4 6      ->  1 2 3 4 5 6
```

**Kyun ye example?** Koi number saajha nahi, aur sheets baari-baari aati hain. Jawab dono sheets se lamba hai, aur har number doosri sheet ke numbers ke beech apni jagah par jaata hai.

```text
a = 1 2 3      b = 1 2 3      ->  1 2 3
```

**Kyun ye example?** Ye doosra chhor hai: sab kuch saajha hai. Jawab me sirf 3 numbers hain, 6 nahi. Jo bhi idea dono sheets copy karta hai, wo yahan fail hota hai.

```text
a = 40 50 60   b = 10 20      ->  10 20 40 50 60
```

**Kyun ye example?** Jawab me doosri sheet pehle aati hai. Aur 10 aur 20 lene ke baad sheet `b` khatam ho jaati hai jabki poori sheet `a` abhi intezaar kar rahi hai. Jo idea ek sheet khatam hone par ruk jaata hai, wo sirf `10 20` print karta hai.

```text
a = 3 5 8 12 15   b = 2 5 9   ->  2 3 5 8 9 12 15
```

**Kyun ye example?** Isme sab kuch mila hua hai: dono sheets numbers deti hain, ek number saajha hai, aur `b` khatam hone ke baad sheet `a` ki ek poonchh (12 aur 15) bachti hai. Phir bhi itna chhota hai ki dimaag me rakh sakein. Isi example ko hum haath se chalayenge.

Kuch observations:

- **Sabse chhota roll number** hi jawab ka pehla number hona chahiye. Dono sheets badhti hain, isliye kisi sheet ka sabse chhota number uska **pehla** number hai. To jawab ka pehla number `min(a[0], b[0])` hai.
- Ek number print karne ke baad hum use bhool sakte hain. Jo bachta hai wo phir se do badhti sheets hain, bas chhoti. To wahi niyam **agla** number deta hai: dono **aage walon** me chhota.
- "Aage wala" bas ek index hai. Kisi sheet se kuch delete karne ki zaroorat nahi. `a` ke aage ke liye `i` aur `b` ke aage ke liye `j` rakhte hain.
- Jab dono aage wale **barabar** hon, to ye saajha roll number hai. Use ek baar print karo aur **dono** indices badhao, kyunki dono sheets ne use istemaal kar liya.
- Sabse bure case me jawab khud `O(n + m)` lamba hai, isliye koi bhi hal `O(n + m)` se tez nahi ho sakta.

### Brute force

Chalo index 0 se sabse seedhe idea ke saath shuru karte hain, jisme koi chaalaaki nahi chahiye. Hume numbers badhte kram me chahiye, bina dohraav ke. To: dono sheets par sabse chhota number dhoondho, print karo, phir wo sabse chhota number dhoondho **jo abhi print hue number se bada ho**, print karo, aur aise hi, jab tak koi number na bache.

`a = 3 5 8 12 15`, `b = 2 5 9` par:

- 0 se bada sabse chhota number: hum saare 8 numbers dekhte hain aur 2 milta hai.
- 2 se bada sabse chhota: phir saare 8 dekho, 3 milta hai.
- 3 se bada sabse chhota: 5. Sheet `b` ka 5, 5 se bada nahi hai, isliye wo dobara kabhi print nahi ho sakta. Dohraav apne aap gaayab ho jaate hain.
- Phir 8, 9, 12, 15, aur phir 15 se bada kuch nahi, to ruk jaate hain.

```python
result = []
last = 0
while True:
    best = None
    for x in both:
        if x > last and (best is None or x < best):
            best = x
    if best is None:
        break
    result.append(best)
    last = best
```

Ye sahi hai, aur isko sheets ka sorted hona bhi nahi chahiye. Yahi iski dikkat hai: ye **tohfe ko nazarandaaz** karta hai. Har print hua number saare `n + m` numbers ka ek scan khaata hai. `n + m = 10^5` par ye lagbhag `10^10` kadam hain. Bahut zyada dheema.

Complexity ke dabbe kya kehte hain? Humare paas `O((n + m)²)` hai. `O((n + m) log (n + m))` sorting hoti, par sorting wo kram phenk degi jo hume mila hai, aur waise bhi humne use abhi seekha nahi. `O(n + m)` matlab ek pass jisme har kadam `O(1)` hai. Humare observations pehle se wahin ishaara karte hain: har kadam sirf do numbers dekhta hai, dono aage wale.

### Optimal

Plan shabdon me ye hai:

1. `i = 0`, `j = 0`, aur ek khaali list `merged` rakho.
2. Jab tak **dono** sheets me numbers bache hain (`i < n` aur `j < m`):
   - Agar `a[i] < b[j]`: `a[i]` push karo, `i` badhao.
   - Agar `a[i] > b[j]`: `b[j]` push karo, `j` badhao.
   - Warna dono barabar hain: use **ek baar** push karo, **dono** badhao.
3. Jab loop rukta hai, ek sheet khatam ho chuki hai. Doosri me abhi numbers ho sakte hain. `a` ka bacha hissa (`i` se aage) aur `b` ka bacha hissa (`j` se aage) copy karo. In do copies me se sirf ek kuch karti hai.

Kadam 3 surakshit kyun hai? Adhuri sheet ka har bacha number ab tak print hue har number se bada hai: wo apni sheet ke pehle wale numbers se bada hai, aur doosri sheet ke numbers se ab tak koi tulna haara (ya barabar) nahi hai. Aur bacha hissa pehle se badhte kram me hai. Isliye use waise hi copy kar sakte hain.

Chalo `a = 3 5 8 12 15`, `b = 2 5 9` par haath se chalate hain, index 0 se shuru karke:

- `i = 0, j = 0`: `a[0] = 3`, `b[0] = 2`. `3 > 2`, to 2 push karo, `j = 1`. merged: `2`.
- `i = 0, j = 1`: `3 < 5`, to 3 push karo, `i = 1`. merged: `2 3`.
- `i = 1, j = 1`: `5 = 5`. 5 ek baar push karo, `i = 2`, `j = 2`. merged: `2 3 5`.
- `i = 2, j = 2`: `8 < 9`, to 8 push karo, `i = 3`. merged: `2 3 5 8`.
- `i = 3, j = 2`: `12 > 9`, to 9 push karo, `j = 3`. Ab `j = m`, to sheet `b` khatam hai aur loop ruk jaata hai.
- `a` ka bacha hissa: 12 push karo, 15 push karo. `b` ka bacha hissa: kuch nahi.
- merged: `2 3 5 8 9 12 15`. Mel khaata hai.

Chalo doosra sample bhi chalate hain, `a = 40 50 60`, `b = 10 20`, kyunki wo doosri tarah khatam hota hai:

- `i = 0, j = 0`: `40 > 10`, 10 push karo, `j = 1`.
- `i = 0, j = 1`: `40 > 20`, 20 push karo, `j = 2`. Sheet `b` sirf do kadam me khatam ho gayi, aur `i` bilkul nahi hila.
- `a` ka bacha hissa: 40, 50 aur 60 push karo. merged: `10 20 40 50 60`.

To poonchh ek poori sheet bhi ho sakti hai. Poonchh ki copy kisi rare case ka chhota sudhaar nahi hai; yahan zyada kaam wahi karti hai.

Jo mila uska recap:

1. Agla number hamesha **chhota aage wala** hai, kyunki dono sheets badhti hain.
2. **Barabar aage wale** ek saajha student hain: ek push, do moves.
3. Loop tab rukta hai jab **ek** sheet khatam ho, isliye doosri ke liye **poonchh ki copy** chahiye.

Chalo teen galat mod dekhte hain, kyunki har ek asli galti hai, aur har ek kuch sikhaata hai.

**Galat mod 1: ek sheet ke baad doosri rakh do.** "`a` print karo, phir `b` ke wo numbers jo `a` me nahi hain." Har number ek baar print hota hai, isliye pehle sample par nazar se dekhne me theek lagta hai. Par `a = 40 50 60`, `b = 10 20` par ye `40 50 60 10 20` print karta hai. **Seekh: "har ek ek baar" aur "kram me" do alag shartein hain. Dono jaancho.**

**Galat mod 2: `<=` ke saath ek tulna.** "Agar `a[i] <= b[j]` to `a[i]` lo, warna `b[j]` lo." Ye classic merge hai, aur ye tab sahi hai jab hume dohraav **rakhne** hon. Humare sample par ye pehle `a` se 5 leta hai, aur agle kadam par `8` ko `5` se milata hai aur `b` ka 5 bhi le leta hai: `2 3 5 5 8 9 12 15`. **Seekh: jab statement "har ek ek baar" kehta hai, to barabar wale case ko apni alag branch chahiye.**

**Galat mod 3: poonchh bhool jaana.** `while (i < n && j < m)` loop poora dikhta hai, aur har tulna sambhaalta hai. Par humare sample par ye 9 ke baad ruk jaata hai, aur 12 aur 15 kabhi print nahi hote. `a = 40 50 60`, `b = 10 20` par ye sirf `10 20` print karta hai. **Seekh: do sequences par chalne wala loop jo kisi ek ke khatam hone par rukta hai, use lagbhag hamesha doosri ke liye ek saaf-safaai ka kadam chahiye.**

> **Note:** Dhyaan do ki teeno galat mod kisi na kisi aise test me pass ho jaate hain jo "normal dikhta" hai. Isiliye humne saajhe number, pehle aane wali sheet, aur poonchh wale examples chune. Achhe examples galat ideas ko todne ke liye chune jaate hain.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya dono indices 0 se shuru hote hain? Haan.
- Kya main loop sirf tab chalta hai jab **dono** `i < n` aur `j < m` hon? Haan, isliye uske andar `a[i]` aur `b[j]` hamesha maujood hain.
- Kya har branch kam se kam ek index badhati hai? Haan, isliye loop hamesha khatam hota hai.
- Kya barabar wali branch **ek baar** push karti hai aur **dono** badhati hai? Haan.
- Loop ke baad kya dono poonchh copy hoti hain? Haan, `a` `i` se aur `b` `j` se. Unme se ek khaali hai.
- Kya `merged` ek dynamic array (`vector`, `ArrayList`, Python list) hai? Haan, kyunki uski lambai pehle se nahi pata.
- Kya output single spaces wali ek line hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: do indices apni sheets par chalte hain, chhota aage wala list me jaata hai, aur saajha 5 sirf ek baar jaata hai.

[[visual:merge-attendance-dry-run]]

> **Note:** Do arrays par koi bhi loop likhne ke baad ek achhi aadat: use khud todne ki koshish karo. Use ek case do jahan pehla array pehle khatam ho, ek jahan doosra pehle khatam ho, aur ek jahan dono saath khatam hon. Apne code ko aise cases se test karna jo use chot pahunchayein, isi se seekh tikti hai.

### Time complexity kya hai?

Main loop ka har kadam `i`, `j` ya dono ko badhata hai, aur poonchh wale loops har kadam ek index badhate hain. `i` zyada se zyada `n` baar badh sakta hai aur `j` zyada se zyada `m` baar, isliye zyada se zyada `n + m` kadam hain, aur har kadam `O(1)` kaam karta hai. Time complexity `O(n + m)` hai, jo sabse achha mumkin hai, kyunki jawab khud `n + m` numbers ka ho sakta hai.

### Space complexity kya hai?

Mili hui list ke liye `O(n + m)`. Agar rakhne ki jagah chalte-chalte print karein, to extra jagah `O(1)` hai.

### Dilchasp observations

- Brute force ko sheets ka sorted hona nahi chahiye tha, aur isiliye wo dheema tha. Tez idea har ek kadam par kram ka istemaal karta hai.
- Do arrays par do indices wahi idea hai jo ek array par two pointers: har pointer sirf aage badhta hai, isliye kul kaam lambaiyon ka jod hai.
- Barabar wala case hi wo jagah hai jahan "union" "merge" se alag hota hai. Wahi loop teen chhote badlaavon ke saath **saajhe** students deta hai (sirf barabar par push), ya wo students jo **sirf subah** aaye (`a[i]` sirf tab push karo jab `a[i] < b[j]`, aur sirf `a` ki poonchh copy karo).
- Count array mumkin nahi tha kyunki roll numbers `10^9` tak jaate hain. Jab values badi hon par lists sorted hon, to do indices count array ki jagah le lete hain.

### Related problems

Humare apne bank se: `warehouse-restock` (wahi "har id ek baar, badhte kram me" output, count array se bana kyunki ids chhoti thin), `odd-one-out-id` (ek aur "kaunsi values kitni baar aati hain" sawaal, phir se chhoti values ke saath), aur `people-per-hour` (din ke 24 ghanton par ek count array).

### Aam galtiyan

- Ek sheet ke baad doosri print karna.
- `<=` use karna aur saajha roll number do baar print karna.
- Lambi sheet ka bacha hissa copy karna bhool jaana.
- Do me se sirf ek sheet ki poonchh copy likhna.
- Barabar aage walon par sirf ek index badhana, jisse wo number baad ke kadam me do baar print hota hai.

### Hamare tests kin edge cases ko jaanchte hain

Do ek jaisi sheets, ek sheet doosri ke andar, baari-baari aane wali sheets, aisi sheet jiske saare numbers doosri se chhote hain (dono kramon me), beech me ek saajha number, barabar aakhri numbers, har sheet par akele numbers, roll numbers 1 aur `10^9`, aur `5·10^4` numbers wali poore size ki sheets jinme kai saajhe numbers hain.

### Interview follow-ups

- "Sirf wo students print karo jo dono sessions me aaye." Sirf barabar wali branch me push karo, aur poonchh ki copies hata do.
- "`k` sheets milao." Unhe do-do karke milao, ya har sheet ka ek index rakho aur har baar sabse chhota aage wala lo; heap ise tez banata hai, aur heaps aage ke stage me aate hain.
- "Sheets sorted nahi hain." Tab pehle unhe sort karo, jo tum agle stage me seekhoge, ya ek set use karo.
- "Extra list ke bina karo." Har number chunte hi print kar do.

**Reflection naye idea ko purane se jodta hai: ye traversal chapter ki two-pointer walk hai, ek saath do arrays par, aur jawab rakhne ke liye vectors chapter ka dynamic array.**
