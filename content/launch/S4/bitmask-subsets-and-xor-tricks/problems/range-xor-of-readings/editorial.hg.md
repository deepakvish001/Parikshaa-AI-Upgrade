## Samasya

**`n` readings `a[1..n]` aur `q` sawaal `l r` diye hain. Har sawaal ke liye 2 numbers print karo: readings `l` se `r` ka XOR, aur baaki saari readings ka XOR. Koi reading na ho to XOR 0 hai.**

```
Input:
6
5 3 6 1 7 2
4
2 4
1 6
3 3
5 6

Output:
4 0
4 0
6 2
5 1
```

`2 4` ke liye block `3 ^ 6 ^ 1 = 4` hai, aur baaki readings 1, 5 aur 6 hain: `5 ^ 7 ^ 2 = 0`. `1 6` ke liye block poora log hai, jiska XOR bhi 4 hai, aur baaki khaali hai, to 0. `3 3` ke liye block akeli reading 6 hai, aur baaki `5 ^ 3 ^ 1 ^ 7 ^ 2 = 2`. `5 6` ke liye block `7 ^ 2 = 5` hai, aur baaki `5 ^ 3 ^ 6 ^ 1 = 1`.

## Samasya samjho

Pehle pakka kar lete hain ki XOR karta kya hai, kyunki poora solution uski 2 properties par tika hai.

2 numbers ka XOR bit by bit chalta hai. Bits right se 0 se number hote hain (bit 0 1s wala digit hai). **`x ^ y` ka bit `b` theek tab 1 hai jab `x` ka bit `b` aur `y` ka bit `b` alag hon.** To `5 ^ 3`: 5 `101` hai, 3 `011` hai; bit 0 me 1 aur 1, same, to 0; bit 1 me 0 aur 1, alag, to 1; bit 2 me 1 aur 0, alag, to 1. Result `110` hai, yaani 6.

Kai numbers ka XOR yahi cheez baar baar lagaana hai, aur order se farak nahi padta. Lambe XOR ko dekhne ka ek saaf tareeka: **result ka bit `b` theek tab 1 hai jab inputs me se odd ginti me bit `b` set ho.** Har 1 bit ko palat deta hai, aur even ginti ke palte cancel ho jaate hain.

Wo 2 properties jin par hum tikenge:

- **`x ^ x = 0`.** Har bit khud jaisa hai, to kuch alag nahi. Koi value khud se XOR hokar gayab ho jaati hai.
- **`x ^ 0 = x`.** 0 ke saath XOR kuch nahi badalta. Isi liye koi reading na ho to XOR 0 hai: 0 XOR ki "kuch mat karo" value hai, jaise jod ke liye 0.

Dono ko milao aur key fact milta hai: **XOR khud ka undo hai.** Agar `c = x ^ y`, to `c ^ y = x ^ y ^ y = x ^ 0 = x`. XOR se `y` hataane ke liye `y` ko phir se XOR karo. Sum me tum ghatate; XOR me tum XOR karte ho.

Ab task. Har sawaal ke liye humein 2 cheezein chahiye:

- **Block:** `a[l] ^ a[l + 1] ^ ... ^ a[r]`. Dhyaan do ki dono sire shaamil hain, aur `l = r` 1 reading ka block hai.
- **Baaki:** readings `1 .. l - 1` aur `r + 1 .. n` ka XOR. Jab block poora log ho, to baaki me koi reading nahi, aur uska XOR 0 hai.

Shaayad tum plain block XOR pehle mil chuke ho, prefix sums chapter me. Ye problem doosra number jodti hai, aur doosre number me hi "XOR khud ka undo hai" wala fact asli chamakta hai.

Solution ka dhaancha:

```
read a -> build px[0..n] once -> for each question: block from 2 prefix values -> rest from the total and the block
```

> **Note:** XOR me koi "minus" nahi hota. XOR se koi hissa nikaalne ke liye us hisse ko phir se XOR karo. Sums ki har aadat, jaise `total - part`, ko `total ^ part` me badalna padta hai.

### Input ke baare me sawaal

