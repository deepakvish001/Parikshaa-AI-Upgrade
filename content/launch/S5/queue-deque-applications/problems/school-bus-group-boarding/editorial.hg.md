## Samasya

**Groups ek line me rukte hain aur kabhi nahi bat-te. Har bus front se groups leti hai jab tak poora front group fit ho, aur pehle fit na hone wale group par chali jaati hai. Har bus ke students aur aakhir me bache groups print karo.**

```text
Input          Output
5 3            6
4 2 5 3 1      0
6 4 10         9
               0
```

Doosri bus me 4 seats hain. Aage wala 5 ka group fit nahi hota, to bus khaali chali jaati hai, bhale hi uske peeche 3 aur 1 ke groups fit ho jaate.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is samasya ko tay karne wala sawaal hai: "agar front group fit na ho, to kya uske peeche ka chhota group chadh sakta hai?" Yahan jawab **nahi** hai. Wahi ek niyam ek mushkil packing paheli ko saadi queue bana deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Line ek **queue** hai: groups line ke kram me chadhte hain.
- Group **sab ya kuch nahi** hai.
- Bus groups leti hai **jab tak front group fit ho**.
- Pehla group jo **fit nahi hota, bus ko rok deta** hai. Koi skip nahi.
- "Fit" matlab size `≤` bachi seats; **theek barabar** wala chadhta hai.
- Har bus ki ginti print karo, phir bache **groups** ki ginti (students nahi).
- Ginti `2^31` paar kar sakti hai.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
queue<long long> groups;            // the line: group sizes, front first

long long boardBus(long long c);    // students who got on this bus
int groupsLeft();                   // groups still waiting
```

Har line abhi nahi pata. Par dikhta hai ki har bus ko sirf line ka **front** chahiye, aur line sirf apne front se hi groups khoti hai.

### Input ke baare me sawaal

- Kya koi group har bus se bada ho sakta hai? **Haan.** Tab wo line ko hamesha ke liye rok deta hai, aur har baad ki bus khaali jaati hai.
- Kya koi bus saare groups milakar se badi ho sakti hai? **Haan.** Seats `10^14` tak jaati hain. Wo sabko le jaati hai, aur baad ki buses ko khaali line milti hai.
- Kitne groups aur buses? **Har ek `25000` tak.**

### Niyam ke baare me sawaal

- Kya bus aur groups aane ka intezaar karti hai? **Nahi.** Saare groups shuru se line me hain, aur jaise hi front group fit nahi hota bus chali jaati hai.
- Kya ek bus ki khaali seats agli bus me jaati hain? **Nahi.** Har bus apni `c` seats se shuru hoti hai.
- Kya ruka hua group baad ki bus me chadh sakta hai? **Haan**, jaise hi kaafi khaali seats wali bus us tak pahunchti hai.

### Output ke baare me sawaal

- Agar koi nahi chadhta to bus kya print karti hai? **0.**
- Aakhri line students hai ya groups? **Groups.**
- Kya ek bus ki ginti `2147483647` paar kar sakti hai? **Haan**: `10^9` ke teen groups hi `3 · 10^9` dete hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
groups 50 1 1 1,  buses 10 10 60   ->  0, 0, 53, left 0
```

**Kyun ye example?** 50 ka group aage hai. Pehli do buses me sirf 10 seats hain, to wo khaali jaati hain, bhale hi peeche 1 ke teen groups ruke hain. Teesri bus sabko le jaati hai. Ye **no-skipping** niyam ka sabse saaf roop hai.

```text
groups 2 2 2,  buses 2 2 2   ->  2, 2, 2, left 0
```

**Kyun ye example?** Har bus ek group se **theek** bharti hai. Agar "fit" `≤` ki jagah `<` hota, to har group peeche reh jaata.

```text
groups 3 3 3 3 3,  buses 8 8   ->  6, 6, left 1
```

**Kyun ye example?** 3 ke do groups ke baad bus me 2 seats bachti hain. Agla 3 ka group fit nahi hota, to 2 seats khaali rehti hain. Bus bharne ka intezaar nahi karti; chali jaati hai.

Haath se chalane ke liye hum pehla sample lenge: usme ek exact fit, ek ruki hui bus aur ek bus hai jo baaki sab le jaati hai.

Kuch observations:

- Bus hamesha sirf **front** group dekhti hai. Agar wo fit hai, to chadhta hai aur agla group front ban jaata hai. Warna bus ka kaam khatam.
- Groups line se sirf front se jaate hain, aur kabhi wapas nahi aate. Ye queue hai.
- Har group poore run me **zyada se zyada ek baar** chadhta hai.

### Niyam samasya ko aasaan kyun banata hai

Ek pal ke liye maano skip karna allowed hota aur hum har bus ko jitna ho sake bharna chahte. Tab har bus ke liye hume groups ka aisa set chunna padta jiska total sabse bada ho aur fit ho, jo mashhoor knapsack samasya hai: aam taur par iska koi saada tez tareeka nahi pata. Line ka niyam har choice hata deta hai. Har bus ke liye check karne ko theek ek cheez hai, "kya front group fit hota hai?", aur jawab sab tay kar deta hai. Jab koi samasya chalaak search maangti dikhe, to niyam dobara padho: aksar ek vaakya choice chheen leta hai.

### State kaisi dikhti hai

Kisi bhi pal simulation ki poori state intezaar kar rahe groups ki list hai, kram me. Bus kabhi kram nahi badalti; wo sirf front se kuch groups hataati hai. To har bus ke baad intezaar wale groups asli line ka ek **suffix** hain: kisi `k` ke liye groups `k, k + 1, …, n - 1`. Isiliye C aur JavaScript line ko asli array plus ek number, `head = k`, ki tarah rakh sakte hain. Aur kuch kabhi nahi badalta.

### Brute force

Sabse seedha idea `pop(0)` wali Python list hai:

```python
for c in buses:
    seats, boarded = c, 0
    while line and line[0] <= seats:
        seats -= line[0]
        boarded += line.pop(0)
    print(boarded)
print(len(line))
```

Niyam bilkul sahi hai. Samasya sirf `line.pop(0)` hai: wo pehla item hataata hai aur baaki sab khiskata hai. `25000` groups aur bahut se chhote groups ke chadhne par khiskana har pop par `25000` steps tak leta hai, kul lagbhag `3 · 10^8`. Ye chhote tests paas karta hai aur hamara brute force hai.

### Optimal

Wahi niyam, par asli queue ke saath, taaki front hataana `O(1)` ho:

- `groups` ko queue rakho (Python me `deque`, C++ me `queue`, Java me `ArrayDeque`, ya C aur JavaScript me `head` index wala array).
- **`boardBus(c)`**: `seats = c` aur `boarded = 0` set karo. Jab tak queue khaali nahi aur uska front `≤ seats` hai: front `g` pop karo, `seats -= g` aur `boarded += g` karo. `boarded` lautao.
- **`groupsLeft()`**: queue ka size.

```python
def board_bus(c):
    seats = c
    boarded = 0
    while groups and groups[0] <= seats:
        g = groups.popleft()
        seats -= g
        boarded += g
    return boarded
```

Chalo pehle sample par haath se chalate hain, index 0 se:

```text
bus  c   line before        boards            seats left  boarded
0    6   [4, 2, 5, 3, 1]    4 (6-4=2), 2 (2-2=0)   0          6     front 5 > 0: leave
1    4   [5, 3, 1]          -                      4          0     front 5 > 4: leave
2    10  [5, 3, 1]          5 (5), 3 (2), 1 (1)    1          9     line empty: leave
end      []                                                         groups left: 0
```

Bus 0 theek bharti hai: 2 ke group ko 2 seats chahiye aur 2 bachi hain, to wo chadhta hai. Bus 1 sirf 5 ka group dekhti hai aur turant chali jaati hai. Bus 2 baaki sab leti hai aur 1 seat khaali chhodti hai. Output `6`, `0`, `9`, `0` hai.

Ab doosra sample. Pehli bus me `3000000000` seats hain aur wo `1000000000` ke teen groups leti hai: `3000000000` students. 7 ka group bachta hai, phir 5 seats wali bus use nahi le sakti, 0 print karti hai, aur 1 group bachta hai. Ginti `3000000000` `2147483647` se badi hai, to `boarded` `long long` / `long` hona chahiye.

> **Note:** Loop ke andar loop `O(n · m)` jaisa dikhta hai, par hai nahi. Har baar jab andar ka loop ek step chalta hai, ek group hamesha ke liye line chhod deta hai. To **saari** buses milakar andar ka loop zyada se zyada `n` steps chalta hai, plus har bus par ek fail check. Total `O(n + m)` hai. Ye lesson wala amortized tark hi hai: kaam har item ki poori zindagi par gino, har bus par nahi.

