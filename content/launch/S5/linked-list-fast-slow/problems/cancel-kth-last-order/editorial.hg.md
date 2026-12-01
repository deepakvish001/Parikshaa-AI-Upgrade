## Samasya

**`n` orders ki ek book ek chain hai: `h` pehla order hai aur `next[i]` `i` ke baad wala order (`0` = koi nahi). End se `k`-va order (`1 ≤ k ≤ n`) links badal kar hatao, ek walk me `O(1)` extra memory ke saath, aur bache amounts print karo, ya `empty`.**

```text
Input                       Output
2                           300 250 120 45
5 3 2                       60 15
120 45 300 80 250
4 0 5 2 1
3 2 3
60 90 15
3 1 0
```

Pehli book `3 5 1 4 2` hai, amounts `300 250 120 80 45` ke saath. End se 2nd order `4` hai, amount `80`, aur wo jaata hai. Doosri book `2 1 3` hai, amounts `90 60 15` ke saath, aur `k = 3` uski lambai hai, to **pehla** order jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye problem pichhli problem aur ek niyam hai. End se `k`-va dhoondhne ke liye `k` ka gap chahiye. Use hatane ke liye uske **aage** wala order chahiye, aur pehle order ke aage wala order hai hi nahi. Ek dummy dono ko ek saath theek karta hai, aur poori problem us dummy ke aas-paas gap aur rukne ki condition sahi karne ki hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har book **links ki ek chain** hai: `h` pehla order hai, `next[i]` `i` ke baad wala order.
- End se `k`-va jagah `n - k + 1` par hai. Uske aage wala order jagah `n - k` par hai.
- `k` hamesha valid hai: `1 ≤ k ≤ n`. Par `k = n` **pehla** order hatata hai, to book kahin naye se shuru ho sakti hai, ya khaali ho sakti hai.
- Hum **relink** karte hain: ek `next` badalta hai, aur baaki har order apni jagah rakhta hai.
- Ek walk, pehle ginti nahi, `O(1)` extra memory.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int removeKthFromEnd(vector<int>& nxt, int head, int k) {
    // dummy in front of the first order
    // gap of k, then walk until lead is on the last order
    // trail is just before the target: skip it; return dummy's next
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links, pehla order, `k`) aur bahar kya aata hai (hatane ke baad pehla order, ya `0`).

### Input ke baare me sawaal

- Kya `k` `n` se bada ho sakta hai? **Nahi.** Statement `1 ≤ k ≤ n` ka vaada karta hai.
- Kya `k = n` ho sakta hai? **Haan.** Tab pehla order cancel hota hai.
- Kya book me ek order ho sakta hai? **Haan.** Tab `k = 1`, aur kuch nahi bachta.
- Kya book `1, 2, 3, …` ki tarah store hai? **Hamesha nahi.** Kram chain tay karti hai.
- Kitna bada? **`10^4` books tak, kul milakar zyada se zyada `5 · 10^4` orders.**

### Output ke baare me sawaal

- Kya print karna hai? Bache **amounts**, kram me, ya shabd `empty`.
- Kya do output sahi ho sakte hain? **Nahi.** Cancel hone wala order tay hai.

### Kya store karein

Input ek **array pool** deta hai: order `i` node `i` hai, `amount[i]` uski value aur `nxt[i]` uska `next`, `0` null ki tarah. Hum ek khaali slot `n + 1` jodte hain, pehle order ke aage ek **dummy** ki tarah. Asli nodes ke saath ye ek local `Node` hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har book ko amount se, kram me likhte hain, aur jaane wale order par brackets lagate hain.

```text
300 250 120 [80] 45          k = 2
```

**Kyun ye example?** Ye saada case hai. Cancel hone wala order book ke beech me hai, aur uske aage wala order, `120`, wo hai jiska link hum badalte hain. To jo marker chahiye wo `120` par khatam hota hai, jo aakhri order se `k` order **pehle** hai.

```text
[90] 60 15                   k = 3 = n
```

**Kyun ye example?** Pehla order jaata hai. Uske aage koi order nahi, to dummy ke bina hume special case chahiye hota. Dummy ke saath "aage wala order" dummy hai, aur naya pehla order `nxt[dummy]` hai.

```text
10 20 30 [40]                k = 1
```

**Kyun ye example?** Aakhri order jaata hai. Uske aage wala order naya aakhri order banta hai, aur uska `next` `0` ban jaata hai. Ek kam wala gap yahan kuch nahi hatata, kyunki aakhri order ke baad chhodne ko kuch nahi.

Haath se chalane ke liye hum pehla sample lenge. Isme ek beech ka cancel hai aur ek pehle order ka cancel.

Kuch observations:

- Pichhli problem me `lead` pehle order par shuru hua, `k` ka gap khola, aur dono tab tak chale jab tak `lead` end ke **paar** na ho gaya. Tab `trail` end se `k`-ve **par** tha.
- Hume `trail` ek jagah pehle chahiye. Jo badlav ye karta hai wo rukna hai: tab ruko jab `lead` aakhri order **par** ho, uske paar nahi, ek round pehle. Dono ko dummy par shuru karna akele jawab ko **nahi** hilata, kyunki tab walk bas ek round zyada leti hai. Dummy isliye hai taaki "ek jagah pehle" tab bhi rahe jab target pehla order ho.
- Dummy jagah 0 par ho to: `k` moves ke baad `lead` jagah `k` par hai. Hum tab tak chalte hain jab tak `lead` ke baad koi hai, to `lead` `n - k` rounds ke baad jagah `n` par rukta hai. `trail`, jo jagah 0 se shuru hua, tab jagah `n - k` par hai. Ye target ke aage wala order hai. Badhiya.

### Brute force

Sabse seedha idea book ko ek list me copy karta hai. `h` se chalo, har amount jodo, index `n - k` (0-based) delete karo, aur jo bache wo print karo.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
del order[n - k]
print(" ".join(map(str, order)) if order else "empty")
```

`n = 5, k = 2` ke liye index `3` hai, jagah 4; `k = n` ke liye ye `0` hai, pehla order. Ye sahi hai aur chhote tests ka **checker** hai. Par ye book ko badalne ki jagah copy karta hai.

Do-pass relink bhi sahi hai: `n` gino, phir dummy se `n - k` kadam chalo, aur agla order chhod do. Ye `O(1)` extra memory use karta hai, par book par do baar chalta hai. Interviews ek-pass gap tareeka maangte hain.

Phir bhi do-pass version ek baar likho, kyunki ye hisaab check karta hai. Jagah 0 par dummy se, `n - k` kadam jagah `n - k` tak pahunchte hain, target ke aage wala order. `k = n` ke liye ye 0 kadam hai: hum dummy par rehte hain aur pehla order kaat dete hain. `k = 1` ke liye ye `n - 1` kadam hai: hum doosre-aakhri order par rukte hain aur aakhri kaat dete hain. Ek-pass tareeke ko usi order par utarna chahiye.

### Optimal

`nxt[dummy] = head` set karo, aur `lead` aur `trail` dono ko dummy par shuru karo.

**Step 1: gap kholo.** `lead` ko `k` baar chalao. Yahan null check nahi chahiye, kyunki `k ≤ n`: `lead` zyada se zyada jagah `n` tak ja sakta hai, aakhri order.

```python
for _ in range(k):
    lead = nxt[lead]
```

**Step 2: tab tak chalo jab tak `lead` aakhri order par na ho.**

```python
while nxt[lead] != 0:
    trail = nxt[trail]
    lead = nxt[lead]
```

Rukne ka test `nxt[lead] != 0` hai, `lead != 0` nahi. Hum chahte hain ki `lead` aakhri order **par khada** ho, taaki `trail` target ke aage wale order par khada ho.

**Step 3: target chhod do.**

```python
nxt[trail] = nxt[nxt[trail]]
return nxt[dummy]
```

`nxt[trail]` target hai. Uska apna `next` uske baad wala order hai, ya `0` agar target aakhri order tha. Return `nxt[dummy]` hai, jo purana pehla order hai jab tak pehla order hi na hata ho.

```python
def remove_kth_from_end(nxt, head, k):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    lead = dummy
    trail = dummy
    for _ in range(k):
        lead = nxt[lead]
    while nxt[lead] != 0:
        trail = nxt[trail]
        lead = nxt[lead]
    nxt[trail] = nxt[nxt[trail]]
    return nxt[dummy]
