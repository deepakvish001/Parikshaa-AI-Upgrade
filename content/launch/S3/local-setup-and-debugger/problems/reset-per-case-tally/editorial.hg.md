## Samasya

**`t` wings diye hain, har ek ki member numbers ke liye votes ki apni list. Har wing ke liye sabse zyada votes wala member number aur uski ginti print karo; tie sabse chhote number ko jaata hai.**

```
Input:
3
5
3 1 3 2 1
1
42
4
5 3 5 3

Output:
1 2
42 1
3 2
```

Wing 1 me members 1 aur 3 me se har ek ke 2 votes hain aur member 2 ka 1, isliye 2 leaders me se chhota, member 1, 2 votes ke saath jeetta hai. Wing 2 me ek hi vote hai, member 42 ke liye. Wing 3 me members 3 aur 5 me se har ek ke 2 votes hain, isliye member 3 2 ke saath jeetta hai. Member 3 ko wing 1 me bhi 2 votes mile the, par wo doosre election ke hain.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Har wing alag election hai.** 1 wing ke votes kabhi doosri wing me nahi ginte, tab bhi jab wahi member number dono me aaye.
- **Winner ke apni wing me sabse zyada votes hain.** Hum member number aur wo ginti print karte hain.
- **Tie sabse chhote member number ko jaata hai.** To har wing ki theek 1 sahi line hai.
- **Har wing me kam se kam 1 vote hai.** To winner hamesha hai, aur koi khaali case sambhalna nahi.

Hal pata nahi, par dhaancha pata hai:

```
read t -> for each wing: count its votes, find the winner, print -> get ready for the next wing
```

Aakhri arrow hi poori problem hai. "Agli wing ke liye taiyaar ho jao" kuch nahi jaisa lagta hai, aur isiliye bhool jaate hain.

> **Note:** 1 input me bahut saare test cases wali problems contests me har jagah hain. Jo variable 1 case ka hai, use agle case me naye sire se shuru hona chahiye: counters, best values, flags, arrays. Yahan ka bug chupa hota hai: pehla case hamesha sahi hota hai, isliye pehla sample aksar paas ho jaata hai.

### Input ke sawaal

- Kitni wings? **10^5 tak.**
- 1 wing me kitne votes? Ye fixed nahi, par **saari wings ke `n` ka jod zyada se zyada 2 · 10^5 hai.** To 10^5 chhoti wings ho sakti hain, ya 1 badi wing, ya beech me kuch bhi.
- Member number kitna bada? **1 se 10^6 tak.** Ye counters ke ek saade array ke liye kaafi chhota hai: 10^6 + 1 `int` values lagbhag 4 MB hain.

### Output ke sawaal

- Kitni lines? **`t`.** Har wing ki 1 line, input ke order me.
- Ek line me kya hai? **2 numbers**: winner ka member number aur winner ke votes.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar ki 3 wings → `1 2`, `42 1`, `3 2`.

**Kyun ye example?** Wing 1 aur wing 3 dono me tie hai, to "sabse chhota number" wala niyam 2 baar faisla karta hai. Aur member 3 wing 1 aur wing 3 dono me aata hai. Agar wing 1 ke 2 votes wing 3 me bhi gine jaayein, to member 3 ko wahan 4 votes milte hain, aur jawab `3 4` ban jaata hai.

**Example 2:** wing 1 me votes `1 2 2`, wing 2 me `1000000 999999 1000000` → `2 2`, `1000000 2`.

**Kyun ye example?** Wing 1 sirf bahut chhote numbers use karti hai. Wing 2 sabse bada mumkin number, 1000000, use karti hai. Jo program apne array ka size pehli wing se andaaza lagata hai, uske paas 3 counters ki jagah hai, aur phir wing 2 counter number 1000000 maangti hai.

**Example 3:** wings `6 6 6 1`, `8 9` aur `9 9 8` → `6 3`, `8 1`, `9 2`.

