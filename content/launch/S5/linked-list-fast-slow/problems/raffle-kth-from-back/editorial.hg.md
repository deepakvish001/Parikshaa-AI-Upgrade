## Samasya

**`n` logon ki ek line ek chain hai: `h` sabse aage hai aur `next[i]` `i` ke peeche wala vyakti (`0` = koi nahi). `k` diya hai: peeche se `k`-va vyakti ek hi walk me `O(1)` extra memory ke saath dhoondho, aur uska ticket print karo, ya `none` agar line me `k` se kam log hain.**

```text
Input                       Output
2                           307
5 4 2                       none
307 115 482 260 93
3 5 0 2 1
3 2 5
11 22 33
0 3 1
```

Pehli line `4 2 5 1 3` hai, tickets `260 115 93 307 482` ke saath. Peeche se ginein to `482` 1st hai aur `307` 2nd, to jawab `307` hai. Doosri line me 3 log hain aur `k = 5`, to jawab `none` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Singly linked list ka mushkil hissa "peeche se" hai: links sirf ek taraf jaate hain, aage se peeche. Hum peeche se shuru karke aage nahi gin sakte. Is problem ki trick ye hai ki peeche ke paas ki jagah dhoondho, **bina** ye jaane ki peechha kahan hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har line **links ki ek chain** hai: `h` aage wala vyakti hai, `next[i]` `i` ke peeche wala vyakti.
- Peeche se `k`-va aage se jagah `n - k + 1` par hai. `n = 5, k = 2` ke liye ye jagah 4 hai.
- `k = 1` aakhri vyakti hai; `k = n` aage wala vyakti hai; `k > n` ka matlab `none`.
- `k` `10^5` jitna bada ho sakta hai, `n` se kahin zyada.
- Hum **ek baar** chalte hain, pehle gine bina, aur sirf kuch variables rakhte hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int kthFromEnd(const vector<int>& nxt, int head, int k) {
    // open a gap of k between two markers
    // move both until the front marker falls off the end
    // the back marker is the answer (or 0 if the gap could not open)
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links, aage wala, aur `k`) aur bahar kya aata hai (ek vyakti, ya "none" ke liye `0`).

### Input ke baare me sawaal

- Kya `k` `n` se bada ho sakta hai? **Haan.** Tab jawab `none` hai.
- Kya `k` `n` ke barabar ho sakta hai? **Haan.** Tab jawab aage wala vyakti hai, head.
- Kya line me ek vyakti ho sakta hai? **Haan.** Tab sirf `k = 1` ka jawab hai.
- Kya line `1, 2, 3, …` ki tarah store hai? **Hamesha nahi.** Kram chain tay karti hai.
- Kitna bada? **`10^4` lines tak, kul milakar zyada se zyada `5 · 10^4` log, aur `k ≤ 10^5`.**

### Output ke baare me sawaal

- Kya print karna hai? Ek **ticket number**, ya shabd `none`, har line me ek.
- Kya do jawab sahi ho sakte hain? **Nahi.** Jagah `n - k + 1` tay hai.

### Kya store karein

Input ek **array pool** deta hai: vyakti `i` node `i` hai, `ticket[i]` uski value aur `nxt[i]` uska `next`, `0` null ki tarah. Hamare do marker pool ke indexes hain. Asli nodes ke saath ye pointers ya references hain, aur `0` `nullptr` ya `null` ban jaata hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har line ko ticket se, kram me likhte hain, aur jawab ko mark karte hain.

```text
260 115 93 [307] 482          k = 2  -> 307
```

**Kyun ye example?** Ye saada case hai: `k` line ke andar hai. Jawab jagah `5 - 2 + 1 = 4` par hai. Dhyaan do ki jawab beech ya aage ke paas nahi hai; wo end se do hai, aur ye hume end tak pahunch kar hi pata chalta hai.

```text
[10] 20 30 40                 k = 4  -> 10
```

**Kyun ye example?** Yahan `k` lambai ke barabar hai, to jawab **sabse aage** wala vyakti hai. Yahi wo case hai jahan "kya line chhoti hai?" wale check me off-by-one galti se `none` bolta hai. Hamara pehla galat solution theek yahin fail hota hai.

```text
11 22 33                      k = 5  -> none
```

**Kyun ye example?** `k` lambai se bada hai. Jo loop bina soche marker ko `k` baar chalata hai wo end se bahar chala jaata hai aur, asli nodes ke saath, `null.next` padhta hai. Hume dhyaan dena hai ki line khatam ho gayi aur `none` jawab dena hai.

Haath se chalane ke liye hum pehla sample lenge. Isme ek normal case aur ek "bahut chhoti" case hai, to ye dikhata hai ki function dono tarah kaise khatam ho sakta hai.

Kuch observations:

