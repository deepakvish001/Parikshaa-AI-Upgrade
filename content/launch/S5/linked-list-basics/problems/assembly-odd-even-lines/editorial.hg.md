## Samasya

**`n` students ki ek line ek chain hai: `h` sabse aage hai aur `next[i]` `i` ke peeche wala student (`0` = koi nahi). Ise aise relink karo ki jagah 1, 3, 5, … wale students pehle aayein aur jagah 2, 4, 6, … wale unke baad, har group apne purane kram me, `O(1)` extra memory ke saath. Naye kram me roll numbers print karo.**

```text
Input                       Output
1                           27 50 31 45 12 8 19
7 4
31 12 45 27 8 19 50
6 7 0 2 1 3 5
```

Line `4 2 7 5 1 6 3` hai, roll numbers `27 12 50 8 31 19 45` ke saath. Jagah 1, 3, 5 aur 7 par `27 50 31 45` hain, aur jagah 2, 4 aur 6 par `12 8 19`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me yahan pehla sawaal hai "odd kis hisaab se?" Line me jagah se, node ke number se, ya uske andar ki value se? Jawab hai **jagah**, aur hamare do galat solutions ne baaki do chune.

Chalo statement ko uske **key hisson** me todte hain:

- Har line **links ki ek chain** hai: `h` aage wala student hai, `next[i]` `i` ke peeche wala student.
- **Jagah** chain ke saath aage se gini jaati hai, 1 se shuru. Student number `i` sirf ek label hai.
- Nayi line hai: har odd jagah, kram me, phir har even jagah, kram me.
- Hume **relink** karna hai, copy nahi: sirf `next` links badalte hain, aur extra memory `O(1)` hai.
- Hum **roll numbers** print karte hain, student numbers nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int regroup(vector<int>& nxt, int head) {
    // walk the chain once, counting places
    // send each student to the odd group or the even group
    // join the two groups; return the new front
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links aur aage wala student) aur bahar kya aata hai (naya aage wala student). Naya kram `nxt` ke andar rehta hai.

### Input ke baare me sawaal

- Kya line me ek student ho sakta hai? **Haan.** Tab kuch nahi badalta.
- Kya line me do students ho sakte hain? **Haan.** Jagah 1 pehle se pehli hai aur jagah 2 pehle se doosri, to kuch nahi badalta.
- Kya line `1, 2, 3, …` ke kram me hai? **Hamesha nahi.** Kram chain tay karti hai.
- Kya roll numbers dohra sakte hain? **Haan.** Fark nahi padta: hum students hilate hain, numbers nahi.
- Kya aage wala student kabhi badalta hai? **Nahi.** Jagah 1 odd hai, to wo aage hi rehta hai.
- Kitna bada? **`10^4` lines tak, kul milakar zyada se zyada `5 · 10^4` students.**

### Output ke baare me sawaal

- Kya print karna hai? **Roll numbers**, naye kram me, har input line ke liye ek line.
- Kya do outputs sahi ho sakte hain? **Nahi.** Har group apna kram rakhta hai, to jawab tay hai.

> **Note:** Niyam "har group ke andar purana kram rakho" hi ise list ki samasya banata hai. Agar kram se fark na padta, to kai swaps chal jaate. Kram rakhne ka matlab hai ki hume har group ke end me **jodna** padega, aur `O(1)` me end me jodne ke liye ek **tail pointer** chahiye.

### Kya store karein

Input pehle se ek **array pool** deta hai: student `i` node `i` hai, `roll[i]` uski value aur `nxt[i]` uska `next`, `0` null ki tarah. Hume do extra nodes chahiye honge: odd group ke liye ek dummy front aur even group ke liye ek dummy front. Pool me inki keemat do khaali slots hai, `n + 1` aur `n + 2`. Asli nodes ke saath ye do `Node` objects hain jinki values se fark nahi padta.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har line ko roll number se, line ke kram me likhte hain.

```text
10 20 30 40          ->  10 30 | 20 40
```

**Kyun ye example?** Ye even lambai wala saada case hai. Odd group `30` par khatam hota hai, aur even group `40` par, jo purana aakhri student bhi hai. Uska `next` pehle se `0` hai.

```text
1 2 3 4 5            ->  1 3 5 | 2 4
```

**Kyun ye example?** Lambai odd hai, to purana aakhri student `5` **odd** group me jaata hai. Even group ab `4` par khatam hota hai, aur purani line me `4` `5` ki taraf point karta tha. Agar koi wo link na badle, to nayi line `… 2 4 5 2 4 5 …` hamesha chalti rehti hai.

```text
60 50 40 30 20 10    ->  60 40 20 | 50 30 10
```