**Kyun ye example?** Top count neeche jaata hai: 3 votes, phir 1, phir 2. Jo program wing 1 ka best count yaad rakhta hai, wo sochta hai ki wing 2 ya wing 3 me koi kaafi achha nahi, aur `6 3` 3 baar print karta hai.

Humne haath se kya kiya? Har wing ke liye humne **ek nayi tally sheet banayi**, har vote ke liye member ke aage 1 lakeer khinchi, aur sabse lambi lakeeron wali row dhoondhi. Phir humne **sheet phenk di** aur agli wing ke liye nayi li.

Observations:

- Har member number ka ek counter tally kar deta hai: har vote `v` ke liye `cnt[v]++`.
- Winner ginte-ginte rakha ja sakta hai: `cnt[v]++` ke baad member `v` best ban jaata hai agar uski ginti best count se badi ho, ya barabar ho aur number chhota ho.
- "Nayi sheet" hi akela mushkil hissa hai. 10^6 + 1 counters ki sheet badi hai, aur 10^5 wings ho sakti hain.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho: sach me har wing ke liye nayi sheet lo.

```
for each wing:
    set all cnt[0..10^6] to 0
    best_id = 0, best_cnt = 0
    for each vote v:
        cnt[v] += 1
        if cnt[v] > best_cnt, or cnt[v] == best_cnt and v < best_id:
            best_id = v, best_cnt = cnt[v]
    print best_id, best_cnt
```

Ye saaf sahi hai. Par loop ki pehli line dekho. Ye har wing me 10^6 + 1 counters likhti hai, 2 votes wali wing me bhi. Hamare anti test me 2 votes wali 10^5 wings hain. Ye 10^5 · 10^6 = 10^11 writes hain, sirf 2 · 10^5 votes sambhalne ke liye. Humne is version ko C++ me, tez `memset` ke saath, 1 second ki limit ke saamne lagbhag 18 seconds naapa.

> **Note:** "Saare cases ke `n` ka jod zyada se zyada 2 · 10^5 hai" kul kaam ka vaada hai, 1 case ka nahi. Iska matlab O(sum of `n`) theek hai, par jo bhi har case me O(10^6) leta hai, jaise poora array saaf karna ya naya banana, wo 10^5 guna zyada ho sakta hai.

### Optimal

Ilaaj ye hai ki sirf wahi saaf karo jo gandaa kiya. 2 votes wali wing ne zyada se zyada 2 counters badle. Agar hum wing ke votes yaad rakhein, to print ke baad theek unhi counters ko 0 par wapas kar sakte hain.

```
cnt[0..10^6] = 0, made once
for each wing:
    read the n votes into a list
    best_id = 0, best_cnt = 0
    for each vote v:
        cnt[v] += 1
        c = cnt[v]
        if c > best_cnt, or c == best_cnt and v < best_id:
            best_id = v, best_cnt = c
    print best_id, best_cnt
    for each vote v: cnt[v] = 0
```

Ye sahi kyun hai? Har wing ki shuruaat me saare counters 0 hain. Ye wing 1 se pehle sach hai, kyunki array zeros se bhara banta hai. Aur wing ke end par har counter jo 0 nahi hai, kisi aise member ka hai jise us wing me vote mila, to wo list me hai, to aakhri loop use 0 par wapas karta hai. To har wing saaf sheet se shuru hoti hai, bilkul brute force ki tarah, par safai sirf `n` steps leti hai. Saari wings par ye sum of `n` hai, zyada se zyada 2 · 10^5.

Chalta hua best sahi kyun hai? Maan lo `M` wing ka top count hai, aur `x` `M` votes wala sabse chhota member. Jab `x` ko apna `M`-th vote milta hai, ab tak ka best count zyada se zyada `M` hai. Agar chhota hai, to `x` aage aa jaata hai. Agar barabar hai, to current best ke bhi `M` votes hain, to uska number `x` se bada hai, aur `x` phir aage aa jaata hai. Uske baad koi `M` ke paar nahi ja sakta, aur `M` wale kisi ka number chhota nahi. To end me best `x` hai.

