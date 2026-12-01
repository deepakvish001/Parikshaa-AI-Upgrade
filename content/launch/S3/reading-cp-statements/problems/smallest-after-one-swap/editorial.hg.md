## Samasya

**`n` digits ke har code `s` ke liye wo lexicographically sabse chhota code print karo jo 2 digits ke zyaada se zyaada 1 swap se mil sakta hai. Code 0 se shuru ho sakta hai.**

```
Input:
4
4
3141
5
12345
4
2121
1
7

Output:
1143
12345
1122
7
```

`3141` me sabse achhi chaal pehle digit ko aakhri `1` se swap karti hai. `12345` me koi swap madad nahi karta, to code jaisa hai waisa rehta hai. `2121` me ye chunna ki kaunsa `1` lena hai, jawab tay karta hai.

## Samasya samjho

### Reading the statement

Ye problem sahi padhne ke baad aasaan hai, aur lagbhag har galat solution 1 galat padhe shabd se aata hai. Chalo statement par pen ke saath chalte hain.

- **"lexicographically smallest".** Statement ise define karta hai: same length ke 2 codes me, jis code ki pehli alag position par chhota digit hai wo pehle aata hai. To `0999`, `1000` se pehle aata hai, kyunki position 1 par digit 0, 1 se chhota hai. Pehle farak ke baad kuch maayne nahi rakhta.
- **"The code is a label, not a number, so it may start with 0, and so may the new code."** Ye sentence hi jaal hai. Agar tum "smallest" ko "sabse chhota number" padhte ho, to tum soch sakte ho ki number 0 se shuru nahi ho sakta aur 0 ko aage laane se mana kar doge. `301` par ye `103` deta hai. Asli jawab `031` hai. Same length ke codes ke liye lexicographic order aur numeric order ek hi cheez hain, par sirf tab jab leading zeros allowed hon. Statement unhe allow karta hai, to koi special case hai hi nahi.
- **"at most once".** 0 swaps allowed hai. Agar code pehle se sabse chhota hai, to hum use bina badle print karte hain. Galat padhai "theek 1 swap" program se kuch na kuch swap karwa deti hai: `12345` par wo `12354` print karta hai.
- **"2 positions `i ≠ j`".** Koi bhi 2 positions, sirf padosi nahi. Galat padhai "2 padosi digits swap karo" ek alag problem hal karti hai.
- **"`t` test cases", "`n` ka sum `2·10^5` se zyaada nahi".** 1 test me 200000 digits ka code ho sakta hai. Tab positions ka har pair try karna lagbhag 2·10^10 swaps hai: bahut slow. Par har code ki copy sort karna har test me O(n log n) hai, aur saare tests ka sum chhota hai.
- **"Print all `n` digits, leading zeros included."** Code ko kabhi `int` ya `long long` me mat padho. 200000 digits ka code fit nahi hota, aur `031` jaisa code `31` ban kar niklega.

> **Note:** Jab bhi statement "lexicographically smallest" kahe, wo sentence dhoondho jo batata hai ki aage kya allowed hai: leading zeros, khaali strings, ya fixed length. Wahi sentence tay karta hai ki tumhe special case chahiye ya nahi.

Ab apne shabdon me. Hume digits ki ek string milti hai. Hum uske 2 characters ek baar swap kar sakte hain, ya bilkul nahi. Jitni strings tak pahunch sakte hain, unme se wo print karo jo dictionary order me pehle aati hai.

Output ke sawaal:

- Kitni lines? `t`, har test ki 1.
- Kya jawab gayab ho sakta hai? Nahi. Code khud hamesha mil sakta hai (0 swaps).
- Kya jawab unique hai? Haan. Kai swaps same string de sakte hain, par hum string print karte hain, swap nahi.

## Hal tak pahuncho

Pehle examples karte hain, edge cases list karte hain, phir brute force likhte hain, aur phir wo observation dhoondhte hain jo ise tez banaye.

**Example 1:** `3141` → `1143`.