- Kitni readings? **1 se 10^5 tak.**
- Reading kitni badi? **0 se `2^30 - 1` tak.** Aisi values ke XOR me position 30 ya upar kabhi bit nahi hota, to wo `2^30` se neeche rehta hai aur 32-bit `int` me aata hai. Overflow kabhi mumkin nahi, kyunki XOR kabhi carry nahi karta.
- Kitne sawaal? **1 se 10^5 tak.**
- Kya positions 1-based hain? **Haan,** readings 1 se `n` tak numbered hain, aur `1 ≤ l ≤ r ≤ n`.

### Output ke baare me sawaal

- Kitni lines? **Theek `q`,** har ek me 2 numbers space se alag.
- Kya block ya baaki 0 ho sakta hai? **Haan.** Baaki 0 hai jab block poora log ho. Par khaali na hone par bhi koi bhi number 0 ho sakta hai: `3 ^ 3 = 0`, aur upar wale pehle sawaal me baaki bhi 0 hai.

Ab task pata hai. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** readings `5 3 6 1 7 2`, sawaal `2 4`, `1 6`, `3 3`, `5 6` → `4 0`, `4 0`, `6 2`, `5 1`.

**Kyun ye example?** Isme beech ka ek block hai jiska baaki 0 hai jabki baaki khaali nahi, poora log (khaali baaki), 1 reading ka block, aur right sire par ek block. Isme 1 se shuru hone wale sawaal bhi hain aur wo bhi jo wahan se shuru nahi hote.

**Example 2:** 1 reading `9`, sawaal `1 1` → `9 0`.

**Kyun ye example?** Sabse chhota log. Block poora log hai aur baaki khaali. Jo program position `l - 1 = 0` ko galat padhta hai, ya end ke 1 box aage padhta hai, wo yahan pakda jaata hai.

**Example 3:** readings `8 8 8 8`, sawaal `1 2`, `2 4`, `1 4` → `0 0`, `8 8`, `0 0`.

**Kyun ye example?** Barabar readings jodiyon me cancel hoti hain. 2 aathon ka block 0 hai, 3 ka 8. Total 0 hai, to baaki hamesha block ke barabar hai. Aur jo program baaki ko `total - block` se nikaale wo `2 4` ke liye `-8` print karta hai, aisa number jo koi XOR kabhi nahi ho sakta.

Chalo Example 1 par index 0 se shuru karte hain, sawaal `2 4` ke liye, aur use haath se binary me karte hain.

```
a[2] = 3 = 011
a[3] = 6 = 110
a[4] = 1 = 001
```

Bit 0: readings 3 aur 1 me hai, 2 me, even, to 0. Bit 1: readings 3 aur 6 me hai, even, to 0. Bit 2: sirf 6 me hai, odd, to 1. Block `100` hai, yaani 4. Baaki `5 ^ 7 ^ 2` hai: `101`, `111`, `010`. Bit 0: 5 aur 7, even, 0. Bit 1: 7 aur 2, even, 0. Bit 2: 5 aur 7, even, 0. Baaki 0 hai. Ye pehli line hai, `4 0`.

Observations:

- **Har sawaal ko ek range par XOR chahiye,** aur ranges ek sawaal se doosre tak bahut overlap karti hain.
- **Poore log ka XOR, total, har sawaal ke liye same hai.** Aur block aur baaki milkar poora log hain.
- **To `block ^ rest = total`,** aur undo rule se, **`rest = total ^ block`**. Block mil gaya to baaki 1 aur XOR ka hai.
- **Values kabhi badhti nahi,** to overflow ki koi chinta nahi.

### Brute force

Seedha tareeka wahi karta hai jo sawaal kehta hai: poore log par chalo, block ke andar ki har reading ko 1 variable me XOR karo aur bahar ki har reading ko doosre me.

```
for each question (l, r):
    inside = 0, rest = 0
    for i = 1 to n:
        if l <= i <= r: inside = inside ^ a[i]
        else:           rest = rest ^ a[i]
    print inside, rest
```

Ye saaf taur par sahi hai: har reading 2 me se theek 1 group me jaati hai.

Kitna slow hai? Har sawaal saari `n` readings par chalta hai, to `n · q` steps. Limits par ye `10^5 · 10^5 = 10^10` XORs hain. C++ me 10^9 simple steps per second par bhi ye lagbhag 10 seconds hai, 1 second ki limit ke mukable. Aur ye sirf dohraav hai: sawaal ke baad sawaal hum wahi readings phir XOR karte hain. Chhote tests check karne ke liye yahi brute force use hota hai, `brute.py`.

