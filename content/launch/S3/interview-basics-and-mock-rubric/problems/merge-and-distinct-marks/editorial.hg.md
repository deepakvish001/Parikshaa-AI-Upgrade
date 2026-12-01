## Samasya

**Scores ki 2 lists di hain, har ek sabse kam se sabse zyaada tak sorted, aur unme se koi bhi khaali ho sakti hai. Line 1 par saare scores order me print karo aur line 2 par har alag score ek baar.**

```
Input:
4
35 40 40 72
5
-4 35 50 72 90

Output:
-4 35 35 40 40 50 72 72 90
-4 35 40 50 72 90
```

Line 1 saare 9 scores rakhti hai. Line 2 35, 40 aur 72 ko sirf ek baar rakhti hai, halaanki 35 aur 72 dono kamron se aate hain.

## Samasya samjho

2 sorted lists ko merge karna sabse common interview sawaalon me se ek hai, to interviewer ye test nahi kar raha ki tumne iske baare me suna hai ya nahi. Wo rubric ke 4 hisse test kar raha hai: kya tum dhyaan se padhte ho (problem solving), kya tum saaf likhte ho (coding), kya tum batate ho ki kya kar rahe ho (communication), aur kya tum kone check karte ho (testing). Itni mashhoor problem par marks konon me hi hain.

**Pehle ye sawaal poochho.**

1. **Input format: list kaise di jaati hai, aur khaali list kaise di jaati hai?** List 1 line par ginti aur agli line par scores hai. Khaali list matlab ginti 0 aur ek **khaali line**. Ye sawaal pehla jaal kholta hai: jo code line padh kar split karta hai, use 0 tokens ki jagah 1 khaali token mil sakta hai, aur jo code `a[0]` chhoota hai wo crash hota hai.
2. **Ranges: kitne scores, kitne bade?** Har list me 20000 tak scores hain, aur har score -10^9 se 10^9 tak hai. Hum scores ko sirf compare karte hain, kabhi jodte nahi, to 32-bit ya 64-bit dono chalte hain. Ek line par 40000 tak numbers matlab output 1 string me banana hai, har number ke saath flush karke print nahi.
3. **Lists kis taraf sorted hain, aur kya scores repeat ho sakte hain?** Non-decreasing: kam se zyaada ki taraf, repeats allowed. Bina disha ke "sorted" ek classic kami hai, to poochho. Repeats line 2 ke liye maayne rakhte hain.
4. **Edge cases: kya dono lists khaali ho sakti hain?** Nahi: `n + m ≥ 1`. To line 1 aur line 2 me hamesha kam se kam 1 number hai. Kya 1 list khaali ho sakti hai? Haan. Kya 1 list doosri se bahut pehle khatam ho sakti hai? Haan, jaise jab kamra A ka har score kamra B ke har score se kam ho.
5. **Output format: line 2 par "alag" ka matlab kya hai?** **Dono** lists ko milakar alag. Jo score kamra A me ek baar aur kamra B me ek baar aata hai, wo ek baar print hota hai. Ye sawaal teesra jaal kholta hai.
6. **Expected complexity?** Sab kuch dobara sort karne me O((n + m) log(n + m)) lagta hai aur yahan pass ho jaata. Par lists pehle se sorted hain, aur interviewer chahta hai ki tum iska fayda uthao: O(n + m).

> **Note:** "Khaali list kaise di jaati hai?" poochhne layak bhi nahi lagta. Yahi sawaal tay karta hai ki tumhara program online assessment me har 5 me se 1 test par crash hoga ya nahi, jahan crash us test ke liye 0 deta hai.

Interview ki shuruaat ke liye plan 3 sentences me bolo: "Dono lists kam se zyaada sorted hain, aur unme se ek khaali ho sakti hai. Main dono me se har ek par 1 pointer chalaunga aur hamesha chhota aage wala score lunga. Line 2 ke liye main score tabhi rakhunga jab wo pichhle rakhe score se alag ho."