**Kyun ye example?** Pehla digit sabse chhota nahi hai, to aage wala hissa badalna padega. Sabse chhota digit `1` hai, aur wo do baar aata hai: positions 2 aur 4 par (1 se ginte hue). Position 2 se swap karne par `1341` milta hai. Position 4 se swap karne par `1143` milta hai. Position 2 par pehle me `3` hai aur doosre me `1`, to `1143` jeet-ta hai. Aakhri copy lene se bada digit `3` bilkul end me gaya, jahan wo sabse kam nuksaan karta hai.

**Example 2:** `12345` → `12345`.

**Kyun ye example?** Digits pehle se order me hain. 2 alag digits ka koi bhi swap bade digit ko chhote se pehle rakh deta hai, to code bigad jaata hai. "At most once" hume kuch na karne deta hai, aur wahi jawab hai. Jo program swap karne par majboor hai wo `12354` print karta hai, theek 1 swap se jo best ho sakta hai, aur Wrong Answer paata hai.

**Example 3:** `301` → `031`.

**Kyun ye example?** Ye leading-zero wala case hai. Sabse chhota digit 0 hai, position 2 par. Use aage laane se `031` milta hai, aur statement code ko 0 se shuru hone deta hai. "Sabse chhota number" wali padhai uski jagah `1` ko aage laati hai aur `103` print karti hai. Dono strings me 3 digits hain; `031` pehle aata hai kyunki position 1 par 0 < 1.

**Example 4:** `2121` → `1122`.

**Kyun ye example?** "Kaunsi copy" ka ye sabse saaf test hai. Pehla `1` lene se `1221` milta hai. Aakhri `1` lene se `1122` milta hai. Pehla farak position 2 par hai: `2` ke saamne `1`.

Edge cases, kisi bhi code se pehle likhe hue:

- `n = 1`: koi swap mumkin nahi; digit print karo.
- Saare digits barabar, jaise `000`: har swap kuch nahi badalta.
- Pehle se sorted, jaise `0123` ya `1122`: bina badle print karo.
- Chahiye wale digit ki kai copies, jaise `900100`: aakhri 0 position 6 par hai, to jawab `000109` hai.
- Pehle kuch digits pehle se sahi, jaise `1321`: badlaav position 2 par hota hai, aage nahi. Jawab `1123` hai.

### Brute force

Wo sab try karo jo statement allow karta hai: code khud, aur 2 positions `i < j` ka har swap. Sabse chhoti string rakho.

```
best = s
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        c = s with c[i] and c[j] swapped
        if c < best: best = c
print best
```

Ye definition hi hai, to sahi hai. Python me comparison `c < best` bilkul lexicographic order hai. Par `n · (n − 1) / 2` swaps hain, aur har ek `n` characters ki string banata aur compare karta hai: O(n^3). O(n^2) bhi `n = 200000` par lagbhag 2·10^10 hoga. Ise hum chhote tests ke checker ki tarah rakhte hain.

### Optimal

Chalo jawab position dar position, left se dhoondhte hain, kyunki pehli position order tay karti hai.

**Step 1: zyaada se zyaada kis cheez ki ummeed kar sakte hain?** Unlimited swaps se hum digits sort kar sakte the: `goal = sorted(s)` in digits se bani sabse chhoti string hai. Hamara jawab `goal` se kabhi chhota nahi ho sakta.

**Step 2: jo prefix pehle se sahi hai.** Maan lo `i` pehli position hai jahan `s[i] ≠ goal[i]`. `i` se pehle `s` pehle se `goal` ke barabar hai, to un positions par pehle se sabse chhote mumkin digits hain. Unme se kisi ko badalna code ko sirf bigaad sakta hai ya waisa hi rakh sakta hai. To jawab `s[0..i−1]` ko rakhta hai.

Agar aisa koi `i` nahi, to `s` sorted hai aur pehle se sabse chhoti string hai. Hum use 0 swaps ke saath print karte hain.

