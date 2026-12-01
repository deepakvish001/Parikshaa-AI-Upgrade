## Samasya

**`n` answer copies ka ek dher ek chain hai: `h` sabse upar hai aur `next[i]` `i` ke neeche wali copy (`0` = koi nahi). Ise aise relink karo ki `x` se kam marks wali har copy pehle aaye aur baaki saari copies baad me, har group apne purane kram me, `O(1)` extra memory ke saath. Naye dher ke copy numbers upar se print karo.**

```text
Input                       Output
1                           3 7 5 6 1 2 4
7 6 40
40 71 32 60 39 55 18
7 4 1 5 0 3 2
```

Copy 6 se dher `6 3 1 7 2 4 5` hai, aur uske saath marks `55 32 40 18 71 60 39`. Copies `3`, `7` aur `5` 40 se kam hain, to wo upar jaati hain; copy `1` ke theek 40 hain aur wo doosre group me rehti hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code se pehle do baatein poochho: "`x` ke barabar value kahan jaati hai?" aur "Kya har group ko apna kram rakhna hai?" Yahan jawab hain "doosre group me" aur "haan". Doosra jawab arrays se jaana-pehchaana jaldi wala swap partition rad kar deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har dher **links ki ek chain** hai: `h` upar wali copy hai, `next[i]` `i` ke neeche wali copy.
- Copy pehle group me hai agar uske marks `x` se **sakht kam** hain. Theek `x` kam **nahi** hai.
- Dono group apna **purana kram** rakhte hain. Ise **stable** partition kehte hain.
- Hum **relink** karte hain: sirf `next` links badalte hain, aur extra memory `O(1)` hai.
- **Upar wali copy badal sakti hai.** Agar purana top `x` se kam nahi par uske neeche ki koi copy hai, to wo copy naya top banti hai.
- Hum **copy numbers** print karte hain, taaki har group ke andar ka kram output me dikhe.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int partitionCopies(const vector<int>& marks, vector<int>& nxt, int head, int x) {
    // walk the pile once; send each copy to the low pile or the high pile
    // join the two piles; return the new top
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (marks, links, upar wali copy aur `x`) aur bahar kya aata hai (nayi upar wali copy). Naya kram `nxt` ke andar rehta hai. C++ me naam `partitionCopies` hai, `partition` nahi, kyunki `std::partition` maujood hai aur `using namespace std` use chun sakta hai.

### Input ke baare me sawaal

- Kya dher me ek copy ho sakti hai? **Haan.** Tab kuch nahi badalta.
- Kya har copy `x` se kam ho sakti hai? **Haan**, jaise `x = 101` ke saath. Tab kuch nahi badalta.
- Kya koi copy `x` se kam na ho, aisa ho sakta hai? **Haan**, jaise `x = 0` ke saath. Tab bhi kuch nahi badalta.
- Kya kai copies ke theek `x` marks ho sakte hain? **Haan.** Wo sab doosre group me jaati hain.
- Kya copy numbers dher ke saath `1, 2, 3, …` hain? **Nahi.** Kram sirf chain deti hai.
- Kitna bada? **`10^4` dher tak, kul milakar zyada se zyada `5 · 10^4` copies.**

### Output ke baare me sawaal

- Kya print karna hai? **Copy numbers**, marks nahi, naye top se.
- Kya do outputs sahi ho sakte hain? **Nahi.** Dono group apna kram rakhte hain, to jawab tay hai.

> **Note:** Upar "kuch nahi badalta" teen baar aaya, aur har ek ek test hai: ek copy, har copy low, koi copy low nahi. Sahi partition ko teeno bina kisi khaas `if` ke sambhalne chahiye.

### Kya store karein

Input ek **array pool** hai: copy `i` node `i` hai, `marks[i]` uski value aur `nxt[i]` uska `next`, `0` null ki tarah. Hum do khaali slots me do dummy tops jodte hain: low dher ke liye `n + 1` aur high dher ke liye `n + 2`. Asli nodes ke saath ye do `Node` objects hain jinki values se fark nahi padta.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har dher ko marks se likhte hain, upar se, `x = 50` ke saath.

```text
10 90 20 80        ->  10 20 | 90 80
```

**Kyun ye example?** Low aur high copies baari-baari aati hain. Har group apna kram rakhta hai: `10` `20` se pehle, aur `90` `80` se pehle. Sort karna hume nahi chahiye; `90` `80` se pehle hi rehta hai.

```text
90 80 70 10        ->  10 | 90 80 70
```

**Kyun ye example?** Sirf neeche wali copy low hai, to wo naya **top** banti hai. Purana top `90` neeche khisak jaata hai. Jo code purane top ko hi jawab rakhta hai wo sirf `90 80 70` print karta hai, aur copy `10` kho jaati hai.

```text
70 80 10           ->  10 | 70 80
```

**Kyun ye example?** Aakhri copy low hai. High dher `80` par khatam hota hai, aur purane dher me `80` `10` ki taraf point karta tha. Agar hum wo link saaf kiye bina dher jodein, to nateeja `10 70 80 10 70 80 …` hai, ek loop.

Haath se chalane ke liye hum pehla sample lenge. Uski upar wali copy high hai (to top badalta hai), usme theek `x` marks wali ek copy hai (barabari), aur uski aakhri copy low hai (to cut maayne rakhta hai).

Kuch observations:

- Har copy theek ek group ki hai, jo ek comparison tay karta hai: `marks < x`.
- Har group chalne ka kram rakhta hai, to har copy apne group ke **end** me judti hai. `O(1)` append ke liye har group ka ek **tail** pointer chahiye.
- Group khaali ho sakta hai. Har group ka dummy top hone se khaali group ko koi khaas case nahi chahiye.
- End me high dher ko `0` par khatam hona chahiye, aur low dher ko high dher me le jaana chahiye.

### Brute force

Sabse seedha idea copy numbers ko do Python lists me copy karta hai aur unhe ek ke baad ek print karta hai.

```python
low, high = [], []
cur = head
while cur != 0:
    (low if marks[cur] < x else high).append(cur)
    cur = nxt[cur]
print(" ".join(map(str, low + high)))
```

Ye sahi hai aur `O(n)` hai, aur hamare chhote tests ka **checker** hai. Par ye do nayi lists banata hai. Kaam chahta hai ki dher khud dobara jame, `O(1)` extra memory ke saath, kyunki asli program me doosra code nodes pakde ho sakta hai.

Quick sort wale array partition ka kya? Wo dono siron se values swap karta hai, jo tez hai par **stable nahi**: har group ke andar ka kram mil-jul jaata hai. List par use peeche bhi chalna padta, jo singly linked list nahi kar sakti. To wo idea yahan bilkul fit nahi baithta.

### Optimal

Purane dher par chalte hue hum do chhote dher banate hain: **low** dher (`x` se kam marks) aur **high** dher (baaki). Har ek ke paas ek dummy top aur ek tail hai:

- `low_dummy` (slot `n + 1`) aur `low_tail`, jo `low_dummy` par shuru hota hai;
- `high_dummy` (slot `n + 2`) aur `high_tail`, jo `high_dummy` par shuru hota hai.

Copy `cur` ko dher me jodne ke liye: purani tail ko `cur` se jodo, phir tail ko `cur` par le aao. Ye raha low dher badhta hua:

```text
low_dummy -> [3]                      low_tail = 3
low_dummy -> [3] -> [7]               nxt[3] = 7, low_tail = 7
```

Dekho hum kya badalte hain: `nxt[low_tail]` ya `nxt[high_tail]`, ek aisi copy ka link jiske paas se hum **pehle hi guzar chuke**. Hum `nxt[cur]` ko padhne se pehle kabhi nahi badalte, to `cur = nxt[cur]` abhi bhi purana dher follow karta hai. Chalna aur relink ek saath karna surakshit hai.

Jab chalna khatam ho, do links kaam poora karte hain:

```python
nxt[high_tail] = 0                  # cut: the high pile ends here
nxt[low_tail] = nxt[high_dummy]     # join: low pile -> first high copy
```

Naya top `nxt[low_dummy]` hai. Agar low dher khaali hai, to `low_tail` abhi bhi low dummy hai, to join `nxt[low_dummy]` ko pehli high copy bana deta hai: top purana top hi hai, jaisa hona chahiye.

```python
def partition_copies(marks, nxt, head, x):
    n = len(nxt) - 3
    low_dummy, high_dummy = n + 1, n + 2
    low_tail, high_tail = low_dummy, high_dummy
    cur = head
    while cur != 0:
        if marks[cur] < x:
            nxt[low_tail] = cur
            low_tail = cur
        else:
            nxt[high_tail] = cur
            high_tail = cur
        cur = nxt[cur]
    nxt[high_tail] = 0
    nxt[low_tail] = nxt[high_dummy]
    return nxt[low_dummy]
```

Chalo pehla sample haath se chalaate hain. Dher `6 3 1 7 2 4 5` hai, `x = 40`, low dummy slot 8 hai aur high dummy slot 9.

```text
cur  marks  pile   low_tail  high_tail  low pile   high pile
6    55     high   8         6          -          6
3    32     low    3         6          3          6
1    40     high   3         1          3          6 1
7    18     low    7         1          3 7        6 1
2    71     high   7         2          3 7        6 1 2
4    60     high   7         4          3 7        6 1 2 4
5    39     low    5         4          3 7 5      6 1 2 4
```

Chalne ke baad `nxt[4]` abhi bhi `5` hai, purane dher se. Cut `nxt[4] = 0` set karta hai. Join `nxt[5] = nxt[9] = 6` set karta hai. Function `nxt[8] = 3` lautata hai, aur copy 3 se walk `3 7 5 6 1 2 4` print karti hai. Mel khaata hai.

Is run ki teen baatein zor se kehne laayak hain. Copy `1` ke theek `40` marks hain, aur `40 < 40` jhooth hai, to wo high dher me gayi. Jawab copy `3` se shuru hota hai, purane top `6` se nahi. Aur cut zaroori tha: uske bina `4` `5` ki taraf point karta, aur `5` ab `6` ki taraf karta hai, to dher `6 1 2 4 5 6 1 2 4 5 …` hamesha ghoomta rehta.

Ab doosra sample. `x = 0` ke saath kuch bhi `x` se kam nahi: low dher khaali rehta hai, join `nxt[low_dummy] = nxt[high_dummy]` set karta hai, aur dher `2 1 3` bina badle wapas aata hai. `x = 101` ke saath sab kuch low hai: high dher khaali hai, cut `nxt[high_dummy] = 0` set karta hai, join aakhri low copy ka link `0` karta hai, aur `1 2` bina badle wapas aata hai. Wahi code dono kono ko sambhalta hai. Us sample ka teesra dher `4 3 2 1` hai, marks `49 50 49 50` aur `x = 50` ke saath. Copies `4` aur `2` ke `49` hain aur wo low jaati hain; copies `3` aur `1` ke theek `50` hain aur wo high jaati hain. High tail copy `1` hai, purani aakhri copy, to wahan cut kuch nahi badalta, aur jawab `4 2 3 1` hai.

> **Note:** Ye samasya aur "pehle odd jagahein" ek hi dhaancha hain: do dummies, do tails, cut, join. Sirf loop ke andar ka test badalta hai. Jab tumhe koi naya "niyam se baanto, kram rakho" kaam mile, is dhaanche se shuru karo aur ek line badlo.

Ye hamesha sahi kyun hai? Har round ke baad ye sach rakho: **"low dher ab tak dekhi low copies rakhta hai, kram me; high dher ab tak dekhi high copies rakhta hai, kram me; `cur` purane dher ki agli copy hai."** Shuru me dono dher khaali hain aur `cur` top hai: sach. Har round `cur` ko sahi dher ke end me rakhta hai aur `cur` ko un purane links ke saath badhata hai jinhe humne nahi badla: ab bhi sach. End me cut high dher ko theek se khatam karta hai, aur join low dher ko pehle rakhta hai. Yahi theek jawab hai.

Ab teen galat mod jo dekhne laayak hain.

**Galat mod 1: cut bhool jaana.**

```java
lowTail.next = highDummy.next;   // join, but highTail.next still has its old value
return lowDummy.next;
```

Jab koi low copy aakhri high copy ke baad aati hai, high tail abhi bhi dher ke andar wapas point karti hai, aur nateeja ek loop hai. Print karne wala loop kabhi `null` tak nahi pahunchta aur time ya memory ke liye roke jaane tak chalta hai. **Seekh: dobara bani list ka aakhri node apna purana `next` rakhta hai. Use khud saaf karo.**

**Galat mod 2: `<` ki jagah `<=`.** Statement kehta hai "`x` se kam", aur theek `x` marks wali copy kam nahi hai. `<=` ke saath copy `1` (40 marks) low dher me jud jaati hai, aur sample `3 1 7 5 6 2 4` print karta hai. **Seekh: statement ka comparison shabd-dar-shabd padho; "kam", "zyada se zyada" aur "se zyada nahi" alag tests hain.**

**Galat mod 3: purana top rakhna.** Relinking sahi hai, par program `head` se print karta hai, jo purani upar wali copy hai. Jab purana top high hai, wo neeche khisak gaya hai, aur uske upar ki har low copy chhoot jaati hai: sample sirf `6 1 2 4` print karta hai. **Seekh: jab function pehla node badal sakta hai, to use naya pehla node lautana chahiye, aur caller ko use use karna chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya arrays `n + 3` lambe hain, dummies `n + 1` aur `n + 2` par? Haan.
- Kya dono tails apne dummies par shuru hoti hain? Haan.
- Kya test `marks[cur] < x` hai, sakhti se? Haan.
- Kya hum `nxt[cur]` append ke baad padhte hain, jisne sirf ek tail ka link badla? Haan.
- Kya hum high tail kaatte hain aur phir jodte hain? Haan, isi kram me.
- Kya caller **lautaaye gaye** top se print karta hai? Haan, `head = partitionCopies(...)`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain: har frame ek copy ko ek dher me bhejta hai, aur aakhri frame kaatta aur jodta hai.

[[visual:copies-dry-run]]

### Time complexity kya hai?

Loop har copy par ek baar jaata hai aur uske liye tay maatra me kaam karta hai: ek comparison, ek link badlaav aur ek tail ka hilna. Cut aur join do aur steps hain. Time complexity har dher ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`.

### Space complexity kya hai?

Input arrays ke alawa hum do dummy slots aur kuch variables use karte hain. Ye `O(1)` extra space hai. Brute force ko do lists chahiye thi jo milkar saari `n` copies rakhti hain.

### Dilchasp observations

- Jawab ka top pehli low copy hai agar koi hai, warna purana top. Dummy ki wajah se dono case ek hi line se nikalte hain, `return nxt[low_dummy]`.
- Cut sirf tab chahiye jab purani aakhri copy low ho. Agar purani aakhri copy high hai, to wo pehle se high tail hai aur uska `next` pehle se `0` hai. Isi wajah se bug kai tests par chhup jaata hai.
- Asli nodes ke saath code waisa hi padhta hai, `lowTail.next = cur;` aur `lowTail = cur;` ke saath. C++ me dono dummies saade local `Node` objects ho sakte hain; tails ke liye unke addresses lo.
- Array ke stable partition ko ek extra array chahiye. List par koi extra space nahi chahiye, kyunki node hilana sirf link badlaav hai. Ye un jagahon me se ek hai jahan list array se jeet-ti hai.
- Loop kabhi do copies ko aapas me nahi milata, sirf har copy ko `x` se. To kaam marks par bilkul nirbhar nahi, sirf `n` par.
- Ye loop lists par merge sort ka aur lists par quick sort ke partition step ka dil hai. Dono ek niyam se list ko todte hain aur tails ke saath wapas jodte hain.

### Aam galtiyan

- High tail na kaatna, to nateeja loop hai.
- Jahan statement "kam" kehta hai wahan `<=` use karna.
- Top badalne ke baad purane top se print karna.
- Dummy se walk shuru karna aur galti se dummy ko kisi dher me bhej dena.
- Bhool jaana ki koi bhi dher khaali ho sakta hai; dummies ise sambhalte hain.
- Copy numbers ki jagah marks print karna, jo chhupa deta hai ki group ke andar kram rakha gaya ya nahi.

### Brute force se milaan

Do-lists wala brute force stress test ka perfect saathi hai. `x` ke aas-paas ki chhoti range ke marks ke saath bahut saare chhote dher banao, taaki barabari aam ho, aur aise dher jinki aakhri copy low ho aur aise jinki upar wali copy high ho. "Cut nahi" wale bug ko neeche ek low copy chahiye, `<=` wale bug ko ek barabari, aur "purana top" wale bug ko high upar wali copy. Stress script ko har run ke liye time limit do, taaki loop wala program latakne ki jagah jaldi fail ho.

### Hamare tests kin edge cases ko jaanchte hain

Ek copy (kam aur theek `x`), do copies jo jagah badalti hain, `x = 0` aur `x = 101`, marks `0` aur `100`, neeche ek low copy, kai barabariyan, low aur high baari-baari, sirf upar wali copy low, sirf neeche wali copy low, hazaaron chhote dher, aur `5 · 10^4` copies ke dher.

### Interview follow-ups

- "Teen group: `x` se kam, `x` ke barabar, `x` se zyada." Teen dummies aur teen tails; aakhri tail kaato, teeno ko kram se jodo.
- "Dummies ke bina karo." Shuru me `lowHead`, `lowTail`, `highHead`, `highTail` null rakho, aur har dher me pehle append ko ek `if` se sambhalo. Phir jab koi dher khaali ho to dhyaan se jodo. Dummies ye sab hata dete hain.
- "Ab list sort karo." Partition lists par quick sort ka aadha hai: pivot ke aas-paas partition karo, dono dher recursively sort karo, unhe jodo. List par merge sort zyada aam chunaav hai.

**Seekh: list ko stable tareeke se baantne ke liye har node ko uske dher ki tail par jodo, aakhri tail kaato, dher jodo, aur naya pehla node lautao, kyunki wo purana na bhi ho.**