Ab lalchaane wala galat mod. Pehla version aksar upar ke plan jaisa hota hai, bas uski aakhri line ke bina. Counters ek baar, globally, bante hain, aur har wing unme ginti karti hai. Ye sample 2 aur har sample ki wing 1 paas karta hai. **Lekin ye galat jawab deta hai!** Sample 1 par wing 3 wing 1 se bache `cnt[3] = 2` aur `cnt[1] = 2` ke saath shuru hoti hai. Votes `5 3 5 3` `cnt[3]` ko 4 tak le jaate hain, aur program `3 2` ki jagah `3 4` print karta hai. Sample 3 bhi ye dikhata hai: member 9 ko wing 2 me 1 vote mila, to wing 3 me wo 3 tak pahunchta hai aur line `9 3` banti hai.

Doosra galat mod memory bachaane ki koshish se aata hai. "10^6 + 1 counters kyun banaun? Pehli wing dekhta hoon, uska sabse bada number dhoondhta hoon, aur array utna bada banata hoon." Sample 1 par array ko 4 slots milte hain, numbers 0 se 3 ke liye. Phir wing 2 `cnt[42]++` karti hai. C++ me `operator[]` index check nahi karta, to ye 4 bytes padhta aur likhta hai jo kisi aur ke hain. Sample 1 par ye sanyog se heap ke khaali bytes me girta hai aur har jawab phir bhi sahi aata hai. Sample 2 par array ke 3 slots hain aur wing 2 `cnt[1000000]` likhti hai, end ke lagbhag 4 MB baad, aisi memory me jo program ki nahi hai. Program segmentation fault se maara jaata hai aur kuch print nahi karta. Array ka size constraints se tay karo, pehle dekhe data se kabhi nahi.

Teesra galat mod sabse shaant hai. Counters sahi se saaf hote hain, par `best_id` aur `best_cnt` ek baar, wings ke loop ke upar declare hote hain, "baar-baar declare na karna pade isliye". Sample 3 par wing 1 `best_cnt = 3` chhod jaati hai. Wing 2 me members 8 aur 9 sirf 1 vote tak pahunchte hain, jo 3 se zyada nahi, to `best_id` 6 hi rehta hai, aur program phir `6 3` print karta hai. Ilaaj aasaan hai: per-case variables case loop ke andar declare karo. Tab wo leak nahi ho sakte.

**C++.** Reference `vector<int> cnt(1000001, 0)` ek baar, loop ke bahar, banata hai aur wing ke votes ek `vector<int>` me rakhta hai jo har wing ke liye resize hota hai. `best_id` aur `best_cnt` loop ke andar declare hote hain. Output 1 `string` me jaata hai, end me ek baar print hota hai.

**Java.** `int[] cnt = new int[1000001]` ek baar banta hai aur zeros se bhara shuru hota hai. Votes ek `int[]` me jaate hain jo badi wing aane par badhta hai. Numbers `DataInputStream` par ek chhote reader se padhe jaate hain, jo input me 3 · 10^5 tak numbers ke saath maayne rakhta hai. Java array indexes check karta hai, to "pehli wing se size" wala bug kisi anjaan ki memory me likhne ki jagah `ArrayIndexOutOfBoundsException` phenkta hai.

**Python.** Module level par ek list `[0] * (10**6 + 1)`, aur wing ke votes ki ek `list`. Har wing ke liye 10^6 + 1 zeros ki nayi list banana phir se dheema brute force hoga, to Python bhi wahi "jo use kiya wahi saaf karo" plan follow karta hai.

**JavaScript aur C.** JavaScript me `Int32Array(1000001)` aur C me `static int cnt[1000001]`, dono shuru me zeros se bhare, wahi safai wale loop ke saath.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya counting array ek baar, 10^6 + 1 slots ke saath, wings ke loop se pehle bana hai?
- Kya `best_id` aur `best_cnt` loop ke andar, har wing ke liye, declare ya 0 hote hain?
- Print ke baad kya theek is wing ke votes ke counters 0 par wapas hote hain?
- Kya tie chhote member number ko jaata hai?
- Kya loop ke andar size 10^6 ka kuch bhi saaf, copy ya naya nahi banta?

