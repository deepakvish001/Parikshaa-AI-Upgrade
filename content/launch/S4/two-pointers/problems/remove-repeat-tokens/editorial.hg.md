## Samasya

**`n` token numbers `a[1..n]` non-decreasing order me diye hain. Har number ki pehli copy usi array ke aage, order me, rakho. Print karo kitne numbers rakhe gaye, phir wo numbers.**

```
Input:
8
3 3 5 7 7 7 9 12

Output:
5
3 5 7 9 12
```

Reader ne token 3 do baar aur token 7 teen baar padha. Har number ek baar rakhne par 3, 5, 7, 9 aur 12 bachte hain: 5 numbers.

## Samasya samjho

Turant code par mat koodo. Task aasan lagta hai, "repeats hatao", par statement ke 3 chhote shabd tay karte hain ki ise kaise karna hai.

- **Sorted.** Numbers non-decreasing order me aate hain. To 1 number ki saari copies **ek doosre ke paas**, 1 block me khadi hain. Ek 7 aaye, phir 9, phir dobara 7, aisa kabhi nahi ho sakta.
- **In place.** Hum doosri list nahi banate. Rakhe hue numbers **usi array ke aage** khatam hone chahiye, boxes `a[0], a[1], ..., a[k - 1]` me (code me 0-based).
- **Pehli copy, order me.** Har number ki 1 copy rakhte hain, aur rakhe hue numbers apne asli order me rehte hain. List sorted hai, to wo order badhta hua hai.

Print kya karte hain? 2 lines: ginti `k`, phir `k` rakhe hue numbers. `a[k - 1]` ke baad ke boxes me kuch bhi ho sakta hai; hum unhe bas print nahi karte. Classic in-place routine ka contract bhi yahi hai: wo `k` lautata hai, aur sirf pehle `k` boxes jawab hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, a (sorted) -> move each new number to the front -> k = how many are kept -> print k, then a[0..k-1]
```

> **Note:** Jab task "in place" kahe, to poochho ki baad me caller kya padhega. Yahan wo sirf pehle `k` boxes padhta hai. Baaki array tumhari khaali jagah hai, aur use saaf karne ki zaroorat nahi.

### Input ke baare me sawaal

- Kitne numbers? **1 se 10^5 tak.** To `n = 1` ho sakta hai, aur tab compare karne ko kuch nahi.
- Kya list sorted hai? **Haan, non-decreasing.** Barabar numbers paas-paas hain.
- Ek number kitna bada? **1 se 10^9 tak.** Ye `int` me fit hota hai, par hum `long long` / `long` me padhte hain, jiska koi kharcha nahi.
- Kya har number same ho sakta hai? **Haan.** Tab `k = 1`.
- Kya har number alag ho sakta hai? **Haan.** Tab `k = n`, aur array nahi badalta.

### Output ke baare me sawaal

- Kya `k` 0 ho sakta hai? **Nahi.** `n ≥ 1`, aur pehla number hamesha rakha jaata hai.
- Kya doosri line kabhi khaali hai? **Nahi,** isi wajah se.
- Kya kai output sahi ho sakte hain? **Nahi.** Rakhe hue numbers badhte order me alag values hain.

Chhote sawaal, par ye code ko shakal dete hain: rakhe hisse ki shuruaati value, `n = 1` par kya hota hai, aur theek kya print hota hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 8`, numbers `3 3 5 7 7 7 9 12` → `5`, phir `3 5 7 9 12`.

**Kyun ye example?** Isme 2 ka block (3s), 3 ka block (7s), aur unke beech aur baad akele numbers hain, bilkul aakhir me ek akela number bhi. Wahi aakhri 12 ek aam galti dikhata hai.

**Example 2:** `n = 4`, numbers `6 6 6 6` → `1`, phir `6`.

**Kyun ye example?** Har number same hai. Sirf pehla rakha jaata hai, aur baaki poora array repeats hai.

**Example 3:** `n = 1`, number `42` → `1`, phir `42`.