### Optimal

Dohraav wahi hai jo tumne sums ke saath dekha, aur ilaaj bhi wahi: ek **prefix array**, bas plus ki jagah XOR. Maano

```
px[0] = 0
px[i] = px[i - 1] ^ a[i]      // px[i] = a[1] ^ a[2] ^ ... ^ a[i]
```

`px[i]` pehli `i` readings ka XOR hai, aur `px[0]`, koi reading nahi ka XOR, 0 hai.

Ab `px[r] ^ px[l - 1]` dekho. Pehla readings `1 .. r` rakhta hai, doosra readings `1 .. l - 1`. Readings `1 .. l - 1` **dono** me hain, to har ek XOR me do baar aati hai, aur `x ^ x = 0` unhe hata deta hai. Readings `l .. r` sirf `px[r]` me hain, ek baar, to wo rehti hain. To:

```
block = px[r] ^ px[l - 1]
rest  = px[n] ^ block
```

Doosri line phir undo rule hai: `px[n]` poora log hai, aur block ko doosri baar XOR karne se block ki readings cancel ho jaati hain, aur theek baaki bachta hai. Poore log ke liye `block = px[n]`, aur `rest = px[n] ^ px[n] = 0`, khaali XOR, jaise statement chahta hai. Koi special case nahi chahiye.

Ye sum wale version `pre[r] - pre[l - 1]` jaisa hi dikhta hai. Farak sirf operator ka hai, aur wajah bhi same hai: "dono sire minus common prefix". Sum me common prefix ghata kar hataya jaata hai. XOR me XOR karke, kyunki do baar XOR karna bilkul na karne jaisa hai.

Chalo Example 1 chalaate hain. Readings `5 3 6 1 7 2` hain.

```
i:      0   1   2   3   4   5   6
a[i]:   -   5   3   6   1   7   2
px[i]:  0   5   6   0   1   6   4
```

Kuch check karo: `px[2] = 5 ^ 3 = 6`, `px[3] = 6 ^ 6 = 0` (readings 1 se 3 poori tarah cancel), `px[6] = 6 ^ 2 = 4`. Total `px[6] = 4` hai.

- `2 4`: block `px[4] ^ px[1] = 1 ^ 5 = 4`, baaki `4 ^ 4 = 0`. `4 0` print karo.
- `1 6`: block `px[6] ^ px[0] = 4 ^ 0 = 4`, baaki `4 ^ 4 = 0`. `4 0` print karo.
- `3 3`: block `px[3] ^ px[2] = 0 ^ 6 = 6`, baaki `4 ^ 6 = 2`. `6 2` print karo.
- `5 6`: block `px[6] ^ px[4] = 4 ^ 1 = 5`, baaki `4 ^ 5 = 1`. `5 1` print karo.

Ye 4 expected lines hain. `px[3] = 0` dekho: readings 0 hue bina bhi prefix 0 ho sakta hai. XOR ke liye ye normal hai aur hamare liye bekhatra.

**Ye sahi kyun hai?** Induction se, 0 se `n` tak har `i` ke liye `px[i]` readings `1 .. i` ka XOR hai. `px[r] ^ px[l - 1]` me `l` se neeche index wali har reading do baar aati hai aur cancel hoti hai, `l` se `r` tak ki har reading ek baar aati hai, aur koi aur reading nahi aati. XOR ko order se farak nahi padta, to result theek block hai. Block aur baaki log ko 2 groups me baant te hain, to `block ^ rest = px[n]`. Dono taraf block se XOR karo: `rest = px[n] ^ block`.

Ab lalchaane wale galat mod, jinme se har ek ko koi test pakadta hai.

**Galat mod 1: `px[r] ^ px[l]`.** Ye symmetric dikhta hai aur 1 character chhota hai. Sawaal `2 4` par ye `px[4] ^ px[2] = 1 ^ 6 = 7` deta hai, 4 nahi. **Par ye galat jawab deta hai!** `px[l]` me reading `l` pehle se hai, to use XOR karne se reading `l` block se cancel ho jaati hai: program readings `l + 1 .. r` nikaalta hai. Sum chapter wala test yahan bhi kaam karta hai: "kya block ki pehli reading andar hai?". `px[l - 1]` reading `l` se theek pehle rukta hai, to reading `l` andar rehti hai.

