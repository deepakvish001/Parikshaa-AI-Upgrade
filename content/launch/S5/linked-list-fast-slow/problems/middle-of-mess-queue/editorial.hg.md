## Samasya

**`n` students ki ek queue ek chain hai: `h` sabse aage hai aur `next[i]` `i` ke peeche wala student (`0` = koi nahi). Queue ke beech wala student dhoondho, `n` even ho to doosra beech, ek hi baar chal kar aur `O(1)` extra memory ke saath. Us student ka token print karo.**

```text
Input                       Output
2                           70
5 3                         21
14 52 9 33 70
5 4 1 0 2
6 6
21 8 40 17 63 5
3 4 5 1 0 2
```

Pehli queue `3 1 5 2 4` hai, tokens `9 14 70 52 33` ke saath, to beech jagah 3 hai aur token `70`. Doosri queue `6 2 4 1 3 5` hai, tokens `5 8 17 21 40 63` ke saath. Iske do beech jagah 3 aur 4 hain, aur jawab jagah 4 hai: token `21`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me yahan pehla sawaal ye poochna hai: "lambai even ho to kaunsa beech?" Kuch problems pehla chahti hain, kuch doosra. Ye problem saaf kehti hai: **doosra** beech, jo peeche ki taraf hai. Poori samasya ki mushkil isi ek shabd me chhupi hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har queue **links ki ek chain** hai: `h` aage wala student hai, `next[i]` `i` ke peeche wala student, aur `0` ka matlab "koi nahi".
- **Jagah** chain ke saath aage se gini jaati hai, 1 se shuru. Student number `i` sirf ek label hai.
- `n` students ka beech jagah `n / 2 + 1` hai, integer division ke saath. `n = 5` ke liye ye jagah 3 hai. `n = 6` ke liye jagah 4, do beech me se doosra.
- Hum queue par **ek baar** chalte hain aur sirf kuch variables rakhte hain. Queue ki koi copy nahi.
- Hum **token** print karte hain, student number nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int middleNode(const vector<int>& nxt, int head) {
    // two markers start at the front
    // move them along the queue at different speeds
    // return the student the slow one stands on
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links aur aage wala student) aur bahar kya aata hai (ek student number). Caller us number ko `val[...]` se token me badalta hai.

### Input ke baare me sawaal

- Kya queue me ek student ho sakta hai? **Haan.** Tab wahi student beech hai.
- Kya queue me do students ho sakte hain? **Haan.** Do beech jagah 1 aur 2 hain, aur jawab jagah 2 hai, aakhri student.
- Kya queue `1, 2, 3, …` ki tarah store hai? **Hamesha nahi.** Kram chain tay karti hai.
- Kya tokens dohra sakte hain? **Haan.** Fark nahi padta: hum ek student dhoondhte hain, phir uska token print karte hain.
- Kitna bada? **`10^4` queues tak, kul milakar zyada se zyada `5 · 10^4` students.**

### Output ke baare me sawaal

- Kya print karna hai? Har queue ke liye **ek token**, har line me ek.
- Kya do jawab sahi ho sakte hain? **Nahi.** Statement doosra beech tay karta hai, to jawab ek hi student hai.

### Kya store karein

Input pehle se ek **array pool** deta hai: student `i` node `i` hai, `token[i]` uski value aur `nxt[i]` uska `next`, `0` null ki tarah. Ek marker bas pool ka ek index hai. Asli nodes ke saath marker ek pointer ya reference hai, aur `0` `nullptr` ya `null` ban jaata hai. Dono tarah code ek jaisa dikhta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har queue ko token se, queue ke kram me likhte hain, aur jawab ko mark karte hain.

```text
9 14 [70] 52 33           n = 5, place 3
```

**Kyun ye example?** Ye saada odd case hai. Beech theek ek hai: uske pehle do students aur baad me do. Koi bhi samajhdaar tareeka ise sahi karta hai, to ye ek achha pehla check hai, achha test nahi.

```text
5 8 17 [21] 40 63         n = 6, place 4 (not place 3)
```

**Kyun ye example?** Lambai even hai, to do beech hain, `17` aur `21`. Statement doosra chahta hai, `21`. Jo tareeka `17` lautata hai wo har odd test pass karta hai aur yahan fail hota hai. Yahi case problem ka faisla karta hai.

```text
22 [11]                   n = 2, place 2
```

**Kyun ye example?** Ye sabse chhota even case hai. "Beech" **aakhri** student hai. Jo loop aage se do students aage dekhne ki koshish karta hai use yahan dhyaan rakhna padta hai: do jagah aage wala student hai hi nahi.

