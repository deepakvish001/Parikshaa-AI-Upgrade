## Samasya

**Ek passbook me `n` din hain, aur din `i` par ek member `d_i` sikke bachata hai, 0 se 9 tak ka ek digit. Din `k` ke baad ka balance d_1 + … + d_k hai. Aakhri balance print karo, aur saare `n` dinon ke balances ka jod modulo 1000000007.**

```
Input:
5
30412

Output:
10
31
```

Jama hain 3, 0, 4, 1 aur 2. Har din ke baad balance 3, 3, 7, 8 aur 10 hain. Aakhri balance 10 hai, aur 3 + 3 + 7 + 8 + 10 = 31.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padho aur sawaal poochho.

> **Note:** Is problem ko calculate karna aasan hai aur crash karna bhi aasan. Dilchasp sawaal "formula kya hai?" nahi, balki "mera program kitna gehra jaata hai?" hai.

Statement ko tod kar dekho:

- **Jama.** Har din ek digit, bina space ki ek hi string me.
- **Din k ke baad balance.** Pehle `k` digits ka chalta jod.
- **Do jawab.** Aakhri balance, aur saare `n` balances ka jod, modulo 10^9 + 7.

Hal pata nahi, par dhaancha pata hai:

```
passbook(digits) -> (final balance, sum of balances mod 1000000007)
```

### Input ke sawaal

- Kitne din? **1 se 10^6 tak.**
- Numbers space ke saath kyun nahi, string kyun? **Input chhota rakhne ke liye.** 10^6 digits lagbhag 1 MB banate hain; space ke saath 2 MB ho jaata.
- Kya jama 0 ho sakta hai? **Haan.** Pehla bhi.

### Output ke sawaal

- Aakhri balance kitna bada? **Zyada se zyada 9 · 10^6.** Ye `int` me aata hai, aur hum use waise hi print karte hain.
- Balances ka asli jod kitna bada? Agar har digit 9 hai, to balances 9, 18, …, 9n hain. Unka jod 9 · n(n + 1) / 2 hai, n = 10^6 par lagbhag 4.5 · 10^12. Isiliye statement ise modulo 10^9 + 7 maangta hai.

## Hal tak pahuncho

Chalo kuch passbooks haath se karte hain.

**Example 1:** `30412` → balances 3, 3, 7, 8, 10 → jawab 10 aur 31.

**Kyun ye example?** Isme ek jama 0 hai, to ek balance dohraata hai. Jo program zero chhod de wo galat ginta hai.

**Example 2:** `99999999` → balances 9, 18, …, 72 → jawab 72 aur 9 · 36 = 324.

**Kyun ye example?** Har balance apne din number ka 9 guna hai, to jod formula se jaanch sakte hain: 9 · 8 · 9 / 2 = 324.

**Example 3:** ek digit `0` → jawab 0 aur 0.

**Kyun ye example?** Ye sabse chhota input hai. Dono jawab 0 hain, aur output me phir bhi 2 lines hain.

Observations:

- Har balance pichhla balance plus aaj ka digit hai. To pehle `k` digits dobara jodne ki zaroorat kabhi nahi.
- Balances ka jod bhi waise hi badhta hai: aaj ka balance chalte jod me jodo.
- Dono values ko sirf pichhla din chahiye. Ye do variables wala ek loop hai.

### Brute force

Gino ki har digit kitni baar use hoti hai. Digit `d_i` din i, i + 1, …, n ke balances ka hissa hai, to wo n − i + 1 baar gina jaata hai. Balances ka jod d_1 · n + d_2 · (n − 1) + … + d_n · 1 hai. Python ise exact big integers se jodta hai aur mod aakhir me ek baar leta hai. Ye usi number tak ka alag raasta hai, isliye accha checker hai.

### Optimal

Dinon par ek baar chalo:

```
balance = 0, total = 0
for each digit d:
    balance = balance + d
    total = (total + balance) mod 1000000007
print balance, total
```

Ye O(n) time aur O(1) extra memory hai.

Ab lalchane wala galat raasta. Definition hai "din k ke baad balance = din k − 1 ke baad balance plus d_k", jo recursion jaisa padhta hai. To tum ek function `walk(i, balance)` likhte ho jo din `i` sambhalta hai aur baaki ke liye `walk(i + 1, ...)` call karta hai. Chhota hai aur Example 1 par chalta hai. **Lekin ye galat jawab deta hai!** Galat number nahi, balki crash. Har call agle call ke return hone ka intezaar karti hai, to din 10^6 par ek saath 10^6 calls zinda hain. Har ek ek **stack frame** rakhti hai: apne parameters, apne local variables aur wapas kahan jaana hai.