Yahi run line ki tasveer ki tarah, jahan `|` asli array me `head` dikhata hai:

```text
start           | 4 2 5 3 1
after bus 0      4 2 | 5 3 1      (6 students)
after bus 1      4 2 | 5 3 1      (0 students, head did not move)
after bus 2      4 2 5 3 1 |      (9 students)
```

Marker sirf daayen jaata hai. Wo bus 0 ke liye 2 jagah, bus 1 ke liye 0 jagah aur bus 2 ke liye 3 jagah khiska: kul 5 moves, har group ke liye ek. Simulation ka poora kharch yahi hai.

Ek galat mod jo dekhne layak hai: "har bus ko jitna ho sake bharo, to peeche ke chhote groups ko chadhne do".

```python
for g in list(line):
    if g <= seats:          # wrong here: later groups jump the line
        seats -= g
        boarded += g
        line.remove(g)
```

Pehle sample par bus 1 (4 seats) 5 ke peeche se 3 aur 1 le leti, 0 ki jagah 4 print karti, aur aakhri bus sirf 5 leti. Students ka total wahi hai, par har bus ke jawab galat hain. **Seekh: queue kram ka vaada hai. Behtar packing alag samasya hai, aur yahan wo niyam ke khilaaf hai.**

Doosra galat mod: `while groups and groups[0] < seats`. Tab bus 0 me 2 ka group, jise theek bachi 2 seats chahiye, peeche reh jaata hai, aur output pehli hi bus se badal jaata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum `<=` se compare karte hain, taaki exact fit chadhe? Haan.
- Kya hum pehle fit na hone wale group par rukte hain, aage dekhe bina? Haan, `while` ki condition loop khatam karti hai.
- Kya `seats` aur `boarded` 64-bit hain? Haan, aur group sizes bhi, taaki unka jod overflow na ho.
- Kya aakhri line groups ginti hai, students nahi? Haan, queue ka size.
- Kya front padhne se pehle hum khaali queue check karte hain? Haan, condition me sabse pehle.

C aur JavaScript me queue bas group sizes ka array aur ek `head` index hai. Pop karna `head++` hai, aur bache groups `n - head` hain. Ye sabse saadi queue hai: shuruaat ke baad kuch nahi judta, to hume ring bhi nahi chahiye.

Padhne ke baare me ek chhoti baat: group sizes 32 bits me aa jaate hain, par seats `10^14` tak ho sakti hain, to Java me unhe `nextLong()` se aur C me `%lld` se padho. Agar seats ki ginti `nextInt()` se padhoge, to Java pehli badi bus par hi `NumberFormatException` phenk dega, tumhara logic chalne se pehle hi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har bus front se groups leti hai jab tak wo fit hote hain, aur pehle fit na hone wale par rukti hai.

[[visual:picnic-bus-dry-run]]

### Time complexity kya hai?

Poore run me har group zyada se zyada ek baar pop hota hai, aur har bus apne loop ke ant me ek fail check karti hai. To kul kaam `O(n + m)` hai: Time complexity linear hai. Input padhna bhi `O(n + m)` hai.

Ise dekhne ka ek aur tareeka hai run me **ek group** ke peeche chalna. Wo front par rukta hai jab tak kuch buses uske liye chhoti hain; har aisi bus ek fail check ka kharch hai, aur wo check bus ke khaate me jaata hai, group ke nahi. Phir ek bus kaafi badi hoti hai, aur group chadhta hai: ek safal check aur ek pop. Uske baad group chala gaya aur aur kuch kharch nahi karta. To har group `O(1)` aur har bus `O(1)` extra leti hai, jo milkar `O(n + m)` hai.

### Space complexity kya hai?

Queue zyada se zyada `n` group sizes rakhti hai: `O(n)`.

### Dilchasp observations