**Kyun ye example?** Compare karne ke liye koi padosi nahi. Jo code doosra number maujood hai ye check kiye bina use dekhta hai, wo yahan crash hota hai.

Chalo Example 1 par index 0 se shuru karte hain aur waise karte hain jaise koi insaan desk par karega: har number padho aur tay karo ki wo naya hai ya nahi.

- Index 0: 3. Pehla number hamesha naya hai. Rakhe: `3`.
- Index 1: 3. Aakhri rakhe number, 3, ke barabar. Chhodo.
- Index 2: 5. 3 se alag. Naya. Rakhe: `3 5`.
- Index 3: 7. 5 se alag. Naya. Rakhe: `3 5 7`.
- Index 4: 7. 7 ke barabar. Chhodo.
- Index 5: 7. 7 ke barabar. Chhodo.
- Index 6: 9. 7 se alag. Naya. Rakhe: `3 5 7 9`.
- Index 7: 12. 9 se alag. Naya. Rakhe: `3 5 7 9 12`.

5 numbers rakhe gaye.

Observations:

- **Number tabhi naya hai jab wo aakhri rakhe number se alag ho.** List sorted hai, to kabhi aur peeche dekhne ki zaroorat nahi. Jo number kisi purane rakhe value ke barabar ho, wo aakhri rakhe ke bhi barabar hoga.
- **Rakhi hui list padhe hue hisse se kabhi lambi nahi hoti.** `i + 1` numbers padhne ke baad hum zyada se zyada `i + 1` rakh chuke hain. To rakhi hui list array ke us aage wale hisse me fit hoti hai jo hum padh chuke. Wahan likhna kabhi aisa number nahi mitaata jiski abhi zaroorat hai.
- **Har number ek baar padha jaata hai.** Peeche jaana nahi.

Doosra observation hi "in place" ko mumkin banata hai. Ek hi array me do positions chalti hain: ek padhti hai, ek likhti hai, aur likhne wali kabhi padhne wali se aage nahi hoti.

### Brute force

2 seedhe tareeke hain, aur har ek me ek dikkat hai.

Pehla **nayi list** banata hai:

```
kept = empty list
for each number v in a:
    if kept is empty or the last of kept != v:
        append v to kept
print length of kept, then kept
```

Ye sahi aur tez hai, O(n). Yahi hamara `brute.py` hai. Par ye `n` numbers tak ki doosri list use karta hai, aur statement kehta hai ki kaam usi array me ho. Interview me interviewer ye jawab maan lega aur phir kahega: "ab extra list ke bina".

Doosra in place rehta hai, har repeat ko **delete** karke aur uske baad ka sab kuch 1 box left khiskaakar:

```
i = 1
while i < length:
    if a[i] == a[i - 1]:
        delete a[i] (shift a[i + 1 ..] left by 1)
    else:
        i = i + 1
```

Ye sahi hai aur doosri list use nahi karta. Par har delete `n` tak numbers khiskaata hai. Example 2 me, 1 number ki `n` copies ke saath, `n - 1` deletes hain, har ek lagbhag poora array khiskaata hai. `n = 10^5` par ye lagbhag `10^5 · 10^5 / 2 = 5 · 10^9` moves hain. Ye time limit se bahut upar hai. C++ me `vector::erase`, Python me `list.pop(i)` aur Java me `ArrayList.remove(i)` sab aise hi khiskaate hain, to unka loop chupchaap quadratic hai.

> **Note:** Array ke beech se ek delete O(n) hai, chahe wo code ki 1 line ho. Deletes ka loop O(n^2) hai. Jab loop ke andar `erase`, `remove(i)` ya `pop(i)` dikhe, to shifts gino.

### Optimal

Usi array me 2 indices rakho:

- **`slow`**: **aakhri rakhe number** ka index. Rakhi hui list `a[0..slow]` hai.
- **`fast`**: abhi **padhe ja rahe** number ka index.

Shuru me `a[0]` rakha hua hai, to `slow = 0`, aur padhna `fast = 1` se shuru hota hai. Har `fast` ke liye:

- Agar `a[fast] == a[slow]`, to ye aakhri rakhe number ka repeat hai. Kuch mat karo; `fast` aage badhta hai.
- Agar `a[fast] != a[slow]`, to ye naya hai. `slow` ko 1 kadam badhao aur wahan copy karo: `slow++`, `a[slow] = a[fast]`.

Aakhir me rakhi hui list `a[0..slow]` hai, to `k = slow + 1`.

Chalo Example 1, `3 3 5 7 7 7 9 12` (index 0 se 7) par chalte hain:

- Shuru: `slow = 0` pehle 3 par.
- `fast = 1`: 3 vs `a[0] = 3`. Same. Chhodo.
- `fast = 2`: 5 vs 3. Naya. `slow = 1`, `a[1] = 5`. Aage: `3 5`.
- `fast = 3`: 7 vs `a[1] = 5`. Naya. `slow = 2`, `a[2] = 7`. Aage: `3 5 7`.
- `fast = 4`: 7 vs `a[2] = 7`. Same. Chhodo.
- `fast = 5`: 7 vs 7. Same. Chhodo.
- `fast = 6`: 9 vs 7. Naya. `slow = 3`, `a[3] = 9`. Aage: `3 5 7 9`.
- `fast = 7`: 12 vs 9. Naya. `slow = 4`, `a[4] = 12`. Aage: `3 5 7 9 12`.

`k = slow + 1 = 5`. Array me ab `3 5 7 9 12 7 9 12` hai. Aakhri 3 boxes bache hue hain, aur hum unhe print nahi karte.

Example 2 doosra sira hai. `slow = 0` pehle 6 par, aur `fast` 6, 6 aur 6 padhta hai. Har ek `a[0]` ke barabar hai, to kuch nahi likha jaata aur `slow` kabhi nahi hilta. `k = 1`, aur hum `1` aur `6` print karte hain. Array nahi badla, aur ye theek hai: uska pehla box hi poora jawab hai.

Example 3 ko koi khaas code nahi chahiye: `n = 1` par loop `fast = 1; fast < 1` kabhi nahi chalta, `slow` 0 rehta hai, aur `k = 1`. Hum `1` aur `42` print karte hain.

**Ye sahi kyun hai?** Har pal `a[0..slow]` me `a[0..fast - 1]` ki har alag value ek baar, order me, hai. Shuru me ye sach hai (`a[0]` akela). Jab `a[fast]` `a[slow]` ke barabar hai, to wo value pehle se hamare paas hai, aur kuch nahi badalta. Jab alag hai, to list sorted hai, isliye `a[fast]` har rakhi value se bada hai, yaani naya hai, aur wo unke theek baad jaata hai. `slow + 1` par likhna safe hai, kyunki `slow + 1 ≤ fast`: wo box padha ja chuka hai.

Ab lalchaane wale galat raaste.

Pehla hai har number ko **agle** se compare karna: "`a[i]` rakho agar `a[i] != a[i + 1]`". Ye swabhavik lagta hai, kyunki ye har block ka ant dhoondhta hai. Loop ko `i = n - 2` par rukna padta hai taaki `a[i + 1]` maujood ho. **Lekin ye galat jawab hai!** Aakhri number kabhi nahi rakha jaata, kyunki wo loop ke kisi `i` ke liye `a[i]` nahi banta. Example 1 par ye `4` aur `3 5 7 9` print karta hai, 12 ke bina. Example 3 par ye `0` aur khaali line print karta hai. Seekh: **aakhri rakhe** number se compare karo, jo hamesha maujood hai, aise padosi se nahi jo shayad na ho.

Doosra hai `n = 1` bhool jaana. Jo learner jaanta hai ki `a[0]` hamesha rakha jaata hai, wo `do { ... } while (fast < n);` loop likh sakta hai. Do-while shart check karne se pehle apna body ek baar chalata hai, to 1 number ke saath ye `a[1]` padhta hai. Java me ye `ArrayIndexOutOfBoundsException` phenkta hai; C++ me array ke bahar padhta hai, jo undefined behaviour hai. Example 3 ise pakadne ke liye hai. Plain `for` ya `while` jo pehle check karta hai, safe hai.