Haath se chalane ke liye hum pehla sample lenge. Isme ek odd queue aur ek even queue hai, to ye dikhata hai ki loop dono tarah kaise khatam ho sakta hai.

Kuch observations:

- Jawab jagah `n / 2 + 1` par hai. Agar hume `n` pata hota, to hum wahan tak chal lete.
- End tak pahunchne se pehle hume `n` pata nahi. Pehle ginna aur phir dobara chalna do pass hai.
- Jo cheez doosri se dugni tez chalti hai wo utne hi time me dugni doori tay karti hai. Jab tez wala poori queue chal chuka hota hai, dheema aadhi chal chuka hota hai.

### Brute force

Sabse seedha idea queue ko ek list me copy karta hai. `h` se chalo, har token jodo, aur phir jawab index `n / 2` (0-based) wala element hai, jo jagah `n / 2 + 1` hai.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
print(order[len(order) // 2])
```

Hamare examples par index check karo. `n = 5` ke liye index `2` jagah 3 hai. `n = 6` ke liye index `3` jagah 4 hai. `n = 2` ke liye index `1` jagah 2 hai. Teeno mel khaate hain.

Ye sahi hai aur `O(n)` hai, aur chhote tests ke liye yahi hamara **checker** hai. Par ye saare `n` tokens store karta hai. Ek doosra brute force ek walk me `n` ginta hai aur phir doosri walk me aage se `n / 2` kadam chalta hai. Use list nahi chahiye, bas do pass. Is input size ke liye dono theek hain. Chapter jo tareeka sikhata hai wo **ek** pass me **do** variables ke saath karta hai, aur yahi do-speed idea aage cycles dhoondhta hai, jahan ginna namumkin hai kyunki cycle ka koi end nahi.

### Optimal

Aage wale student par do marker rakho: `slow` aur `fast`. Har round me `slow` ek student peeche jaata hai aur `fast` do:

```text
slow = nxt[slow]
fast = nxt[nxt[fast]]
```

`r` rounds ke baad `slow` jagah `1 + r` par hai aur `fast` jagah `1 + 2r` par. Hum tab rukte hain jab `fast` do ki ek aur chhalaang nahi laga sakta.

**`fast` theek kab kood sakta hai?** Chhalaang `nxt[fast]` aur phir `nxt[nxt[fast]]` padhti hai. Asli nodes ke saath ye `fast.next.next` hai. Iske surakshit hone ke liye `fast` khud hona chahiye, aur `fast` ke theek peeche wala student bhi hona chahiye. To loop ye hai:

```python
while fast != 0 and nxt[fast] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
```

Dono checks ka kram maayne rakhta hai. Nodes ke saath `fast != null && fast.next != null` `fast.next` tabhi padhta hai jab `fast` null nahi hai, kyunki `&&` pehle false hisse par ruk jaata hai. Inhe ulta karo aur even queue crash karti hai.

Ab dekhte hain loop kahan rukta hai. Ye tab tak chalta hai jab tak jagah `1 + 2r` aur jagah `2 + 2r` dono hain, yaani jab tak `2 + 2r ≤ n`.

- **Odd `n`, maan lo 5.** Rounds `r = 0` aur `r = 1` ke liye chalte hain (kyunki `2 ≤ 5` aur `4 ≤ 5`). `r = 2` ke liye `6 > 5`, to ye ruk jaata hai. `fast` jagah 5 par khada hai, aakhri student, aur `slow` jagah 3 par. Sahi.
- **Even `n`, maan lo 6.** Rounds `r = 0, 1, 2` ke liye chalte hain. Teesre round ke baad `fast` jagah 7 par hai, jo hai hi nahi, to `fast` `0` hai. `slow` jagah 4 par hai, doosra beech. Sahi.

Aam taur par loop pehle aise `r` par rukta hai jahan `2 + 2r > n`, jo `r = n / 2` hai (integer division). To `slow` jagah `1 + n / 2` par khatam hota hai, theek wahi jagah jo hume chahiye, har `n ≥ 1` ke liye.

```python
def middle_node(nxt, head):
    slow = head
    fast = head
    while fast != 0 and nxt[fast] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    return slow
```

Chalo pehla sample haath se chalate hain. Pehli queue `3 1 5 2 4` hai, to `nxt[3] = 1`, `nxt[1] = 5`, `nxt[5] = 2`, `nxt[2] = 4`, `nxt[4] = 0`.

```text
queue 1: 3 1 5 2 4
round  slow  fast  fast exists?  nxt[fast]  go on?
start  3     3     yes           1          yes
1      1     5     yes           2          yes
2      5     4     yes           0          no   -> middle = 5, token 70
```

Doosri queue `6 2 4 1 3 5` hai.

```text
queue 2: 6 2 4 1 3 5
round  slow  fast  fast exists?  nxt[fast]  go on?
start  6     6     yes           2          yes
1      2     4     yes           1          yes
2      4     3     yes           5          yes
3      1     0     no            -          no   -> middle = 1, token 21
```

Dono mel khaate hain. Odd queue me `fast` aakhri student **par** ruka. Even queue me `fast` end ke **paar** gaya, `0` tak. Dono tarah khatam hona normal hai, aur loop condition dono ko sambhalti hai.

Ab doosre sample ke chhote cases. Ek student: `fast` `1` hai aur `nxt[1] = 0`, to loop kabhi nahi chalta, aur `slow = 1` jawab hai. Do students `2 → 1`: shuru me `slow = fast = 2`; `nxt[2] = 1`, to ek round chalta hai: `slow = 1`, `fast = nxt[1] = 0`. Loop rukta hai, aur `slow = 1`, doosra aur aakhri student, token `11` ke saath. Sahi.

> **Note:** Array pool ek crash chhupa leta hai. Yahan `nxt[0]` ek asli slot hai jisme `0` hai, to jab `nxt[fast] = 0` ho tab `nxt[nxt[fast]]` padhna chupchaap `0` deta hai. Asli nodes ke saath wahi padhna `null.next` hai, jo Java me `NullPointerException` phenkta hai aur C++ me undefined behaviour hai. Phir bhi poori condition likho: aadat hi tum node code tak le jaate ho.

Ye hamesha sahi kyun hai? Har round ki shuruaat me ye sach rakho: **"`slow` jagah `1 + r` par hai aur `fast` jagah `1 + 2r` par, jahan `r` ho chuke rounds ki ginti hai."** Shuru me `r = 0` aur dono jagah 1 par: sach. Ek round `slow` ko ek aur `fast` ko do se aage badhata hai: ab bhi sach. Loop `r = n / 2` par khatam hota hai, jaisa humne dikhaya, to `slow` jagah `n / 2 + 1` par hai.

Ab teen galat mod jo dekhne laayak hain.

**Galat mod 1: doosri loop condition.**

```python
while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
```

Ye lesson ka ek asli loop hai, par ye **pehla** beech dhoondhta hai. Ye poochta hai "kya chhalaang ke baad `fast` ek asli student par utrega?", to even queue par ek round pehle ruk jaata hai. Doosri queue par ye student `4` par `slow` ke saath rukta hai aur `17` print karta hai. Odd queues par ye wahi jawab deta hai, to odd lambai ke ek jaldi wale test me pass ho sakta hai. **Seekh: even lambai par loop condition beech chunti hai. Loop par bharosa karne se pehle use `n = 2` aur `n = 4` par chalao.**

**Galat mod 2: sirf `fast.next` check karna.**

```java
while (fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
}
```

Odd queue par `fast` aakhri student par utarta hai aur rukta hai. Even queue par aakhri chhalaang `fast` ko end ke paar le jaati hai, to `fast` `null` hai, aur agla test `fast.next` exception phenkta hai. **Seekh: do ki chhalaang se pehle `fast` aur `fast.next` dono hone chahiye, aur `fast` pehle check hota hai.**

**Galat mod 3: numbers ka beech.** `val[n / 2 + 1]` print karna student number `n / 2 + 1` ka token deta hai. Jab queue sanyog se `1, 2, …, n` ki tarah store ho, tab wahi sahi student hai, to ye bug kram me likhe test se bach nikalta hai. Pehle sample par student `3` (`1 … 5` ke beech ka number) token `9` rakhta hai, jo queue ka **sabse aage** wala hai. **Seekh: linked list me node ka number uski jagah ke baare me kuch nahi batata. Jagahein chalne se aati hain.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `slow` aur `fast` dono `head` par shuru hote hain? Haan.
- Kya loop `nxt[fast]` se pehle `fast` check karta hai? Haan.
- Kya har round `slow` ko ek baar aur `fast` ko do baar chalata hai? Haan.
- Kya return value ek **student** hai, aur caller uska `val[...]` print karta hai? Haan.
- Kya pool ka size `n + 1` hai, slot 0 null student ki tarah? Haan.

[[code-tabs]]

Paanchon versions poora input padhte hain, har queue ke liye ek pool rakhte hain, aur output ek string me banate hain. Dekho function kitna chhota hai. Asli kaam loop condition chunne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har frame dono markers ka ek round hai, aur har queue ka aakhri frame dikhata hai ki `slow` kahan ruka.

[[visual:mess-middle-dry-run]]

### Time complexity kya hai?

Har round `fast` ko do students aage le jaata hai, aur `fast` kabhi end ke paar nahi chalta, to zyada se zyada `n / 2` rounds hain, har ek me constant kaam. To Time complexity har queue ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4` students. Input padhna bhi `O(sum of n)` hai, aur wahi sabse dheema hissa hai.

### Space complexity kya hai?

Input arrays ke alawa hum do variables rakhte hain, `slow` aur `fast`. Ye `O(1)` extra space hai. List wale brute force ko `O(n)` chahiye tha.

### Dilchasp observations

- Do-pass tareeka (gino, phir `n / 2` chalo) aur ek-pass tareeka dono lagbhag `1.5 n` links padhte hain. Fast-slow tareeka big-O me tez nahi hai. Iski keemat ye hai ki ise **ek** pass chahiye, aur yahi do speeds cycle pakadti hain, jahan ginti kabhi khatam nahi hoti.
- Do beech ke beech sirf loop condition badalti hai. `fast != null && fast.next != null` doosra beech deti hai; `fast.next != null && fast.next.next != null` pehla deti hai, aur use list khaali nahi honi chahiye.
- Pehla beech paane ka ek aur tareeka: `fast` ko ek student aage, `nxt[head]` par shuru karo, aur wahi condition rakho. Ise `n = 4` par aazmao.
- Odd queue par `fast` aakhri student **par** khatam hota hai; even queue par null par. To loop ke baad `fast == 0` muft me batata hai ki lambai even thi.
- `1 … n` ka beech aur queue ka beech tabhi ek hi student hain jab queue kram me store ho. Hamare tests kai queues ulti aur mili-juli store karte hain.
- C++ me asli nodes ke saath loop aksar `while (fast && fast->next)` likha jaata hai. Null pointer `false` ban jaata hai, to ye wahi do checks usi kram me hain. Java me `!= null` poora likhte ho, aur Python me `while fast and fast.next` waise hi padha jaata hai.

### Aam galtiyan

- Jab problem doosra beech chahti ho tab pehle beech wala loop use karna, ya ulta.
- Sirf `fast.next` check karna, to asli nodes ke saath even queue crash karti hai.
- `fast` se pehle `fast.next` check karna, jo `fast` null hote hi crash karta hai.
- `fast` ko do alag checks ke saath do kadam chalana par pehla kadam null par utarne par rukna bhool jaana.
- Student number (pool index) ko jagah maan lena.
- Token ki jagah student number print karna.

### Brute force ke against testing

List wala brute force stress test ka perfect saathi hai. Bahut saari chhoti queues banao, aadhi even, student numbers mile-jule. Pehle-beech wale bug ko even lambai chahiye; "sirf `fast.next`" wale bug ko even lambai aur asli nodes chahiye; "numbers ka beech" wale bug ko mili-juli queue chahiye. Lambai 1 se 6 khatam hone ki har shakal cover karti hai.

Jo stress test sirf odd lambai banata hai wo teeno galat programs pass kar dega. Testing ke liye bhi is problem ki yahi badi seekh hai: jab jawab ki do shakal ho (yahan odd aur even), to pakka karo ki tumhare random tests dono banayein, aur har shakal ka sabse chhota example haath se dekho.

### Hamare tests kaunse edge cases check karte hain

Ek student, do students (jawab aakhri hai), ulte store hue teen students, ek input me lambai 1 se 6 tak ki queues, kram me aur ulti store hui queues, dohraaye tokens, sabse chhote aur sabse bade tokens, lambai 2 ya 4 ki `10^4` queues, aur `49999` aur `5 · 10^4` students ki akeli queues.

### Interview follow-ups

- "Iski jagah pehla beech lautao." Condition ko `fast.next != null && fast.next.next != null` karo, ya `fast` ko `head.next` par shuru karo.
- "Beech wala node delete karo." Tumhe beech se **pehle** wala node chahiye; `slow` ko head ke aage ek dummy node par shuru karo. Agli problem theek yahi karti hai.
- "List ko do hisson me baanto." `slow` ko pehle hisse ke end par roko aur wahan kaato.
- "Kya list palindrome hai, `O(1)` extra space me?" Beech dhoondho, doosra hissa ulta karo, compare karo. Ulta karna agla chapter hai.

**Seekh: speed ek aur do wale do marker dheeme wale ko beech par rakhte hain jab tez wale ke liye list khatam hoti hai; loop condition tay karti hai kaunsa beech, aur `fast` ko `fast.next` se pehle check karna hai.**