**Kyun ye example?** Ye line students `6 5 4 3 2 1` ki tarah store hai. Student `6` jagah 1 par hai. Jo code "odd" tay karne ke liye student number (ya roll number) dekhta hai wo ise galat karta hai, jabki jagah ke hisaab se kram saaf hai.

Haath se chalane ke liye hum pehla sample lenge. Saat students odd lambai dete hain (to cut maayne rakhta hai), aur student numbers mile-jule hain (to jagahein aur numbers mel nahi khaate).

Kuch observations:

- Har student theek ek group me jaata hai, jo ek counter tay karta hai jo chalte hue 1, 2, 3, … badhta hai.
- Group ke andar kram wahi rehta hai jo chalne ka hai. To har student apne group ke **end** me judta hai.
- `O(1)` me end me jodne ke liye group ke abhi ke aakhri student ka pointer chahiye: ek **tail**.
- Jab chalna khatam ho, even group ko `0` par khatam hona chahiye, aur odd group ko even group me le jaana chahiye.

### Brute force

Sabse seedha idea kuch relink nahi karta. Line par chalo, roll numbers ek list me daalo, phir pehle odd jagahein aur phir even jagahein print karo.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
print(" ".join(map(str, order[0::2] + order[1::2])))
```

`order[0::2]` jagah 1, 3, 5, … hai (indices 0, 2, 4, …) aur `order[1::2]` jagah 2, 4, 6, …. Ye sahi hai aur `O(n)` hai, aur chhote tests ke liye hamara **checker** hai. Par ye poori line nayi memory me copy karta hai. Kaam ye maangta hai ki line khud badle, `O(1)` extra space ke saath, jaise asli list code us list ko badalta hai jise doosra code abhi bhi pakde hue hai.

Ek dheema in-place idea ye hai ki har even jagah wale student ko line se nikalo aur end me daalo, ek-ek karke. Har baar end dhoondhne me ek walk lagti hai, to ye `O(n^2)` hai. Tail pointer ke saath ye phir tez ho jaata hai, par hisaab-kitaab me galti aasaan hai. Neeche wala do-group idea zyada saral hai aur utna hi tez.

### Optimal

Chalo purani line par chalte hue do nayi chhoti lines banate hain. Har chhoti line ke paas ek **dummy front** aur ek **tail** hai:

- `odd_dummy` (slot `n + 1`) aur `odd_tail`, jo `odd_dummy` par shuru hota hai;
- `even_dummy` (slot `n + 2`) aur `even_tail`, jo `even_dummy` par shuru hota hai.

Student `cur` ko odd line me jodna do steps hai: purani tail ko usse jodo, phir tail ko us par le aao.

```text
before:   odd_dummy -> [4] -> [7]              odd_tail = 7
append 1: odd_dummy -> [4] -> [7] -> [1]       nxt[7] = 1, odd_tail = 1
```

Dummy ki wajah se group ke **pehle** student ke liye koi khaas case nahi chahiye: khaali group ki tail dummy par hai, aur `nxt[dummy] = cur` `cur` ko pehla sadasya bana deta hai.

Chalne me ek chhota khatra hai. Hum links par chalte hue unhe badal rahe hain. Dekho hum kya badalte hain: `nxt[odd_tail]` ya `nxt[even_tail]`. Wo tails aise students hain jinke paas se hum **pehle hi guzar chuke** hain. Hum `nxt[cur]` ko padhne se pehle kabhi nahi badalte, to `cur = nxt[cur]` abhi bhi purani line follow karta hai. Isi wajah se chalna surakshit hai.

Jab chalna khatam ho, do links kaam poora karte hain:

```python
nxt[even_tail] = 0                 # cut: the even line ends here
nxt[odd_tail] = nxt[even_dummy]    # join: odd line -> first even student
```

Aur jawab hai `nxt[odd_dummy]`, pehla odd student, jo hamesha purana aage wala student hai.

```python
def regroup(nxt, head):
    n = len(nxt) - 3
    odd_dummy, even_dummy = n + 1, n + 2
    odd_tail, even_tail = odd_dummy, even_dummy
    cur = head
    pos = 1
    while cur != 0:
        if pos % 2 == 1:
            nxt[odd_tail] = cur
            odd_tail = cur
        else:
            nxt[even_tail] = cur
            even_tail = cur
        cur = nxt[cur]
        pos += 1
    nxt[even_tail] = 0
    nxt[odd_tail] = nxt[even_dummy]
    return nxt[odd_dummy]