**Step 3: position `i`.** Position `i` se aage bache digits bilkul `goal[i..]` ke digits hain, to unme sabse chhota `goal[i]` hai, aur `goal[i] < s[i]`. Hume position `i` par `goal[i]` chahiye. Wo `i` ke right me kahin hai. Har swap jo ye karta hai, position `i` par har us code ko harata hai jo ye nahi karta. To hume `s[i]` ko kisi position `j > i` se swap karna hi hai jahan `s[j] = goal[i]`.

**Step 4: kaunsa `j`?** Ye saare swaps `j − 1` tak same digits dete hain, bas position `j` par ab `s[i]` hai, jo `goal[i]` se bada hai. 2 choices `j1 < j2` compare karo. `j1 − 1` tak dono same hain. `j1` par pehli choice me `s[i]` (bada) hai aur doosri me abhi bhi `goal[i]` (chhota). To baad wala `j` behtar hai. Sabse achha `goal[i]` ki **aakhri** copy hai.

Poora algorithm:

```
goal = sorted(s)
i = first position with s[i] != goal[i]
if there is none: print s
else:
    j = last position with s[j] == goal[i]
    swap s[i], s[j]; print s
```

`1321` par: `goal = 1123`. Position 0 match karti hai. Position 1 par `3 ≠ 1`, to `i = 1` aur hume `1` chahiye. Aakhri `1` position 3 par hai. Swap se `1123` milta hai. `554433` par: `goal = 334455`, `i = 0`, hume `3` chahiye, aur aakhri `3` position 5 par hai. Jawab `354435` hai.

Chalo 1 lamba example poora karte hain, kyunki ye har step ek saath dikhata hai. `900100` lo. Sort karne par digits `goal = 000019` dete hain. Index 0 par code me `9` hai aur `goal` me `0`, to `i = 0` aur hume `0` chahiye. `0` ki 4 copies hain, indices 1, 2, 4 aur 5 par. 4 mumkin swaps dete hain:

```
swap with index 1: 090100
swap with index 2: 009100
swap with index 4: 000190
swap with index 5: 000109
```

Har baad wali choice `9` se pehle 1 aur chhota `0` rakhti hai, to har ek apne se pehle wali ko harati hai. Aakhri copy, index 5, `000109` deti hai, aur wahi jawab hai. Dhyaan do ki brute force yahan 15 swaps try karta, aur unme se 11 to aage `0` bhi nahi laate.

**Cost.** Sorting O(n log n) hai. Sirf 10 mumkin digits ke saath counting sort ise O(n) bana deta hai: har digit gino, phir digits order me likh do. Hamara C code yahi karta hai. 2 scans O(n) hain. Kul milakar har test O(n) ya O(n log n), aur `n` ka sum zyaada se zyaada 200000 hai.

**Galat mod 1: pehli copy lo.** `i` se right scan karna aur `goal[i]` ke barabar pehle digit par rukna natural lagta hai. **Lekin ye galat jawab deta hai!** `2121` par ye positions 0 aur 1 swap karta hai aur `1221` print karta hai. Sahi jawab `1122` chhote `1` ko position 1 par rakhta hai aur `2` ko end me bhejta hai. Pehli copy wala hamara Java version `3141` par `1341` aur `900100` par `090100` print karta hai, dono galat.

**Galat mod 2: leading zero nahi.** Program code ko number ki tarah treat karta hai aur sabse chhote non-zero digit ko aage rakhta hai. `301` par ye `103` print karta hai. `100` par ye `100` bina badle print karta hai, jabki jawab `001` hai. Ye sirf padhne ki galti hai: algorithm theek hai, jo rule wo maanta hai wo statement me hai hi nahi.

> **Note:** "Lexicographically smallest" aur "sabse chhota number" same length ki strings ke liye tabhi match karte hain jab leading zeros allowed hon. Agar statement unhe mana kare, to aage wale digit ko apna rule chahiye. Agar allow kare, jaise yahan, to aisa rule jodna bug hai.