Hal pata nahi, par dhaancha pata hai:

```
read list A, read list B -> merge with 2 pointers -> line 1 all, line 2 each value once
```

## Hal tak pahuncho

Hum 3 chhote examples haath se karte hain, phir sabse simple sahi idea se us idea tak jaate hain jo interviewer chahta hai.

**Example 1:** kamra A `35 40 40 72`, kamra B `-4 35 50 72 90`.

**Kyun ye example?** Isme kamra A ke andar repeats hain (40 do baar) aur kamron ke beech bhi (35 aur 72 dono me). Chalo haath se merge karte hain. Har list ke pehle score par ungli rakho, aur hamesha chhota lo:

```
fronts 35 | -4  -> take -4 (B)
fronts 35 | 35  -> take 35 (A)   tie: either is fine
fronts 40 | 35  -> take 35 (B)
fronts 40 | 50  -> take 40 (A)
fronts 40 | 50  -> take 40 (A)
fronts 72 | 50  -> take 50 (B)
fronts 72 | 72  -> take 72 (A)
fronts -- | 72  -> take 72 (B)   A is used up
fronts -- | 90  -> take 90 (B)
```

Line 1 ye 9 liye hue scores hain. Line 2 ke liye liye hue scores ko order me dekho: barabar scores **ek doosre ke paas** nikle, kisi bhi kamre se. To score tabhi naya hai jab wo pichhle rakhe score se alag ho: -4, 35, 40, 50, 72, 90.

**Example 2:** kamra A khaali, kamra B `10 10 20`.

**Kyun ye example?** Ye khaali list hai. Input me line `0` hai aur phir ek khaali line. Merge ko bas kamra B copy karna chahiye: `10 10 20`, aur line 2 `10 20` hai. Jo program "`a[0]` aur `b[0]` compare karo" se shuru hota hai, uske paas compare karne ko kuch nahi, aur wo crash hota hai.

**Example 3:** kamra A `5 5 5`, kamra B `1 2 5 9`.

**Kyun ye example?** Kamra A khatam ho jaata hai jabki kamra B me abhi score 9 hai. Trace karo: 1, 2 lo, phir 5 wale. Kamra A ke aakhri 5 ke baad kamra A khatam hai, par 9 abhi intezaar kar raha hai. Jo code "1 list khatam hone par" ruk jaata hai, wo use kho deta hai. Saath hi, 5 dono kamron me hai, kul 4 baar, aur line 2 par ek baar aana chahiye.

Sawaalon se nikle edge cases, code se pehle likhe hue:

- 1 list khaali, doosri list me 1 score.
- A ke saare scores B ke saare scores se neeche: poora B tail hai.
- B ke saare scores A ke saare scores se neeche: poora A tail hai.
- Dono lists me har score barabar: line 2 1 number hai.
- Dono lists me maujood ek score.

### Brute force

Bol kar socho: "Sabse simple sahi cheez hai ye bhool jaana ki lists sorted hain."

```
both = A + B
sort both                       -> line 1
take the set of both, sort it   -> line 2
```

Ye saaf taur par sahi hai: sorting har score ko order me rakhti hai, aur set har value ek baar rakhta hai. Ye khaali list bhi bina mehnat ke sambhaal leta hai, kyunki khaali list jodne se kuch nahi badalta. Iski keemat O((n + m) log(n + m)) hai. 40000 scores ke saath ye tez hai, to yahan pass ho jaata.

To ruke kyun nahi? Kyunki interview me brute force ek kadam hai, jawab nahi. Iski keemat bolo, phir bolo ki ye kya nazarandaaz karta hai: "Ye is baat ka fayda nahi uthaata ki dono lists pehle se sorted hain. Sorted input ka matlab aksar hota hai ki main ise 1 pass me kar sakta hoon." Ye sentence problem solving ka mark dila deta hai, behtar code banne se pehle hi. Ye stress test ke liye hamara checker bhi hai.

### Optimal