**Galat mod 2: bina "khaali" box ka 0-based prefix.** Kuch log 0-based list me `P[i] = a[0] ^ ... ^ a[i]` banate hain, "kuch nahi" ke liye koi box nahi, aur `P[r - 1] ^ P[l - 2]` jawab dete hain. `l ≥ 2` ke liye ye sahi hai. `l = 1` ke liye ye `P[-1]` padhta hai. C++ ya Java me ye out of bounds hai. Python me aur bura: ye *chupchaap allowed* hai, aur `P[-1]` aakhri box hai, poore log ka XOR. To `1 6` 4 ki jagah `4 ^ 4 = 0` deta hai. Seekh: prefix array ko ek box 0 do jo khaali XOR, 0, rakhe, aur har sawaal, 1 se shuru hone wale bhi, wahi formula use kare.

**Galat mod 3: `rest = total - block`.** Itni saari prefix-sum problems ke baad haath apne aap minus likh deta hai. Example 1 par ye pehle 2 sawaalon ke liye chal bhi jaata hai, kyunki `4 - 4 = 0`. Par `3 3` ke liye ye `4 - 6 = -2` deta hai, aur Example 3 par `0 - 8 = -8`. Non-negative numbers ka XOR kabhi negative nahi hota, to koi bhi negative output is bug ka saaf nishaan hai. Seekh: XOR jod nahi hai, aur uska undo XOR hai, minus nahi.

> **Note:** Prefix XOR, `px[r] ^ px[l - 1]`, prefix sums wali wajah se hi chalta hai: common prefix cancel hota hai. Ye isliye chalta hai kyunki XOR undo ho sakta hai (XOR se). Ye AND ya OR ke liye **nahi** chalega, jo undo nahi hote: OR me ek baar bit 1 ho gaya to koi baad wali value use wapas nahi le sakti.

**C++: prefix array aur har sawaal par 2 XORs.**

```cpp
vector<int> px(n + 1, 0);
for (int i = 1; i <= n; i++) {
    px[i] = px[i - 1] ^ a[i];
}
int total = px[n];
for (int k = 0; k < q; k++) {
    int l, r;
    cin >> l >> r;
    int inside = px[r] ^ px[l - 1];
    int rest = total ^ inside;
    out += to_string(inside) + " " + to_string(rest) + "\n";
}
```

`int` kaafi hai: values `2^30` se neeche hain, aur XOR kabhi kisi number ko uske sabse bade bit ki ijaazat se bada nahi banata.

**Java: wahi.**

```java
int[] px = new int[n + 1];
for (int i = 1; i <= n; i++) {
    px[i] = px[i - 1] ^ a[i];
}
int total = px[n];
for (int k = 0; k < q; k++) {
    int l = in.nextInt(), r = in.nextInt();
    int inside = px[r] ^ px[l - 1];
    int rest = total ^ inside;
    out.append(inside).append(' ').append(rest).append('\n');
}
```

Java me naya `int[]` 0 se bhara hota hai, to `px[0] = 0` muft me milta hai.

## Code likho

Pehle sanity checks:

- Kya `px` me `n + 1` boxes hain, `px[0] = 0` ke saath?
- Kya block `px[r] ^ px[l - 1]` hai, taaki reading `l` andar ho?
- Kya baaki `px[n] ^ block` hai, XOR ke saath aur minus ke bina?
- Kya poora log bina kisi special case ke baaki 0 deta hai?
- Kya output ek buffer me ikattha hota hai, taaki 10^5 tak lines fast print hon?

[[code-tabs]]

Saare 5 programs prefix XOR 1 pass me banate hain aur har sawaal ka jawab 2 XORs se dete hain. Python saare tokens ek saath `sys.stdin.buffer.read().split()` se padhta hai, jo 10^5 lines ke liye `input()` se bahut fast hai. JavaScript ka `^` 32-bit integers par chalta hai, jo yahan exact hai kyunki har value `2^30` se neeche hai; wo `px` ko `Int32Array` me rakhta hai. Java `In` class se padhta hai, kyunki 3 · 10^5 numbers ke liye `Scanner` bahut slow hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur prefix XOR ko badhte, phir har sawaal ko 2 XORs lete dekhte hain.

[[visual:range-xor-dry-run]]