- Agar hume `n` pata hota, to jawab aage se `n - k` kadam par hota. Ye do-pass wala tareeka hai.
- Peeche se `k`-ve vyakti ke peeche theek `k - 1` log hain. To agar ek marker doosre se `k` jagah aage hai, to jab aage wala marker aakhri vyakti ke theek **paar** nikalta hai, peeche wala marker jawab par hai.
- Do markers ke beech ek tay doori rakhna aasaan hai: unhe **ek hi** speed se chalao.

### Brute force

Sabse seedha idea line ko ek list me copy karta hai. `h` se chalo, har ticket jodo, aur `k ≤ n` ho to jawab index `n - k` (0-based) wala element hai.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
print(order[n - k] if k <= n else "none")
```

Index check karo: `n = 5, k = 2` index `3` deta hai, jo jagah 4 hai; `n = 4, k = 4` index `0` deta hai, sabse aage wala. Ye sahi hai aur chhote tests ka **checker** hai. Ye poori line store karta hai.

Doosre brute force ko list nahi chahiye: `n` ginne ke liye ek baar chalo, `k > n` ho to `none` jawab do, aur phir aage se `n - k` kadam chalo. Ye `O(1)` extra aur sahi hai, par line do baar padhta hai, aur ginne wali walk hi wo jagah hai jahan off-by-one bugs rehte hain, jaisa hum dekhenge. Chapter ka tareeka ise ek walk me karta hai.

### Optimal

Do markers lo, `lead` aur `trail`, **ek hi** speed par, unke beech `k` ka gap.

**Step 1: gap kholo.** `lead` ko aage wale vyakti par shuru karo aur use `k` baar chalao. Har move se pehle check karo ki `lead` ab bhi kisi vyakti par khada hai. Agar wo pehle se `0` hai, to line me `k` se kam log hain: `0` lautao.

```python
lead = head
for _ in range(k):
    if lead == 0:
        return 0
    lead = nxt[lead]
```

Dhyaan se dekho check kahan baitha hai. Ye har move se **pehle** chalta hai, aur `lead` ko check karta hai, `lead` ke peeche wale ko nahi. Jab `k = n`, `n`-va move `lead` ko aakhri vyakti se `0` par le jaata hai, aur ye allowed hai: loop ke baad `lead` `0` hai aur gap khul chuka hai. Sirf tab jab ek move abhi **baaki** ho aur `lead` pehle se `0` ho, line chhoti hai.

**Step 2: saath chalo.** `trail` ko aage wale vyakti par shuru karo. Ab `lead` `k` jagah aage hai. Dono ko chalao, har ek ek kadam, jab tak `lead` `0` na ho.

```python
trail = head
while lead != 0:
    trail = nxt[trail]
    lead = nxt[lead]
return trail
```

**`trail` jawab kyun hai?** Jagahon ko 1 se `n` tak number do, aur "aakhri vyakti se ek aage" ko jagah `n + 1` kaho. Step 1 ke baad `lead` jagah `k + 1` par hai aur `trail` jagah 1 par, to `lead` `k` jagah aage hai. Har round dono ko ek se badhata hai, to gap `k` rehta hai. Loop tab rukta hai jab `lead` jagah `n + 1` par pahunchta hai. Tab `trail` jagah `n + 1 - k` par hai, jo theek `n - k + 1` hai, peeche se `k`-va.

Jab `k = n`, step 1 `lead` ko jagah `n + 1` par chhodta hai, jo `0` hai, aur step 2 ka loop kabhi nahi chalta. `trail` aage wale vyakti par rehta hai, sahi jawab.

```python
def kth_from_end(nxt, head, k):
    lead = head
    for _ in range(k):
        if lead == 0:
            return 0
        lead = nxt[lead]
    trail = head
    while lead != 0:
        trail = nxt[trail]
        lead = nxt[lead]
    return trail