```

Chalo pehla sample haath se chalaate hain. Line `4 2 7 5 1 6 3` hai, odd dummy slot 8 hai aur even dummy slot 9.

```text
pos  cur  roll  group  odd_tail  even_tail  odd line   even line
1    4    27    odd    4         9          4          -
2    2    12    even   4         2          4          2
3    7    50    odd    7         2          4 7        2
4    5    8     even   7         5          4 7        2 5
5    1    31    odd    1         5          4 7 1      2 5
6    6    19    even   1         6          4 7 1      2 5 6
7    3    45    odd    3         6          4 7 1 3    2 5 6
```

Chalne ke baad `nxt[6]` abhi bhi `3` hai: purani line me student `6` student `3` ke aage khada tha. Cut `nxt[6] = 0` set karta hai. Phir join `nxt[3] = nxt[9] = 2` set karta hai. Nayi line `4 7 1 3 2 5 6` hai, aur uske roll numbers `27 50 31 45 12 8 19`. Mel khaata hai.

Ab dekhte hain cut ke **bina** kya hota hai. Nayi line `4 7 1 3 2 5 6` chalti, phir dobara `nxt[6] = 3`, phir `2 5 6 3 2 5 6 …` bina ant ke. Jo bhi loop "jab tak next 0 na ho" print karta hai, wo kabhi nahi rukta. Even lambai wale case me aakhri even student purana aakhri student hai, jiska `next` pehle se `0` hai, to bug chhup jaata hai. Isi wajah se hamara ek test teen students ki line hai, aur `anti` test me odd lambai ki `10^4` chhoti lines hain.

Aur doosra sample: ek student `7`. Chalna use odd line me daalta hai; even line khaali rehti hai, to `even_tail` even dummy hai. Cut `nxt[even_dummy] = 0` set karta hai, join `nxt[1] = nxt[even_dummy] = 0` set karta hai, aur jawab bas `7` hai. Khaali group ko bhi koi khaas case nahi chahiye.

> **Note:** "Do dummies aur do tails, phir cut aur join" ek pattern hai jo tumhe phir milega: kisi niyam (odd/even, chhota/bada, accha/bura) se list ko baantna aur kram rakhna. Cut wo step hai jise log bhool jaate hain, kyunki aadhe cases me uski zaroorat hi nahi padti.

Ye hamesha sahi kyun hai? Loop ke har round ke baad ye sach rakho: **"`odd_dummy` se `odd_tail` tak ki odd line ab tak dekhi gayi odd jagahon ke students rakhti hai, kram me; even line ab tak ki even jagahein rakhti hai, kram me; aur `cur` purani line ka agla student hai."** Shuru me dono lines khaali hain aur `cur` aage wala student hai: sach. Har round `cur` ko sahi line me jodta hai aur `cur` ko purane links ke saath aage badhata hai, jinhe humne nahi chhua: ab bhi sach. End me har student kisi ek line me hai, to cut aur join theek jawab banate hain.

Ab teen galat mod jo dekhne laayak hain.

**Galat mod 1: cut bhool jaana.**

```java
oddTail.next = evenDummy.next;    // join, but evenTail.next was never cleared
return oddDummy.next;
```

Jab `n` odd hai, nateeja ek loop hai, aur print tab tak badhta hai jab tak program ka time ya memory khatam na ho. **Seekh: jab purane nodes se list banao, aakhri node apna purana `next` rakhta hai. Nayi tail ka `next` hamesha khud null karo.**

**Galat mod 2: node number se odd.** `if (cur % 2 == 1)` likhna student ka number dekhta hai, jagah nahi. Jab line `1, 2, 3, …` ki tarah store ho, ye sanyog se chal jaata hai, aur isi wajah se ye jaldi ke test me bach jaata hai. Sample (`4 2 7 5 1 6 3`) par ye `7, 5, 1, 3` ko pehle rakhta hai. **Seekh: linked list me pool me node ka index list me uski position ke baare me kuch nahi batata. Chalte hue positions gino.**

**Galat mod 3: jagah 0 se.** Hum me se kai log aadat se 0 se ginte hain: `pos = 0`. Tab aage wala student "even" ho jaata hai, aur dono group ulte nikalte hain: `12 8 19 27 50 31 45`. **Seekh: jab statement "jagah 1" kahe, to jaancho ki tumhara counter pehle node ko kaun sa number deta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya arrays `n` se teen slot lambe hain (slot 0 khaali, aur do dummies)? Haan, size `n + 3`.
- Kya dono tails apne dummies par shuru hoti hain? Haan.
- Kya hum `nxt[cur]` jodne ke baad hi padhte hain, aur kya jodna sirf ek tail ka link badalta hai? Haan.
- Kya `pos` 1 se shuru hota hai? Haan.
- Loop ke baad, kya hum lautane se **pehle** even tail kaatte hain? Haan, `nxt[even_tail] = 0`.
- Kya jawab `nxt[odd_dummy]` hai? Haan.

[[code-tabs]]

C version chalne se pehle dono dummy slots ko khud bhi `0` set karta hai, taaki wo is par nirbhar na rahe ki arrays kaise bane. Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain: har frame ek student ko ek group me bhejta hai, aur aakhri frame kaatta aur jodta hai.

[[visual:assembly-dry-run]]

### Time complexity kya hai?

Loop har student par ek baar jaata hai aur uske liye tay maatra me kaam karta hai: ek link badlaav aur ek tail ka hilna. Cut aur join do aur steps hain. To time complexity har line ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`. Print karna `n` steps ki ek aur walk hai.