Sortedness ka fayda uthao. Sabse chhota score ya to kamra A ke aage hai ya kamra B ke aage, aur kahin nahi. Use lo, aur jo bacha hai uske liye bhi yahi sach hai. Isse 2 pointer merge milta hai:

```
i = 0, j = 0
while i < n or j < m:
    if j == m or (i < n and a[i] <= b[j]):
        x = a[i]; i = i + 1
    else:
        x = b[j]; j = j + 1
    append x to line 1
    if line 2 is empty or its last value != x: append x to line 2
```

3 details poora solution uthaate hain:

1. **Loop ki condition `or` hai, `and` nahi.** Hum tab tak chalte hain jab tak **kisi bhi** list me scores bache hon. Tab "tail copy karo" wala alag step hi nahi jise bhoola ja sake.
2. **Choice khatam hui list sambhaal leti hai.** Agar `j == m`, kamra B khatam hai aur hum kamra A se lete hain. Agar `i == n`, condition `i < n and ...` false hai aur hum kamra B se lete hain. Khaali list bas wo list hai jo shuru se khatam hai, to use koi khaas code nahi chahiye.
3. **Line 2 aakhri rakhi value se compare karti hai.** Barabar scores merge se saath saath nikalte hain, kisi bhi kamre se aayein. To "aakhri rakhi value se alag" ka matlab hai "naya", dono lists ke paar.

Ye sahi kyun hai? Har step par dono lists ke bache hisse sorted hain, to sabse chhota bacha score 2 aage walon me se ek hai (ya akela aage wala, jab 1 list khatam ho). Hum use lete hain. To line 1 non-decreasing order me nikalti hai aur har score theek ek baar rakhti hai, kyunki har step theek 1 pointer ko 1 aage badhata hai. Line 2 ke liye, kyunki line 1 sorted hai, ek value ki saari copies 1 block banati hain, aur hum har block ka sirf pehla rakhte hain.

Tie ka kya, jab `a[i] == b[j]`? Plain numbers ke liye fark nahi padta ki kaunsa lein: dono same score hain, aur line 1 dono tarah ek jaisi dikhti hai. Hum `<=` lete hain, to kamra A pehle jaata hai. Phir bhi ye choice bol kar batao. Agar interviewer problem ko records me badal de, jaise "har score ke saath roll number hai, aur tie par kamra A pehle", to `<=` theek wahi hai jo wo order rakhta hai, aur `<` use tod deta. Ye dikhana ki tumne tie notice kiya, jahan wo nuksaan nahi karta wahan bhi, communication ka achcha point hai.

Example 3 par loop 1 (B), 2 (B), 5 (A), 5 (A), 5 (A), 5 (B) leta hai, phir `i == 3 == n`, to 9 (B) leta hai. Line 2 1, 2, 5 aur 9 rakhti hai.

**Galat mod 1: tab tak loop jab tak dono lists me scores hon.** Bahut log merge aise seekhte hain: "jab tak `i < n` aur `j < m`, chhota lo; phir jo bacha wo copy karo". Interview ke dabaav me "phir copy karo" wala hissa aksar chhoot jaata hai. **Lekin ye galat jawab deta hai!** Example 3 par ye `1 2 5 5 5 5` aur `1 2 5` print karta hai: 9 gayab hai. Example 2 par ye 2 khaali lines print karta hai, kyunki loop kabhi chalta hi nahi. `and` ko sahi choice ke saath `or` me badalne se tail bhoolna naamumkin ho jaata hai.

**Galat mod 2: maan lo dono lists ka pehla score hai.** Jisne sawaal 1 chhoda, wo aksar line 2 ko `min(a[0], b[0])` se shuru karta hai taaki "pichhli value hamesha ho". Example 2 par `a[0]` hai hi nahi. Java me ye `ArrayIndexOutOfBoundsException` hai: runtime error. C++ me khaali `vector` ka `a[0]` padhna undefined behaviour hai: ye kachra print kar sakta hai, crash kar sakta hai, aur tumhari machine par samples pass bhi kar sakta hai. Ye saaf crash se bhi bura hai.