- Python default me lagbhag 1000 nested calls deta hai. 1001 din ki passbook par wo `RecursionError` ke saath ruk jaata hai: Runtime Error.
- C++ me har frame kuch dasiyon bytes leta hai. 10^6 frames ko dasiyon MB chahiye, aur stack aksar 8 MB ka hota hai. Program aksar segmentation fault se crash hota hai, ya judge ko bas koi output nahi milta.
- Java ka stack bhi seemit hai. Judge bada stack de sakta hai, par uspar bharosa nahi kar sakte.

> **Note:** Recursion wo memory use karta hai jo tumne kabhi declare nahi ki. Recursion ki gehraai, calls ki ginti nahi, tay karti hai ki kitna stack chahiye. Loop saare 10^6 dinon ke liye wahi 2 variables use karta hai.

Doosra jaal jod hai. C++ aur Java me agar tum saare balances ek `int` me jodo aur mod sirf aakhir me lo, to asli jod (lagbhag 4.5 · 10^12 tak) aakhir se bahut pehle ghoom jaata hai. Har kadam par mod lo. Tab `total` 10^9 + 7 se neeche rehta hai aur `total + balance` 1.01 · 10^9 se neeche, jo `int` me bhi aata hai. Reference phir bhi aadat ke taur par `long long` / `long` use karta hai.

## Code likho

Pehle sanity checks:

- Kya loop hai aur recursion nahi?
- Kya digit number me badla gaya (C++ aur Java me `ch - '0'`, Python me `byte - 48`)?
- Kya mod loop ke andar liya gaya?
- Kya input tez padha gaya? 10^6 characters: C++ me string ek baar me padho (sync band karke `cin >> s`) aur Java me bytes padho, `Scanner` nahi.

[[code-tabs]]

> **Note:** C++ aur Java code line by line ek jaisa hai. Java string ko byte by byte padhta hai kyunki use ek baar me sirf ek digit chahiye.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain aur balance aur chalta jod dekhte hain.

[[visual:passbook-dry-run]]

**Time complexity (samay):** O(n): har din ek kadam.

**Space complexity:** input string ke alawa O(1), aur O(1) stack. Recursive version ko O(n) stack chahiye.

Dilchasp observations:

- **Do program ek hi kaam karke bhi bilkul alag memory le sakte hain.** Loop aur recursion dono n kadam chalte hain, par ek 1 frame rakhta hai aur doosra n.
- **Python ki limit ek suraksha jaal hai.** `sys.setrecursionlimit` use badha sakta hai, par tab asli C stack khatam ho sakta hai aur program bina saaf message ke mar jaata hai.
- **"Sirf pichhle kadam par nirbhar" matlab "loop use karo".** Isi signal par nazar rakho.

Humne kaise test kiya:

- 1001 din aur 10^6 din ki passbooks, recursion pakadne ke liye.
- 9s ki lambi passbooks, jahan asli jod `int` se bahut upar hai.
- Zeros ki passbooks aur zeros se shuru hone wali passbooks.

Aam galtiyan:

- Chalte jod ko recursion se likhna.
- Mod sirf aakhir me, `int` me lena.
- Digit ko uske character code ki tarah padhna (`'3'` 51 hai, 3 nahi).

Is chapter ke related sawaal: `deep-chain-walk` (ek tree me depths jahan recursion utna hi khatarnaak hai) aur `iterative-factorial-mod` (ek aur value jo pichhli value se kadam-dar-kadam banti hai).

Interview follow-ups:

- Agar passbook linked list ki tarah di jaaye? Wahi loop chalta hai: `next` ke peeche chalo jab tak khaali na ho.
- Kya chalte balance ke bina balances ka jod mil sakta hai? Haan, brute wala formula: digit `i` n − i + 1 baar ginta hai.

**Revision card:** balance += d; total = (total + balance) mod 10^9 + 7; loop O(1) stack rakhta hai, recursion O(n).

**Agar har kadam ko sirf usse pehle wala kadam chahiye, to loop kaafi hai, aur loop ka stack kabhi khatam nahi hota.**