```

Chalo pehla sample haath se chalate hain. Book 1 `3 5 1 4 2` hai: `nxt[3] = 5`, `nxt[5] = 1`, `nxt[1] = 4`, `nxt[4] = 2`, `nxt[2] = 0`. Dummy slot 6 hai, aur `k = 2`.

```text
book 1: 3 5 1 4 2, k = 2   (dummy = 6)
phase  move  lead  trail  nxt[lead]
gap    1     3     6      5
gap    2     5     6      1
walk   1     1     3      4
walk   2     4     5      2
walk   3     2     1      0      -> stop: lead is on the last order
cut: nxt[1] = nxt[4] = 2         book: 3 5 1 2 -> 300 250 120 45
```

Book 2 `2 1 3` hai, dummy slot 4 hai, aur `k = 3`.

```text
book 2: 2 1 3, k = 3   (dummy = 4)
phase  move  lead  trail  nxt[lead]
gap    1     2     4      1
gap    2     1     4      3
gap    3     3     4      0      -> no walk: lead is already on the last order
cut: nxt[4] = nxt[2] = 1         book: 1 3 -> 60 15
```

Dono mel khaate hain. Book 2 me walk kabhi nahi chali, to `trail` dummy par raha, aur cut ne dummy ka link badla. Theek yahi "pehla order hatao" hai, aur code ki kisi line ko ye jaanna nahi pada.

Ab doosra sample. `k = 1` ke saath ek order: `lead` dummy se order 1 par jaata hai, jiska `next` `0` hai, to koi walk nahi; cut `nxt[dummy] = nxt[1] = 0` set karta hai, aur hum `empty` print karte hain. Book `10 20 30 40` `k = 1` ke saath: `lead` order 1 par jaata hai, phir dono 3 rounds chalte hain jab tak `lead` order 4 par aur `trail` order 3 par na ho; cut `nxt[3] = 0` set karta hai. Aakhri book `2 1` `k = 1` ke saath: `trail` order 2 par khatam hota hai, aur cut `nxt[2] = nxt[1] = 0` set karta hai, `8` bachta hai.

> **Note:** Dono problems ko saath rakh kar dekho. End se `k`-va **dhoondhna**: pehle order par shuru karo, tab ruko jab `lead` end ke paar ho, aur `trail` usi par hai. Use **hatana**: dummy par shuru karo, tab ruko jab `lead` aakhri order par ho, aur `trail` uske aage hai. Pehle rukna `trail` ko target se ek jagah aage rakhta hai; dummy pakka karta hai ki wo jagah pehle order ke liye bhi ho.

Ye hamesha sahi kyun hai? Step 2 ke dauraan ye sach rakho: **"`lead` `trail` se theek `k` jagah aage hai, dummy ko jagah 0 gin kar."** Step 1 ke baad ye sach hai aur har round ise banaye rakhta hai. Step 2 `lead` ke jagah `n` par hone ke saath khatam hota hai, to `trail` jagah `n - k` par hai, aur `nxt[trail]` jagah `n - k + 1` par, end se `k`-va. Ek link badlav theek wahi order hatata hai.

Ab teen galat mod jo dekhne laayak hain.

**Galat mod 1: `k - 1` ka gap.**

```python
for _ in range(k - 1):
    lead = nxt[lead]
```

Ye sochna lalchata hai ki "`k` orders me `trail` khud bhi shaamil hai". `k - 1` ke gap ke saath `trail` target **par** rukta hai, aur cut uske baad wala order hatata hai. Book 1 par ye `80` ki jagah `45` hatata hai. `k = 1` ke liye `trail` aakhri order par rukta hai, aur cut uske baad ka "kuch nahi" hatata hai: book nahi badalti. **Seekh: gap ek chhote case se nikalo. `k = 1` ke liye target aakhri order hai, aur `trail` ko uske pehle wale order par khatam hona hai.**

**Galat mod 2: dummy nahi.**

```java
Node lead = head, trail = head;
for (int i = 0; i < k; i++) lead = lead.next;
while (lead.next != null) { ... }
```

Pehle order se `k` ke gap ke saath shuru karna aur aakhri order par rukna bhi `k < n` ke liye `trail` ko target ke aage rakhta hai. Par jab `k = n`, gap `lead` ko end ke paar le jaata hai, `lead` `null` hai, aur `lead.next` `NullPointerException` phenkta hai. Yahi "pehla order cancel karo" wala case hai, aur ye pehle sample me hai. **Seekh: agar head hi hatne wala node ho sakta hai, to dummy se shuru karo.**

**Galat mod 3: purana head lautana.**

```cpp
nxt[trail] = nxt[nxt[trail]];
return head;
```

Aakhri line ke alawa sab sahi hai. Jab `k = n` ho, dummy ka link badla, purane pehle order ka nahi. Purana pehla order ab bhi doosre ki taraf point karta hai, to `head` se print karna **poori** book print karta hai. Aur ek order wali book `empty` ki jagah wahi order print karti hai. **Seekh: jab dummy use karo, jawab hamesha `dummy.next` hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya arrays `n + 2` lambe hain, dummy slot `n + 1` me? Haan.
- Kya kuch bhi chalne se pehle `nxt[dummy] = head` set hai? Haan.
- Kya `lead` aur `trail` dono dummy par shuru hote hain? Haan.
- Kya step 2 tab rukta hai jab `nxt[lead]` `0` ho? Haan.
- Kya cut `nxt[trail] = nxt[nxt[trail]]` hai, aur return `nxt[dummy]`? Haan.
- Kya `0` jawab ke liye `empty` print hota hai? Haan.

[[code-tabs]]

C version dummy slot dhoondhne ke liye `n` leta hai. Baaki versions array ki lambai use karte hain, jo `n + 2` hai, to dummy aakhri slot hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: pehle frames dummy se gap kholte hain, agle dono markers ko chalate hain, aur har book ka aakhri frame cut dikhata hai.

[[visual:cancel-order-dry-run]]

### Time complexity kya hai?

Step 1 `k` moves karta hai aur step 2 `n - k` rounds, to `lead` book par theek ek baar chalta hai, `n` moves, aur `trail` `n - k` moves. Cut ek step hai. To Time complexity har book ke liye `O(n)` hai aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`.