**Galat mod 3: har list ke andar repeats hatao, phir merge karo.** Ye efficient lagta hai: "A dedupe karo, B dedupe karo, chhoti lists merge karo". Example 1 par ye line 2 par `-4 35 35 40 50 72 72 90` print karta hai: 35 aur 72 do baar, kyunki dono kamron me hain. Ye sawaal 5 hai: "alag" ka matlab dono lists ke paar alag.

**Galat mod 4: aisa sentinel lo jo asli score ho sakta hai.** Kuch log "abhi koi value nahi" ke liye `last = 0` ya `last = -1` likhte hain. Agar 0 asli score hai aur pehla merged score 0 hai, to wo line 2 par kabhi print nahi hota. Negative marking ke saath har chhota number asli score hai. Flag, empty check, ya range ke bahar ki value use karo.

> **Note:** Interviews me sabse zyaada fail hone wale 3 galat mod isi page par hain: tail, khaali list aur "kiske paar alag?". Inme se koi bhi merge ke idea ke baare me nahi hai. Sab statement padhne ke baare me hain.

**C++.** `cin >> n` spaces aur newlines skip karta hai, to khaali line bina kisi code ke skip ho jaati hai. Scores `vector<long long>` me rakho (ya `int`; wo fit hote hain). Har output line ek `string` me banao aur ek baar print karo; har number ke baad `endl` 40000 baar flush karega.

**Java.** `BufferedReader` aur aise `StringTokenizer` se padho jo tokens khatam hone par agli line maange. Ye khaali line khud skip kar deta hai. Common shortcut `br.readLine().split(" ")` se savdhaan: khaali line par ye 1 khaali string wala array deta hai, aur `Long.parseLong("")` `NumberFormatException` phenkta hai. Dono lines `StringBuilder`s me banao.

**Python aur JavaScript.** Poora input padh kar whitespace par split karne se khaali line gayab ho jaati hai, jo hume chahiye. Scores ko `" ".join(...)` (Python) ya `.join(" ")` (JavaScript) se jodo aur ek baar likho.

## Code likho

Type karne se pehle 3 details bolo: "loop me `or`, B khatam hone par A se lo, aakhri rakhi value se compare karo." Phir chalaane se pehle ye check karo:

- Kya loop `while i < n or j < m` hai?
- Kya choice `b[j]` padhne se pehle `j == m` dekhti hai?
- Kya program kabhi seedha `a[0]` ya `b[0]` nahi padhta?
- Kya line 2 aakhri rakhe score se compare hoti hai, usi list ke pichhle score se nahi?
- Kya har line ek baar banti hai aur ek baar print hoti hai?

[[code-tabs]]

C++ code dono lists vectors me padhta hai, merge chalata hai, aur 2 result vectors ko 1 string me jodta hai. Java code dono lines `StringBuilder`s me banata hai aur "abhi kuch nahi rakha" ke liye flag `any` use karta hai. Python code 2 lists `merged` aur `distinct` bharta hai aur unhe jodta hai. Line `kept = len(distinct)` sirf isliye hai taaki dry run har step ke baad ginti dikha sake.

## Jaancho aur seekho

Pehle code ko sample 1 par chalte dekho.

[[visual:merge-dry-run]]

Merge kamra B se -4 leta hai, phir kamra A se 35 aur kamra B se 35; doosra 35 alag ginti nahi badhata. Phir kamra A se 40 aur 40 (1 nayi value), kamra B se 50, har kamre se 72 (1 nayi value), aur aakhir me kamra A khatam hone ke baad kamra B se 90. Line 1 me 9 scores hain, line 2 me 6.

**Ise kaise test karein.** Har clarify jawab ko aise test me badlo jo 1 minute me chal sake:

- Kamra A khaali: `0`, khaali line, `3`, `10 10 20` deta hai `10 10 20` aur `10 20`.
- Kamra B khaali: `5`, `0 0 0 0 0`, `0`, khaali line deta hai 5 zero aur `0`. Ye ye bhi check karta hai ki 0 kisi sentinel ki wajah se kho na jaaye.
- 1 list pehle khatam: `5 5 5` aur `1 2 5 9` ko 9 rakhna chahiye.
- A ka sab kuch B ke sab kuch se neeche, aur ulta: poori tail copy honi chahiye.
- Dono lists me same score: `3 6` aur `1 3 6 6` line 2 `1 3 6` deta hai.
- Har score barabar: `4 4 4` aur `4 4` line 2 `4` deta hai.

Socho ki har galat mod partial marks wale OA me kitna score karega. `and` loop lagbhag har test fail karta hai, kyunki lagbhag har test me tail hai: score 0 ke paas. `a[0]` wala version sirf khaali list wale tests fail karta hai, shaayad 4 me se 1 test: 75 ka score, aur koi suraag nahi kyun. Per-list dedupe har us test par fail hota hai jahan kamre koi score share karte hain. Jo bugs kuch hi tests khote hain wahi khatarnaak hain, kyunki kuch toota hua nahi dikhta.

Phir stress test: bahut saare chhote random tests, brute force 2 pointer code ke khilaaf.

```
for i in $(seq 1 500); do
  echo "$i $((i % 6)) $(((i / 6) % 6)) small" | python3 gen.py > t.in
  [ "$(head -1 t.in)" = "0" ] && [ "$(sed -n 3p t.in)" = "0" ] && continue
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Sizes 0 se 5 tak chalte hain, to khaali lists aksar aati hain, aur -5 se 5 tak ke scores bahut repeat hote hain. Doosri line wo 1 case chhodti hai jahan dono lists khaali hain, jo input me kabhi nahi hota. Hamara solution har test par brute force se mila. `and` loop wala version bilkul pehle test par fail hua.

> **Note:** Stress test ko jaan boojh kar 0 size ki lists chunne do. 1 se 100 tak ke random sizes kabhi khaali list nahi banayenge, aur us par crash hone wala bug 1000 tests ke baad bhi bach jaayega.

**Time complexity:** O(n + m). Loop ka har step 1 pointer ko 1 aage badhata hai.

**Space complexity:** 2 lists aur 2 output lines ke liye O(n + m).

Interview follow-ups:

- **Agar `k` sorted lists hon?** `k` aage wale scores ek min-heap me rakho: kul `N` scores ke liye O(N log k).
- **Agar line 2 ko dikhana ho ki har score kitni baar aata hai?** Merge karte hue har block ki lambai gino: wahi loop, ek counter ke saath jo value badalne par reset hota hai.
- **Agar sirf wo scores chahiye jo dono kamron me hain?** Wahi 2 pointers: jab aage wale barabar hon, score rakho aur dono badhao; warna chhote wale ko badhao.
- **Agar notice board ko scores sabse zyaada se sabse kam tak chahiye?** Dono pointers aakhri score par shuru karo aur peeche chalo, har baar bada peeche wala score lo. Merge karke reverse tab tak mat karo jab tak wajah na batao: ye 1 extra pass hai, jo theek hai, par interviewer dekhna chahta hai ki tum dono jaante ho.
- **Agar lists memory ke liye bahut badi hon aur 2 streams ki tarah aayein?** Merge kabhi bhi sirf 2 aage wale dekhta hai, to ye streams par O(1) memory ke saath chalta hai.

**Revision card:** `i < n` ya `j < m` tak 2 pointers; `j == m` ya `a[i] <= b[j]` hone par `a[i]` lo; line 2 `x` ko tab rakhti hai jab wo aakhri rakhi value se alag ho. O(n + m), koi `a[0]` nahi, koi tail nahi khoti.

**Mashhoor problem par idea muft hai; marks khaali list, tail aur shabd "alag" me hain, to code se pehle unke baare me poochho.**