**Galat mod 3: theek 1 swap.** Program tab bhi swap karta hai jab `s` pehle se sorted hai. `12345` par ye `12354` print karta hai. Dhyaan do ki ek samajhdaar "theek 1 swap" program mumkin ho to 2 barabar digits swap karega, aur `1122` bina badle print karega; wo sirf tab fail hota hai jab saare digits alag hon. Hamare tests me dono tarah ke hain, aur alag aakhri digits wale kai sorted codes.

**Galat mod 4: sirf aage dekho.** "Sabse chhota digit pehle rakho" kaafi nahi. `1321` par aage pehle se sabse chhota digit hai, aur aisa program `1321` print karta hai. Jawab `1123` hai. `goal` se alag pehli position kahin bhi ho sakti hai.

**Galat mod 5: code ko number ki tarah padho.** C++ me `long long` me `cin >> x` 20 digits par toot jaata hai aur har leading zero kho deta hai. `string` padho.

**C++.** `string s; cin >> n >> s;` phir `string goal = s; sort(goal.begin(), goal.end());`. Characters `'0'` se `'9'` sahi order me sort hote hain kyunki unke codes lagaataar hain. `swap(s[i], s[j])` characters par kaam karta hai.

**Java.** `char[] s = next().toCharArray();` aur copy par `Arrays.sort`. Java me strings badal nahi sakte, to `char[]` par kaam karo aur output ke liye use `StringBuilder` me jodo.

**Python aur JavaScript.** Code ko characters ki list me badlo, kyunki strings jagah par badal nahi sakte, aur end me wapas join karo.

## Code likho

Type karne se pehle checks:

- Kya code string ki tarah padha gaya, kabhi number ki tarah nahi?
- Kya har test ke liye `goal` dobara banta hai?
- Jab `s`, `goal` ke barabar ho, kya program `s` bina badle print karta hai?
- Kya `j` ki khoj right end se shuru hoti hai?
- Kya saare `n` digits print hote hain, leading zeros ke saath?

[[code-tabs]]

C++ code `s` ki copy sort karta hai, jab tak `s[i] == goal[i]` hai `i` ko chalata hai, phir `j` ko `n − 1` se neeche `goal[i]` ki aakhri copy tak chalata hai aur swap karta hai. Java code `char[]` arrays par wahi karta hai. Python code characters ki list aur end me `"".join` use karta hai. Har program 1 output buffer me har test ki 1 line jodta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: codes `3141`, `12345`, `2121` aur `7`.

[[visual:one-swap-dry-run]]

`3141` ke liye `goal`, `1134` hai. Position 0 pehle se alag hai, to koi `match` step nahi hota: hume `1` chahiye, aur aakhri `1` index 3 par hai. Swap `1143` deta hai. `12345` ke liye har position `goal` se match karti hai, `i` 5 tak chalta hai, aur kuch swap nahi hota. `2121` ke liye `goal`, `1122` hai, pehla farak index 0 par hai, aakhri `1` index 3 par hai, aur hume `1122` milta hai. `7` ke liye akeli position match karti hai, aur `7` print hota hai.

Submit karne se pehle samples chalao aur har character compare karo, leading zeros ke saath. Phir edge cases haath se:

- `000`: `goal = 000`, koi farak nahi, `000` print hota hai.
- `1000`: `goal = 0001`, `i = 0`, hume 0 chahiye, aakhri 0 index 3 par hai, to `0001`.
- `9876543210`: `i = 0`, hume 0 chahiye, wo index 9 par hai: `0876543219`.

Phir brute force ke saamne stress test:

```
for i in $(seq 1 300); do
  echo "$i 4 8 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Har input me `0` se `2` tak ke 8 digits ke 4 codes hain. Sirf 3 alag digits ke saath, chahiye wale digit ki lagbhag hamesha kai copies hoti hain, to "kaunsi copy" baar baar test hota hai. Reference saare 300 par brute force se match hua. Pehli copy wala version pehle hi seed par fail hua.

> **Note:** String problem ke liye chhote alphabet wala stress test saare 10 digits wale se bahut jaldi bugs dhoondhta hai. Repeat hone wale characters hi wo jagah hain jahan "pehla" aur "aakhri" alag hone lagte hain.

**Time complexity:** sort ke saath har test O(n log n), counting sort ke saath O(n); dono tarah poore input par O(sum of n), chhote factors chhod kar.

**Space complexity:** copy `goal` ke liye O(n).

Dilchasp observations:

- **Sorted string hi target hai.** "Swaps ke saath sabse chhota" problems aksar is sawaal se shuru hoti hain ki unlimited swaps se sabse chhoti string kya hai, aur phir 1 swap kitna paas le jaata hai.
- **Pehla farak hi kaam karne ki akeli jagah hai.** Usse pehle kuch behtar nahi ho sakta; uske baad kuch utna maayne nahi rakhta.
- **Aakhri copy, pehli nahi.** Jo digit position `i` chhodta hai wo bada hai, to use jitna ho sake right me girna chahiye.
- **"At most" me 0 bhi aata hai.** Jab bhi statement "at most `k`" operations kahe, wo case check karo jahan 0 operations best hain.

Har galat program ko kaunsa verdict milta hai? Saare 3 ko Wrong Answer, par alag tests par, isliye tests saare cases milaate hain. Pehli copy wala program sample 1 par fail hota hai (`3141` aur `2121`). "Theek 1 swap" wala program bhi sample 1 par fail hota hai (`12345`). "Leading zero nahi" wala program sample 1 pass karta hai aur sample 2 par fail hota hai (`301`). Jo program code ko `long long` me padhta wo bhi sample 2 par fail hota, kyunki `000` `0` ki tarah print hota.

Humne ise kaise test kiya:

- Brute force ne har chhota test check kiya, unme se kai sirf digits 0, 1 aur 2 ke saath.
- Non-zero pehle digit aur kai zeros wale codes "leading zero nahi" wali padhai pakadte hain.
- Alag aakhri digits wale sorted codes "theek 1 swap" pakadte hain.
- 200000 digits ke codes speed check karte hain, aur ye ki code kabhi number ki tarah nahi padha jaata.

Aam galtiyan:

- Chahiye wale digit ki pehli copy se swap karna.
- Wo leading zero mana karna jo statement allow karta hai.
- Swap karna jab koi swap madad nahi karta.
- Code ko integer type me padhna.

Is chapter ki related problems: `non-decreasing-fix` (ek aur "jahan order pehli baar toota wahan theek karo" problem) aur `yes-in-any-case` (ek aur output rule jise zyaada sochna aasaan hai).

Interview follow-ups:

- **Agar sabse bada code chahiye?** `goal` ko ghatte order me sort karo, aur phir se aakhri copy lo, usi wajah se: jo chhota digit position `i` chhodta hai use jitna ho sake right me girna chahiye.
- **Agar leading zeros mana hote?** Tab position 0 par sabse chhota non-zero digit hona chahiye, aur position 1 se baaki rule wahi rehta hai. Ye bilkul galat mod 2 wala program hai: us statement ke liye sahi, is ke liye galat.
- **Agar `k` swaps allowed hon?** Step dohraao: har swap agli position theek karta hai jahan `s`, `goal` se alag hai, phir se chahiye wale digit ki aakhri copy ke saath.

**Revision card:** `goal = sorted(s)`; pehla `i` dhoondho jahan `s[i] ≠ goal[i]`; agar nahi mila, `s` print karo; warna `s[i]` ko us aakhri `j` se swap karo jahan `s[j] = goal[i]`. Leading zeros allowed, at most 1 swap matlab 0 bhi theek hai, code ko kabhi number ki tarah mat padho.

**Sorted code se compare karo, pehla farak chahiye wale digit ki aakhri copy se theek karo, aur yaad rakho ki "at most once" me kuch na karna bhi shaamil hai.**