### Space complexity kya hai?

Input arrays ke alawa hum ek dummy slot aur do markers use karte hain. Ye `O(1)` extra space hai.

### Dilchasp observations

- Yahan step 1 me null check nahi chahiye, kyunki `k ≤ n` ka vaada hai. Agar na hota, to pichhli problem ka check (`if lead == 0`) wapas aata, aur `k > n` ka matlab hota "cancel karne ko kuch nahi".
- Dummy wahi trick hai jo beech-delete wali problem me thi: jab do-pointer tareeke ko aise node ke **aage** rukna ho jo head ho sakta hai, to dheeme pointer ko dummy par shuru karo.
- Cut har target ke liye chalta hai: pehla order (dummy ka link badalta hai), aakhri order (naye aakhri order ko `0` milta hai), aur beech me kuch bhi.
- Hataye gaye order ke paas pool me ab bhi uska purana `next` hai. Use koi nahi padhta, to wo nuksaan nahi karta; `new` se bane asli C++ nodes ke saath tum cut ke baad use `delete` karte.
- Do markers ko kabhi `n` jaanna nahi padta. Agar orders phone line par ek-ek karke aate aur sirf ek baar padhe ja sakte, to pehle ginna namumkin hota, par gap phir bhi chalta.
- Interviewers ek pass maangte hain, par do-pass tareeke ka time bhi wahi `O(n)` hai. Asli seekh tay gap rakhna aur rukne ki condition chunna hai, jo cycle ki shuruaat dhoondhte waqt phir aati hai.

### Aam galtiyan

- `k - 1` ya `k + 1` ka gap, target ka padosi hatana.
- `lead` ke aakhri order par hone ki jagah `0` (end ke paar) hone par rukna, jo `trail` ko target par rakhta hai.
- Dummy nahi, to `k = n` crash karta hai ya special case maangta hai.
- `nxt[dummy]` ki jagah `head` lautana.
- Gap se pehle `nxt[dummy] = head` bhool jaana, to `lead` ka pehla move `0` par jaata hai.
- `empty` ki jagah khaali line print karna.

### Brute force ke against testing

List wala brute force stress test ka saathi hai. Har random book ke liye 1 se `n` tak har `k` aazmao. `k = 1` `k - 1` wala gap pakadta hai, `k = n` gaayab dummy aur purane head ka return pakadta hai, aur beech ki values doosri taraf ek se khiska gap pakadti hain. Hamare `anti` tests me `k = n` wali `10^4` chhoti books hain, `k = 1` wali `10^4`, aur andar wale `k` ke saath `5000`.

Kisi bhi stress test se pehle wo sabse chhoti book aazmao jo har case dikha sake: teen orders aur `k = 1, 2, 3`. Haath se ye teen chhoti runs hain, aur expected books likhna aasaan hai: aakhri hatao, beech wala hatao, pehla hatao. Galat gap ya gaayab dummy teen me se ek me fail hota hai.

### Hamare tests kaunse edge cases check karte hain

Ek order (`empty`), lagataar teen ek-order books, do orders `k = 1` aur `k = 2` ke saath, ek hi mili-juli book par `k = n`, `k = 1` aur `k = n - 1`, ulti store hui book, dohraaye amounts, sabse chhote aur sabse bade amounts, aur `k = n` aur `k = 1` ke saath `5 · 10^4` orders ki akeli books.

### Interview follow-ups

- "Kya ho agar `k` `n` se bada ho sakta hai?" Gap kholte waqt `lead` check karo aur jab wo khatam ho jaaye to book bina badle lauta do.
- "End se `k`-va hatao aur uski value lautao." Cut se pehle `nxt[trail]` padho aur naye head ke saath uska amount lautao.
- "List ko `k` se right rotate karo." Wahi gap naya aakhri node dhoondhta hai: uske baad kaato aur purane tail ko purane head se jodo.

**Seekh: end se `k`-va node ek pass me hatane ke liye dono pointers dummy par shuru karo, `k` ka gap kholo, tab ruko jab lead aakhri node par ho, trail ke baad wala node chhodo, aur `dummy.next` lautao.**