```

Chalo pehla sample haath se chalate hain. Pehli line `4 2 5 1 3` hai: `nxt[4] = 2`, `nxt[2] = 5`, `nxt[5] = 1`, `nxt[1] = 3`, `nxt[3] = 0`, aur `k = 2`.

```text
line 1: 4 2 5 1 3, k = 2
phase  move  lead  trail
gap    1     2     -
gap    2     5     -
walk   1     1     2
walk   2     3     5
walk   3     0     1      -> lead is 0: trail = 1, ticket 307
```

Doosri line `2 3 1` hai `k = 5` ke saath.

```text
line 2: 2 3 1, k = 5
phase  move  lead  check before the move
gap    1     3     lead = 2 is a person
gap    2     1     lead = 3 is a person
gap    3     0     lead = 1 is a person
gap    4     -     lead = 0: too short   -> none
```

Dono mel khaate hain. Line 2 me teesre move ne `lead` ko `0` par rakha, jo akele theek hota agar `k` 3 hota. Par ek chautha move abhi baaki tha, aur jaane ke liye koi nahi tha.

Ab doosra sample. Line `1 2 3 4` `k = 1` ke saath: `lead` ek baar chalta hai, `2` par; phir dono chalte hain jab tak `lead` `0` na ho, aur `trail` `4` par khatam hota hai, ticket `40`. Wahi line `k = 4` ke saath: `lead` 4 baar chalta hai aur `0` par khatam hota hai; step 2 nahi chalta; `trail` head hai, ticket `10`. Ek vyakti `k = 2` ke saath: pehla move `lead` ko `0` par le jaata hai, doosra move `lead == 0` paata hai, aur jawab `none` hai.

> **Note:** Step 1 ka loop zyada se zyada `n + 1` baar chalta hai, `k` baar nahi, kyunki `lead` `0` hote hi wo lautata hai. `k = 10^5` aur `n = 3` ke saath ye 4 checks ke baad ruk jaata hai. To poora function `O(n)` hai, `k` chahe kitna bhi bada ho.

Ye hamesha sahi kyun hai? Do baatein sach rehti hain. **"Step 1 ke `j` moves ke baad `lead` jagah `j + 1` par hai (jagah `n + 1` ka matlab `0`)."** To gap theek tab poora khulta hai jab `k ≤ n`, aur step 1 theek tab `0` lautata hai jab `k > n`. Phir **"step 2 ke dauraan `lead` hamesha `trail` se `k` jagah aage hai."** Jab `lead` jagah `n + 1` par pahunchta hai, ye jagah `n - k + 1` deta hai.

Ab teen galat mod jo dekhne laayak hain.

**Galat mod 1: `lead` ki jagah agla vyakti check karna.**

```python
for _ in range(k):
    if nxt[lead] == 0:
        return 0
    lead = nxt[lead]
```

Ye dhyaan se likha lagta hai, par har move se pehle poochta hai "kya `lead` ke **peeche** koi hai?" Jab `k = n`, aakhri move aakhri vyakti se shuru hota hai, jiske peeche koi nahi, to check kehta hai "bahut chhoti". Doosre sample ka jawab `10` `none` ban jaata hai. **Seekh: jab walk ko null par khatam hone ki ijaazat ho, marker khud check karo, uska `next` nahi.**

**Galat mod 2: koi check hi nahi.**

```java
for (int i = 0; i < k; i++) lead = lead.next;
```

Jab `k > n`, `n` moves ke baad `lead` `null` ban jaata hai, aur agla `lead.next` `NullPointerException` phenkta hai. Pehle sample par ye doosri line par crash karta hai. **Seekh: jo loop anjaan lambai wali list par `k` baar chalta hai use andar null check chahiye.**

**Galat mod 3: khiske counter wali do-pass walk.**

```cpp
for (int i = 1; i < len - k; i++) cur = nxt[cur];
```

Jawab ko aage se `len - k` kadam chahiye. `1` se shuru hokar jab tak `i < len - k` chalne wala loop sirf `len - k - 1` kadam chalta hai. Pehli line par (`len = 5, k = 2`) ye 3 ki jagah 2 kadam chalta hai aur `93` print karta hai, jo peeche se 3rd hai. Ye sirf `k = len` par sahi hai, jahan dono 0 kadam chalte hain. **Seekh: loop ke kadam ek chhote case par gino. "0 se jab tak `i < m`" aur "1 se jab tak `i < m`" me ek ka fark hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `lead` `head` par shuru hota hai? Haan.
- Kya "bahut chhoti" wala check `lead == 0` hai, aur kya wo har `k` move se pehle chalta hai? Haan.
- Kya `trail` gap khulne ke baad hi `head` par shuru hota hai? Haan.
- Kya step 2 tab rukta hai jab `lead` `0` ho, na ki jab `nxt[lead]` `0` ho? Haan.
- Kya caller `0` ke liye `none` print karta hai, aur warna ticket? Haan.

[[code-tabs]]

Paanchon versions har case ki pehli line se `n`, `h` aur `k` padhte hain. `k` aaraam se ek `int` me aa jaata hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: pehle frames gap kholte hain, agle dono markers ko chalate hain, aur har line ka aakhri frame jawab ya "bahut chhoti" wala exit dikhata hai.

[[visual:raffle-gap-dry-run]]

### Time complexity kya hai?

Step 1 zyada se zyada `min(k, n)` moves aur zyada se zyada `n + 1` checks karta hai. Step 2 `lead` ko jagah `k + 1` se jagah `n + 1` tak le jaata hai, to `n - k` rounds. Milakar ye lagbhag `n + 1` constant kaam wale steps hain. To Time complexity har line ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`, chahe `k` `10^5` jitna bada ho.

### Space complexity kya hai?