[[code-tabs]]

C++ code har vote ginta hai, ginte-ginte best member rakhta hai, 1 line print karta hai, aur phir unhi votes par dobara chal kar unke counters 0 par wapas karta hai. Java code 2 `int[]` arrays aur ek `StringBuilder` ke saath yahi karta hai. Python version lists ke saath wahi plan hai.

## Jaancho aur seekho

Chalo code ko 2 chhoti wings par chalate hain: `4 2 4`, phir `7 2`. Member 2 dono wings me hai, to hum beech me uska counter saaf hote dekh sakte hain.

[[visual:tally-dry-run]]

Wing 1 me member 4 ko 1 vote milta hai, member 2 ko 1, member 4 ko 2nd. Member 4 2 votes ke saath jeetta hai, aur safai wala loop 4, 2 aur 4 ke counters 0 par wapas karta hai. Wing 2 me member 7 ko 1 vote aur member 2 ko 1 vote milta hai. Kyunki uska counter saaf hua tha, member 2 ke 1 vote hain, 2 nahi. Dono ke 1 hain, to chhota number 2 jeetta hai, aur line `2 1` hai. Safai ke bina member 2 ke 2 votes hote, aur line `2 2` hoti.

### Tools ise kaise pakadte hain

3 galat programs me 2 alag tarah ke bugs hain. Ek aisi memory chhoota hai jo uski nahi. Baaki 2 sahi memory use karte hain par purani values rakh lete hain. Inhe alag tools pakadte hain.

Pehle, warnings. `g++ -Wall -Wextra` 3 me se kisi program ke liye kuch print nahi karta. Teeno legal C++ hain.

Doosra, memory bug. "Pehli wing se size" wale program ko sanitizers ke saath compile karo aur sample 1 par chalao:

```
g++ -std=c++17 -g -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in1.txt
```

Plain run par is input ne sahi jawab print kiya tha. AddressSanitizer ke saath ye turant ruk jaata hai (chhaant kar):

```
ERROR: AddressSanitizer: heap-buffer-overflow on address 0x5020000000b8
READ of size 4 at 0x5020000000b8 thread T0
    #0 in main main.cpp:23
0x5020000000b8 is located 152 bytes after 16-byte region
```

Region 16 bytes ka hai, jo 4 `int` counters hain, numbers 0 se 3. Galat address uske end ke 152 bytes baad hai, yaani byte 168 par, jo counter number 42 hai. Line 23 `cnt[v]++;` hai. Bug us sample par mila jahan plain run bilkul sahi dikh raha tha. Iske bajaay `-D_GLIBCXX_DEBUG` ke saath, sample 2 saaf shabdon me message deta hai:

```
Error: attempt to subscript container with out-of-bounds index 1000000, but
container only holds 3 elements.
```

Teesra, purani values. Sanitizer inhe nahi dekh sakta, kyunki har read array ke andar hai. Yahan debugger madad karta hai. "Kabhi saaf nahi" wale program ko `-g` ke saath compile karo, `gdb ./main` chalao, aur `n` padhne wali line, line 15, par breakpoint lagao: `break 15`, phir `run < in1.txt`. Ye wing 1 se pehle rukta hai, `continue` wing 2 se pehle rokta hai, aur phir `continue` wing 3 se pehle rokta hai. Ab `print cnt[3]` `2` dikhata hai. Nayi wing har counter 0 par shuru honi chahiye, to ye 2 hi bug hai, wing 3 ka ek bhi vote padhne se pehle pakda gaya.

Yahi idea reset na hone wali best value dhoondhta hai. Us program me `break 30` print wali line par rokta hai. 2nd stop par, wing 2 me, `print best_id` `6` dikhata hai, `print best_cnt` `3` dikhata hai, aur `print cnt[8]` `1` dikhata hai. Member 8 1 vote ke saath wing 2 ka asli leader hai, par program abhi bhi wing 1 ka member 6 pakde hue hai. Aap `watch best_cnt` bhi type kar sakte ho aur gdb ko har badlaav par rukne do: wing 2 me ye kabhi nahi badalta, yahi bug hai.