Teesra hai compact karne ke baad **poora array** print karna. `k` sahi hai, par doosri line me `n` numbers hain: rakha hua hissa aur bache hue. Example 1 par ye `3 5 7 9 12 7 9 12` print karta hai. Bache hue saaf nahi kiye jaate, aur unhe print nahi hona chahiye.

> **Note:** Slow pointer jawab ka ant hai, aur fast pointer padhe hue input ka ant. 2 roles saaf rakho, to is pattern ke zyaadatar bugs gaayab ho jaate hain: jo **rakha** usse compare karo, jo **rakha** uske theek baad likho, aur jo **rakha** wahi print karo.

**C++: slow likhta hai, fast padhta hai.**

```cpp
int slow = 0;
for (int fast = 1; fast < n; fast++) {
    if (a[fast] != a[slow]) {
        slow++;
        a[slow] = a[fast];
    }
}
int k = slow + 1;
cout << k << "\n";
for (int i = 0; i < k; i++) cout << (i ? " " : "") << a[i];
cout << "\n";
```

Loop `fast = 1` se shuru hota hai, to `n = 1` par kuch nahi karta. Print `k` par rukta hai, `n` par nahi.

**Java: wahi, output ke liye `StringBuilder` ke saath.**

```java
int slow = 0;
for (int fast = 1; fast < n; fast++) {
    if (a[fast] != a[slow]) {
        slow++;
        a[slow] = a[fast];
    }
}
int k = slow + 1;
StringBuilder out = new StringBuilder();
out.append(k).append('\n');
for (int i = 0; i < k; i++) {
    if (i > 0) out.append(' ');
    out.append(a[i]);
}
System.out.println(out);
```

10^5 tak numbers print hote hain, to hum unhe `StringBuilder` me jama karke ek baar print karte hain. `System.out.print` ko 10^5 baar bulaana kaafi dheema hai.

## Code likho

Loop 5 lines ka hai. Pehle sanity checks:

- Kya `slow` 0 se shuru hota hai, kyunki `a[0]` hamesha rakha jaata hai?
- Kya `fast` 1 se shuru hota hai aur `n` se pehle rukta hai?
- Kya comparison `a[slow]`, aakhri rakhe number, se hai, `a[fast + 1]` se nahi?
- Kya copy se **pehle** `slow` badhta hai, taaki naya number aakhri rakhe ke baad jaaye?
- Kya `k = slow + 1` hai?
- Kya sirf `a[0..k - 1]` print karte ho?
- Kya `n = 1` `1` aur wo number print karta hai?

[[code-tabs]]

Saare 5 programs padhe hue array par wahi slow aur fast loop chalate hain, bina doosri list ke. C++ aur Java poora output pehle ek string me banate hain, phir ek baar print karte hain. C `printf` use karta hai, pehle ke alawa har number se pehle space ke saath. JavaScript pehle `k` numbers slice karke spaces se jodta hai. Python `a[:k]` ke saath wahi karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur rakhe hisse ko aage badhte dekhte hain.

[[visual:metro-tokens-dry-run]]

`fast` index 1 se 7 tak jaata hai. 4 baar use naya number milta hai (5, 7, 9 aur 12) aur wo use aakhri rakhe ke theek baad likhta hai. 3 baar use repeat milta hai aur wo chhod deta hai. Array ka aage ka hissa `3 5 7 9 12` ban jaata hai.

**Time complexity:** O(n). `fast` 1 se `n - 1` tak ek baar chalta hai, aur har kadam 1 comparison aur zyada se zyada 1 copy karta hai. `slow` sirf aage badhta hai aur kabhi `fast` se aage nahi jaata. `n = 10^5` par ye lagbhag 10^5 kadam hain, delete-aur-shift tareeke ke lagbhag 5 · 10^9 shifts ke saamne.

**Space complexity:** O(1) extra. Jawab input array ke andar banta hai. (Input padhne ko khud O(n) chahiye, hamesha ki tarah.)