### Space complexity kya hai?

Input arrays ke alawa hum do dummy slots aur kuch variables (`cur`, `pos` aur dono tails) use karte hain. Ye `O(1)` extra space hai. Brute force ko saare `n` roll numbers ki ek list chahiye thi.

### Dilchasp observations

- Line ka aage wala hissa kabhi nahi badalta, kyunki jagah 1 odd hai. Function phir bhi `nxt[odd_dummy]` lautata hai, jo ise doosre "list baanto" code jaisa hi rakhta hai.
- Even group ka aakhri student ya to purana aakhri student hai (even `n`) ya usse theek pehle wala (odd `n`). Sirf doosre case me uska purana `next` `0` nahi hai.
- Asli nodes ke saath code waisa hi padhta hai: `oddTail.next = cur; oddTail = cur;`. Dummies do local `Node` objects hain, aur C++ me wo stack par reh sakte hain, to kuch free nahi karna padta.
- Ek mashhoor chhota loop bhi hai jo `odd` aur `even` rakhta hai aur unhe ek-doosre ke upar se koodaata hai: `odd.next = even.next; odd = odd.next; even.next = odd.next; even = even.next;`. Use counter ya dummy nahi chahiye, par loop se **pehle** `evenHead` bacha kar rakhna padta hai aur dhyaan se null checks. Do-tails wala version kuch lines lamba hai, aur galat karna kahin zyada mushkil.
- Ye array ko do groups me stable partition karne jaisa hi idea hai, par list par isse extra array nahi chahiye, kyunki node hilana bas link badalna hai.

### Aam galtiyan

- Even tail na kaatna, to odd lambai ki line loop ban jaati hai.
- "Odd" ko jagah ki jagah student number ya roll number se tay karna.
- Jagah ka counter 0 se shuru karna.
- `nxt[cur]` ko badalne ke baad padhna (tails ke saath ye nahi hota, par agar pehle `cur` ko hi relink karne ki koshish karo to hota hai).
- Aise tareeke me `head` lautana jahan aage wala badal sakta ho; yahan nahi badalta, par dummy ka next lautana hi rakhne laayak aadat hai.
- Bhool jaana ki group khaali ho sakta hai (ek student): dummies ise sambhal lete hain.

### Brute force se milaan

Slicing wala brute force stress test ka perfect saathi hai. Bahut saari chhoti lines banao, unme se aadhi odd lambai ki, student numbers mile-jule. "Cut nahi" wale bug ko odd lambai chahiye, "student number" wale bug ko mili-juli line, aur "0 se ginna" wala bug do ya zyada students ki kisi bhi line par dikhta hai. Run par ek time limit bhi lagao, taaki loop me phansa galat program tumhari stress script ko latkaane ki jagah jaldi fail ho.

### Hamare tests kin edge cases ko jaanchte hain

Ek student, do students, teen students (sabse chhota loop), kram me aur ulte kram me store hui lines, dohraaye gaye roll numbers, sabse chhote aur sabse bade roll numbers, ek input me `10^4` chhoti odd lines, aur `49999` aur `5 · 10^4` students ki akeli lines.

### Interview follow-ups

- "Dummies ke bina karo." Upar wala koodne wala loop use karo; pehle `evenHead = head.next` bachao aur jab `even` ya `even.next` null ho to ruko.
- "Value se group banao: pehle odd roll numbers." Wahi do-tail code chalta hai; sirf loop ke andar ka test badalta hai, `pos % 2` se `val % 2`.
- "Jagah mod 3 se teen groups me baanto." Teen dummies aur teen tails, phir aakhri group kaato aur teeno ko kram se jodo.

**Seekh: kram rakhte hue list baantne ke liye har node ko uske group ki tail par jodo, phir aakhri tail kaato aur groups jodo; naye aakhri node ka purana `next` hi wo bug hai jo hone ka intezaar kar raha hai.**