Input arrays ke alawa hum do markers rakhte hain, `lead` aur `trail`. Ye `O(1)` extra space hai.

### Dilchasp observations

- Link reads me gino to gap tareeka aur do-pass tareeka dono lagbhag `n + (n - k)` links padhte hain. Gap tareeka big-O me tez nahi hai. Ye isliye poocha jaata hai kyunki ye do markers ko saath chalata hai, aur ise sirf ek pass chahiye, jo tab maayne rakhta hai jab list ek stream ho jise tum ek baar padh sakte ho.
- Gap tareeke me `lead` pehle end tak pahunchta hai, to "kya line kaafi lambi hai?" ka sawaal pehle `k` moves me hi muft me jawab paa jaata hai.
- Yahi gap idea, dummy se shuru karke aur ek kadam pehle rok kar, peeche se `k`-ve vyakti ke **aage** wala vyakti deta hai. Us vyakti ko hatane ke liye yahi chahiye, aur wahi agli problem hai.
- Even `n` ke liye list ka beech "peeche se `n / 2`-va" hai. Par gap tareeke ko `k` pehle se chahiye, aur `n` anjaan hai, to beech ke liye hum do shuru ki jagahon ki jagah do speeds use karte hain.
- Jawab sirf line ke **kram** par nirbhar hai, vyakti numbers par kabhi nahi. Hamare tests ek hi line ko kram me, ulti aur mili-juli store karte hain, aur storage se jawab nahi badalna chahiye.
- Asli nodes ke saath C++ version `for (int i = 0; i < k; i++) { if (!lead) return nullptr; lead = lead->next; }` hai. `!lead` test wahi `lead == 0` hai.

### Aam galtiyan

- Gap kholte waqt null check nahi, to `k > n` crash karta hai.
- `lead` ki jagah `nxt[lead]` check karna, to `k = n` `none` deta hai.
- `k - 1` ya `k + 1` ka gap kholna aur jawab ka padosi paana.
- Step 2 ko tab rokna jab `nxt[lead]` `0` ho (ek round pehle), jo peeche se `(k + 1)`-va deta hai.
- Do-pass tareeke me `len - k - 1` ya `len - k + 1` kadam chalna.
- `none` ki jagah `0` ya khaali line print karna.

### Brute force ke against testing

List wala brute force stress test ka perfect saathi hai. Har random line ke liye 1 se `n + 2` tak har `k` aazmao. `k = n` wala case `nxt[lead]` check pakadta hai, `k = n + 1` gaayab null check pakadta hai, aur 1 aur `n - 1` ke beech koi bhi `k` khiska gap pakadta hai. Hamare `anti` tests me `k = n` wali `10^4` chhoti lines hain, `k > n` wali `10^4`, aur andar wale `k` ke saath `5000`.

Ek aur jaal hai jo sirf timing test dikhata hai. Array pool me `nxt[0]` `0` hai, to jo step 1 `lead` `0` hone par **lautana** bhool jaata hai wo crash nahi karta: wo bas `0` se `0` par chalta rehta hai. `10^4` chhoti lines par `k = 10^5` ke saath, ye lagbhag `10^9` bekaar rounds hain: Python program ka time khatam ho jaata hai, aur C++ bhi limit ke paas pahunch jaata hai. Hamara aakhri `anti` test isi shakal ka hai, `k` `10^5` tak. `lead` `0` hote hi lautane se iski keemat kuch nahi.

### Hamare tests kaunse edge cases check karte hain

Ek vyakti `k = 1` aur `k = 2` ke saath, ulte store hue do log, ek hi mili-juli line par `k = n`, `k = n + 1` aur `k = n - 1`, 3 ki line par 1 se 4 tak har `k`, dohraaye tickets, chhoti line par `k = 10^5`, aur `k = n` aur `k = 1` ke saath `5 · 10^4` logon ki akeli lines.

### Interview follow-ups

- "End se `k`-va node hatao." Dono markers dummy par shuru karo aur tab tak chalao jab tak `lead.next` null na ho; tab `trail` target ke aage hai. Wahi agli problem hai.
- "Ek hi list par kai alag `k` ke liye end se `k`-va lautao." Tab list ko ek array me copy karne wala ek pass behtar hai: uske baad har query `O(1)` hai.
- "Aakhri `k` log kram me print karo." Wahi gap use karo: jab `lead` `0` ho, `trail` ko end tak chalao aur chalte hue print karo. Ye ab bhi ek pass aur `k` kadam hai.
- "Doubly linked list me karo." Tab tail se peeche ki taraf `k - 1` kadam chalo; gap trick ek-taraf links wali lists ke liye hai.

**Seekh: ek hi speed aur `k` ke tay gap wale do markers "peeche se" ko "aage se" me badal dete hain; har move se pehle marker khud check karo, taaki `k = n` chale aur `k > n` `none` de.**