Dilchasp observations:

- **Sorted "pehle dekha?" ko "aakhri rakhe jaisa?" bana deta hai.** Sorting ke bina har value yaad rakhne ke liye set chahiye hota.
- **Likhne wala kabhi padhne wale se aage nahi jaata.** Har kadam `slow ≤ fast`, to `slow` par likhna kabhi aisa number nahi mitaata jo abhi padha nahi.
- **In place ka matlab saaf kiya hua nahi.** `k - 1` ke baad ke boxes apni purani values rakhte hain; contract sirf pehle `k` print karna hai.
- **Wahi 2-pointer shakal kai kaam karti hai.** Zeros ko ant me le jaana, zyada se zyada 2 copies rakhna, di hui value hatana: ek padhne wala, ek likhne wala, aur kab likhna hai ka niyam.

Humne kaise test kiya:

- Brute force ne, nayi list banakar, har chhota test check kiya.
- Jin tests me aakhri number repeats ke lambe block ke baad ek baar aata hai, wo "agle se compare" wala loop pakadte hain jo aakhri number gira deta hai.
- `n = 1` wale tests do-while loop pakadte hain jo `a[1]` padhta hai.
- Kam alag values aur kai repeats wale tests rakha hua hissa array se bahut chhota banate hain, to saare `n` boxes print karna pakda jaata hai.
- Jin tests me har number same hai, aur jin me har number alag hai, wo dono sire check karte hain: `k = 1` aur `k = n`.
- 10^5 numbers wale tests speed aur output size check karte hain.

Aam galtiyan:

- `a[i + 1]` se compare karna aur aakhri number bhool jaana.
- `a[fast - 1]` se compare karna aur `a[slow]` par likhna, bina soche ki kaunsa box badla. (Yahan sanyog se chal jaata hai, par kamzor hai.)
- `slow` par likhkar phir use badhana, jo aakhri rakhe number ko mita deta hai.
- Do-while loop use karna, ya `n` check kiye bina `a[1]` padhna.
- Saare `n` numbers print karna, ya `slow + 1` ki jagah `slow` print karna.
- `erase` ya `remove(i)` se repeats ek-ek karke delete karna, jo O(n^2) hai.

Is chapter ki related problems: `move-zeros-keep-order` (wahi padhne aur likhne wala, non-zeros rakhna), `remove-duplicates-at-most-twice` (rakhe hisse me 2 jagah peeche wale number se compare), aur `common-in-two-sorted` (2 sorted lists, 2 padhne wale, 1 likhne wala).

Interview follow-ups:

- **Agar har number zyada se zyada do baar reh sakta ho?** `a[fast]` ko `a[slow]` ki jagah `a[slow - 1]` se compare karo, aur `slow` 1 se shuru karo. Wo `remove-duplicates-at-most-twice` hai.
- **Agar list sorted na ho?** Repeats ab paas-paas nahi. Dekhi hui values ka hash set use karo, ya agar order badal sakta hai to pehle sort karo.
- **Agar list linked list ho?** Wahi idea `next` links badalkar kaam karta hai: node chhodo jab uski value aakhri rakhe node ki value ke barabar ho.
- **Agar ye bhi batana ho ki har number ki kitni copies thi?** `fast` chalte hue gino: jab naya number shuru ho, pichhle block ki length `fast` minus us block ki shuruaat hai.
- **Kya kuch repeat na ho to copy se bach sakte ho?** Sirf tab copy karo jab `slow + 1 != fast`. Isse writes bachte hain, jo dheemi memory par maayne rakhta hai, par time complexity wahi hai.

**Revision card:** `slow = 0`; `fast` 1 se `n - 1` tak: agar `a[fast] != a[slow]`, `slow++`, `a[slow] = a[fast]`. `k = slow + 1`; `a[0..k - 1]` print karo. O(n), O(1) extra.

**1 array me ek padhne wala aur ek likhne wala: jo rakha usse compare karo, jo rakha uske theek baad likho, aur sirf jo rakha wahi print karo.**