Prefix values `0 5 6 0 1 6 4` hain. Phir 4 sawaal har ek 2 boxes padhte hain, aur baaki total 4 ka block ke saath XOR hai.

**Time complexity:** O(n + q). `px` banana `n` XORs hai, aur har sawaal 2 XORs. Limits par lagbhag `3 · 10^5` operations, brute force ke `10^10` ke mukable.

**Space complexity:** prefix array ke liye O(n).

Dilchasp observations:

- **XOR khud ka inverse hai.** `x ^ x = 0` aur `x ^ 0 = x`, to kisi value ko phir XOR karne se wo hat jaati hai.
- **Prefix XOR alag operator wala prefix sum hai.** Formula `px[r] ^ px[l - 1]` ki shakal `pre[r] - pre[l - 1]` jaisi hai.
- **Complement muft hai.** `rest = total ^ block`, kyunki block aur baaki milkar poora hain.
- **XOR kabhi overflow nahi karta.** Wo bina carry ke bit by bit chalta hai, to result ko inputs se zyada bits kabhi nahi chahiye.
- **0 prefix value normal hai.** Example 1 me `px[3] = 0` bina kisi reading ke 0 hue.

Humne kaise test kiya:

- Brute force, jo dono groups ko shuru se XOR karta hai, ne har chhota test check kiya.
- `l = 1` wale bahut sawaal `px[r] ^ px[l]` aur Python ka `P[-1]` wrap pakadte hain.
- `l = r` wale sawaal 1 reading ke blocks check karte hain.
- Jin logs me har reading same value hai, ya doosra aadha pehle ko dohraata hai, wo total 0 aur bahut blocks 0 banate hain, aur `total - block` ko negative banate hain.
- Powers of two wale logs answer ke har bit ko 1 reading par tika dete hain.
- Sabse bade tests me 10^5 readings aur bahut sawaal hain, speed ke liye.

Aam galtiyan:

- `px[r] ^ px[l]` use karna aur reading `l` kho dena.
- Bina box 0 ka prefix banana, phir `l = 1` ke liye `P[l - 2]` padhna.
- Baaki ko `total - block` se nikaalna.
- Block ke liye `px[r] - px[l - 1]` use karna, sum aur XOR ke formulas mila dena.
- 10^5 lines slow reader se padhna.

Is chapter ki related problems: `xor-from-l-to-r` (numbers `l .. r` ka khud ka XOR, bina array ke, 10^18 tak), `stretches-with-even-xor-bits` (woh blocks gino jinke XOR me set bits ki ginti even ho, parity ki prefix values se), aur `xor-of-every-stretch` (saare blocks ke XORs ka XOR).

Interview follow-ups:

- **Agar sawaalon ke beech koi reading badal sakti ho to?** Prefix array ko har badlaav par `O(n)` updates chahiye. Plus ki jagah XOR wala Fenwick tree dono ko `O(log n)` me sambhalta hai, kyunki XOR jod ki tarah hi undo ho sakta hai.
- **Agar block ka AND poocha jaaye to?** AND undo nahi hota, to prefix arrays nahi chalte. Har bit ke liye gino ki block ki kitni readings me wo hai (har bit ka prefix count): bit AND me tabhi hai jab sab me ho.
- **Same XOR wale 2 blocks kaise dhoondhoge?** `l1..r1` aur `l2..r2` ka same XOR matlab `px[r1] ^ px[l1 - 1] = px[r2] ^ px[l2 - 1]`, to tum prefix values ke barabar jode dhoondhte ho, aksar hash map se.
- **Kya XOR 0 wala koi block hai?** Theek tab jab 2 prefix values barabar hon, kisi `i < j` ke liye `px[i] = px[j]`: tab readings `i + 1 .. j` ka XOR 0 hai. Dhyaan do ki `px[0] = 0` bhi shaamil hai.

**Revision card:** `px[0] = 0`, `px[i] = px[i - 1] ^ a[i]`; block `l..r` = `px[r] ^ px[l - 1]`; baaki = `px[n] ^ block` (XOR, kabhi minus nahi); khaali XOR 0 hai; `int` kaafi hai; O(n + q).

**XOR khud ko undo karta hai: prefix ek baar banao, common hissa doosre XOR se cancel karo, aur complement total se muft me lo.**