> **Note:** Kisi bhi multi-case program ka ek jaldi test: input me wahi case 2 baar daalo, ya ek case pehle aur phir aakhir me. Sahi program dono baar wahi line print karta hai. "Kabhi saaf nahi" wala program wing `5 5 5` ki 2 copies ke liye `5 3` aur `5 6` print karta hai, jo hamare edge tests check karte hain.

**Time complexity:** O(sum of `n`). Har vote ek baar gina jaata hai aur ek baar saaf hota hai. Array ek baar banane me 10^6 + 1 steps lagte hain, 1 baar, har wing me nahi.

**Space complexity:** Counters ke liye O(10^6), lagbhag 4 MB, aur 1 wing ke votes ke liye O(`n`).

Dilchasp observations:

- **Sirf wahi saaf karo jo gandaa kiya.** Chhue hue slots yaad rakhna O(10^6) reset ko O(`n`) reset bana deta hai.
- **Per-case variables case loop ke andar declare karo.** Tab language unhe tumhare liye reset karti hai.
- **Arrays ka size constraints se lo.** Pehla test case agle ke baare me kuch nahi batata.
- **Pehla case hamesha sahi hota hai.** Reset bug case 2 se hi dikhta hai, to aise kai cases se test karo jo numbers share karein.

Humne kaise test kiya:

- Brute force, har wing ke liye nayi dictionary ke saath, ne har chhota test check kiya.
- Numbers ke ek hi chhote pool se bani wings, sabse badi wings pehle, "kabhi saaf nahi" aur "best reset nahi" dono pakadti hain.
- Sirf 10 tak ke numbers wali pehli wing, aur uske baad 10^6 ke paas ke numbers wali wings, pehli wing se size wale array ko pakadti hain.
- 2 votes wali 10^5 wings poore array ka `memset` pakadti hain.
- Bahut se ties, 1 aur 1000000 ke beech ke ties samet, "sabse chhota number" niyam check karte hain.

Aam galtiyan:

- Global array me ginna aur use kabhi saaf na karna.
- Har case me saare 10^6 counters ka `memset` ya `fill`.
- Array ko pehle case me dikhi kisi cheez jitna bada banana.
- Pichhle case ka best id ya best count rakh lena.
- Tie bade number ki taraf todna, ya us member ki taraf jo ginti tak pehle pahuncha.

Is chapter ki related problems: `shelf-position-lookup` (array slots aur array ke 2 sire) aur `first-broken-entry` (ek ledger jahan har niyam ko us badlaav se pehle jaanchna hai jise woh rokta hai).

Interview follow-ups:

- **Agar member numbers 10^9 tak jaayein to?** Array bahut bada hai. Har case ke liye hash map (`unordered_map` ya `HashMap`) use karo, ya wing ke votes sort karke barabar runs gino. Hash map clear karna lagbhag uske size jitna leta hai, to ye sum-of-`n` budget me aata hai.
- **Agar har wing ke top 3 members print karne hon to?** Pehle ki tarah gino, phir wing ke alag members ko (count neeche, number upar) se sort karo aur pehle 3 print karo. Safai wala step wahi hai.
- **Kya doosre loop ke bina koi tareeka hai?** Haan: har counter ka ek "stamp" rakho, us wing ka number jisne use aakhri baar likha. Agar stamp purana hai, to counter ko 0 maano. Isse safai wala loop bachta hai, 2nd array ki keemat par.

**Revision card:** 10^6 tak ke ids par counters wale bahut se test cases ke liye, 1 counting array ek baar banao, constraints se size lekar. Har case me gino, saath-saath best rakho, print karo, phir sirf us case ke ids ke counters 0 par wapas karo. Per-case variables loop ke andar declare karo. Har case me poora array kabhi saaf mat karo.

**Har case saaf sheet par shuru hota hai: sirf wahi counters saaf karo jo use kiye, aur case ki har cheez uske loop ke andar declare karo.**