- No-skipping niyam ke bina ye packing samasya hoti, jo bahut mushkil hai. Line ka niyam hi saadi queue ko kaafi banata hai.
- Aage ka bahut bada group har us bus ko rokta hai jo usse chhoti hai. Kaafi badi bus rukawat hataati hai, aur phir bahut se groups ek saath chadh sakte hain. Hamare tests me aisi rukawatein hain.
- Bus ki bachi seats phenk di jaati hain. Agli bus apni `c` seats se shuru hoti hai.
- Bus ka jawab kabhi baad ki buses par nirbhar nahi. Isiliye hum har line bus jaate hi print kar sakte hain, input par ek pass me, buses ko rakhe bina.
- Buses ka kram maayne rakhta hai. Buses `6 4 10` ke saath jawab `6 0 9` hain aur koi group nahi bachta. `10 4 6` ke saath wo `6 0 5` hain aur 2 groups bachte hain: 10 seat wali bus 4 aur 2 leti hai par apni 4 khaali seats ke saath 5 ko phir bhi nahi le sakti, aur 6 seat wali bus 5 leti hai par 3 nahi.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- Groups `2 2 2`, buses `2 2 2`: 2, 2, 2 aur phir 0 print hona chahiye.
- Groups `50 1 1 1`, buses `10 10 60`: 0, 0, 53 aur phir 0 print hona chahiye.
- Groups `4 4`, buses `3 3 3`: 0, 0, 0 aur phir 2 print hona chahiye.
- `1000000000` ke teen groups aur `3000000000` ki bus: `3000000000` print hona chahiye.

### Kharch par kareeb se nazar

Chalo sabse bade tests par front group hataane ke teen tareekon ki tulna karein:

| line kaise rakhi | front hataao | 25000 chadhne ka total |
|---|---|---|
| Python list, `pop(0)` | 25000 tak items khiskao | lagbhag `3 · 10^8` moves |
| `deque` / `queue` / `ArrayDeque` | `O(1)` | lagbhag `25000` steps |
| array plus `head` | `head++` | lagbhag `25000` steps |

Dono tez versions theek hain. `head` wala array sabse chhoti sambhav queue hai: ye yahan kaam karta hai kyunki shuruaat ke baad groups kabhi nahi judte.

### Ye asli duniya me kahan dikhta hai

Poore documents kram se chhaapne wale printers, poore packets kram se bhejne wale network routers, aur poore parivaar kram se le jaane wali lifts, sab ek hi niyam follow karte hain: front se items lo jab tak agla fit ho, aur kabhi kram mat badlo. Engineers is niyam ke bure pehlu ko **head-of-line blocking** kehte hain: aage ka ek bada item uske peeche sabko rukwata hai, tab bhi jab unke liye jagah ho. Hamare block tests theek yahi asar dikhate hain. Asli systems kabhi-kabhi ise kam karne ke liye chhote items ki doosri queue jodte hain, jo design ka faisla hai, bug nahi.

### Aam galtiyan

- Fit na hone wale group ko skip karke uske peeche ke chhote groups chadhana.
- "Fit" ke liye `<=` ki jagah `<`.
- Ek bus ke students ki `int` ginti.
- Bache groups ki jagah bache students ki ginti print karna.
- Khaali queue ka front padhna: C++ me khaali queue par `front()` undefined behaviour hai.
- List par `pop(0)` ya `ArrayList` par `remove(0)`: sahi par dheema.

### Hamare tests kaunse edge cases jaanchte hain

Ek group aur ek bus, har bus se bada group, theek bhari buses, sabko le jaane wali bus aur baad ki buses jinhe khaali line milti hai, khaali bachi seats, sabse bade group sizes aur buses, kai buses rokne wala front group, ek test jisme har bus 0 print karti hai aur har group bachta hai, aur `25000` groups ke saath `25000` buses.

### Interview follow-ups

- "Groups bat sakte hain." Tab har bus bas `min(c, students left)` leti hai, aur queue ki zaroorat bhi nahi; bas ek chalta total rakho.
- "Jo group fit nahi hota wo hat kar line ke peeche jud jaata hai." Tab ye alag queue process hai: front group ya to chadhta hai ya peeche jaata hai, aur bus bina kisi ke chadhe ek poora chakkar hone ke baad jaati hai.
- "Agar har bus me `c` seats hain, to sabke chadhne ke liye kitni buses chahiye?" Wahi loop wahi `c` ke saath baar-baar chalao jab tak line khaali na ho, aur gino; agar front group `c` se bada hai, to jawab "kabhi nahi" hai.
- "Har group ke liye print karo ki wo kaunsi bus me gaya." Buses ka counter rakho aur har group pop karte waqt use likh lo.

**Seekh: queue "pehle aao, pehle pao" ko code bana deti hai. Har bus sirf front dekhti hai aur pehle fit na hone wale group par rukti hai; kyunki har group line ek baar chhodta hai, poora simulation linear hai.**
